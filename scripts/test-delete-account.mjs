#!/usr/bin/env node
/**
 * Tests d'intégration de delete_my_account (migration 0013), contre la vraie base.
 *
 * Crée un compte jetable U avec une activité croisée avec @yao (article, propositions
 * dont une acceptée, révision « orpheline »), supprime U, puis vérifie : compte et
 * contenus effacés, texte accepté conservé chez @yao, notifications de @yao nettoyées,
 * et qu'un appel anonyme est refusé. Tout ce qui est créé est nettoyé dans un finally.
 *
 * Usage : node scripts/test-delete-account.mjs
 */
import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "node:fs";

try {
  const env = readFileSync(new URL("../.env.local", import.meta.url), "utf8");
  for (const line of env.split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
} catch {}

const { SUPABASE_ACCESS_TOKEN: token, SUPABASE_PROJECT_REF: ref, SUPABASE_SERVICE_ROLE_KEY: serviceKey } = process.env;
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
if (!token || !ref || !serviceKey || !url) {
  console.error(
    "Manque SUPABASE_ACCESS_TOKEN / SUPABASE_PROJECT_REF / SUPABASE_SERVICE_ROLE_KEY / NEXT_PUBLIC_SUPABASE_URL.",
  );
  process.exit(1);
}
const admin = createClient(url, serviceKey, { auth: { persistSession: false } });

async function sql(query) {
  const res = await fetch(`https://api.supabase.com/v1/projects/${ref}/database/query`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
  });
  const text = await res.text();
  if (!res.ok) return { ok: false, error: text };
  return { ok: true, data: JSON.parse(text) };
}
async function one(query) {
  const r = await sql(query);
  if (!r.ok) throw new Error(r.error);
  return r.data[0];
}
/** Exécute `call` en impersonnant `uid` (rôle authenticated), comme le ferait l'API. */
function as(uid, call) {
  const claims = JSON.stringify({ sub: uid, role: "authenticated" });
  return sql(`with c as (select set_config('request.jwt.claims', '${claims}', true)) select ${call} as r from c;`);
}
const esc = (s) => s.replace(/'/g, "''");

let passed = 0;
let failed = 0;
function check(name, cond, detail = "") {
  if (cond) {
    passed++;
    console.log(`  ✓ ${name}`);
  } else {
    failed++;
    console.error(`  ✗ ${name} ${detail}`);
  }
}

async function main() {
  const stamp = Date.now();
  const yao = (await one("select id from profiles where handle = 'yao';")).id;

  const { data, error } = await admin.auth.admin.createUser({
    email: `delete-test-${stamp}@marge.demo`,
    email_confirm: true,
    user_metadata: { full_name: "Compte jetable" },
  });
  if (error) throw error;
  const u = data.user.id;
  let artA = null;

  try {
    artA = await setup(u, yao, stamp);
    await runTests(u, yao, artA);
  } finally {
    if (artA) {
      await sql(`delete from notifications where (payload->>'article_id') = '${artA.id}';`);
      await sql(`delete from articles where id = '${artA.id}';`);
    }
    // Si un test a échoué avant la suppression, le compte jetable ne doit pas rester.
    await admin.auth.admin.deleteUser(u).catch(() => {});
  }

  console.log(`\n${passed} assertion(s) OK, ${failed} échec(s).`);
  process.exit(failed ? 1 : 0);
}

/** Crée l'activité de U, croisée avec un article temporaire de @yao. */
async function setup(u, yao, stamp) {
  await sql(`update profiles set handle = 'deltest${stamp}' where id = '${u}';`);

  const blocksA = esc(
    JSON.stringify([
      { id: "t1", type: "p", text: "Premier paragraphe de Yao." },
      { id: "t2", type: "p", text: "Second paragraphe de Yao." },
    ]),
  );
  const art = await one(
    `insert into articles (author_id, slug, title, status) values ('${yao}', 'test-delete-${stamp}', 'Test delete', 'published') returning id;`,
  );
  const rev1 = await one(
    `insert into revisions (article_id, number, blocks, created_by) values ('${art.id}', 1, '${blocksA}'::jsonb, '${yao}') returning id;`,
  );
  await sql(`update articles set current_revision_id = '${rev1.id}' where id = '${art.id}';`);

  // U propose une réécriture acceptée par Yao (t1) et une autre laissée ouverte (t2).
  const accepted = "Premier paragraphe de Yao, enrichi par le compte jetable.";
  const sAcc = await one(
    `insert into suggestions (article_id, block_id, base_revision_id, original_text, proposed_text, reason, kind, author_id)
     values ('${art.id}', 't1', '${rev1.id}', 'Premier paragraphe de Yao.', '${esc(accepted)}', 'Plus précis.', 'edit', '${u}') returning id;`,
  );
  await one(
    `insert into suggestions (article_id, block_id, base_revision_id, original_text, proposed_text, reason, kind, author_id)
     values ('${art.id}', 't2', '${rev1.id}', 'Second paragraphe de Yao.', 'Second paragraphe de Yao, réécrit de fond en comble.', 'Plus clair.', 'edit', '${u}') returning id;`,
  );
  const acc = await as(yao, `accept_suggestion('${sAcc.id}')`);
  if (!acc.ok) throw new Error(`accept_suggestion : ${acc.error}`);

  // Révision « orpheline » : créée par U sur un article de Yao (cas d'un article réattribué).
  await sql(
    `insert into revisions (article_id, number, blocks, created_by) values ('${art.id}', 3, '${blocksA}'::jsonb, '${u}');`,
  );

  // Article propre à U.
  await one(
    `insert into articles (author_id, slug, title, status) values ('${u}', 'mon-article-${stamp}', 'Article jetable', 'published') returning id;`,
  );

  return { id: art.id, accepted };
}

async function runTests(u, yao, artA) {
  console.log("Test delete_my_account :");

  const anon = await sql("select delete_my_account();");
  check("anonyme : refusé avec 'not_authenticated'", !anon.ok && /not_authenticated/.test(anon.error), anon.error);

  const notifBefore = await one(`select count(*)::int as n from notifications where payload->>'author_id' = '${u}';`);
  check("préalable : Yao a bien des notifications mentionnant U", notifBefore.n > 0, `n=${notifBefore.n}`);

  const del = await as(u, "delete_my_account()");
  check("suppression : réussie (pas de clé étrangère bloquante)", del.ok, del.error ?? "");

  const s = await one(`
    select
      (select count(*)::int from auth.users where id = '${u}') as auth_user,
      (select count(*)::int from profiles where id = '${u}') as profile,
      (select count(*)::int from articles where author_id = '${u}') as articles,
      (select count(*)::int from suggestions where author_id = '${u}') as suggestions,
      (select count(*)::int from notifications where payload->>'author_id' = '${u}') as notifs_about_u,
      (select count(*)::int from revisions where article_id = '${artA.id}' and number = 3 and created_by is null) as orphan_rev,
      (select r.blocks->0->>'text' from revisions r join articles a on a.current_revision_id = r.id where a.id = '${artA.id}') as yao_text,
      (select count(*)::int from profiles where id = '${yao}') as yao_profile;`);

  check("compte d'authentification supprimé", s.auth_user === 0);
  check("profil supprimé", s.profile === 0);
  check("articles de U supprimés", s.articles === 0);
  check("propositions de U supprimées", s.suggestions === 0);
  check("notifications des autres mentionnant U supprimées", s.notifs_about_u === 0, `n=${s.notifs_about_u}`);
  check("révision créée par U conservée, auteur mis à null", s.orphan_rev === 1);
  check("texte accepté conservé dans l'article de Yao", s.yao_text === artA.accepted, `texte=${s.yao_text}`);
  check("le compte de Yao n'est pas touché", s.yao_profile === 1);
}

main().catch((e) => {
  console.error("Erreur test :", e.message ?? e);
  process.exit(1);
});
