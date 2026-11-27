import Link from "next/link";
import {
  AlertTriangle,
  BarChart3,
  Bell,
  Check,
  Download,
  FileText,
  GitBranch,
  Inbox,
  Lock,
  Moon,
  Radio,
  Search,
  ShieldCheck,
  Tag,
  Timer,
  Ban,
  Flag,
} from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Pill } from "@/components/ui/Pill";
import { Diff } from "@/components/ui/Diff";
import { Reveal } from "@/components/landing/Reveal";
import { Kbd } from "@/components/landing/ProofDemo";
import { DEMO_ARTICLE, GITHUB_URL, Logo, PrimaryCta, SecondaryCta } from "@/components/landing/LandingNav";

/* ------------------------------------------------------------------ */
/*  Shared bits                                                        */
/* ------------------------------------------------------------------ */

/** Proofreader's insertion caret (‸), drawn as SVG: the font glyph is tiny and sits on the baseline. */
export function Caret({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 10 8" aria-hidden="true" className={className} fill="none">
      <path d="M1 7.2 5 1l4 6.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="relative border-t border-rule py-3 pl-7 text-[15px] leading-normal text-ink">
      <Caret className="absolute left-1.5 top-[19px] h-[8px] w-[11px] text-pencil" />
      {children}
    </li>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-pencil-soft px-3 py-1 text-[12px] font-semibold text-pencil">
      {children}
    </span>
  );
}

export function H2({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <h2
      className={`font-serif text-[clamp(2rem,4.4vw,3.25rem)] font-medium leading-[1.06] tracking-[-.025em] text-ink ${className}`}
    >
      {children}
    </h2>
  );
}

/** Italic pencil-blue accent used inside headings. */
export function Ink({ children }: { children: React.ReactNode }) {
  return <em className="italic text-pencil">{children}</em>;
}

function Lead({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`mt-5 max-w-[540px] text-[17px] leading-[1.65] text-ink-soft ${className}`}>{children}</p>;
}

function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="mt-7 max-w-[540px]">
      {items.map((it, i) => (
        <Bullet key={i}>{it}</Bullet>
      ))}
    </ul>
  );
}

function Card({
  children,
  className = "",
  accent,
}: {
  children: React.ReactNode;
  className?: string;
  accent?: boolean;
}) {
  const border = accent ? "border-pencil" : "border-rule hover:border-[var(--rule-strong)]";
  return (
    <div
      className={`rounded-2xl border bg-paper transition-[transform,border-color] duration-300 hover:-translate-y-0.5 ${border} ${className}`}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Marquee                                                            */
/* ------------------------------------------------------------------ */

const SPOTTED: [string, string][] = [
  ["‸", "une virgule oubliée"],
  ["¶", "un paragraphe trop long"],
  ["‸", "une date fausse"],
  ["↯", "un lien mort"],
  ["‸", "une source manquante"],
  ["{ }", "un exemple de code cassé"],
  ["¶", "un intertitre flou"],
  ["‸", "un chiffre à mettre à jour"],
  ["₰", "une répétition"],
  ["‸", "une traduction bancale"],
  ["¶", "une légende incomplète"],
  ["₰", "un mot en trop"],
];

function Track({ items, reverse }: { items: [string, string][]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div
      className="flex w-max gap-2.5"
      style={{ animation: `marge-marquee 48s linear infinite${reverse ? " reverse" : ""}` }}
    >
      {doubled.map(([g, t], i) => (
        <span
          key={i}
          aria-hidden={i >= items.length}
          className="whitespace-nowrap rounded-full border border-rule bg-paper px-4 py-2 text-[14px] text-ink-soft"
        >
          {g === "‸" ? (
            <Caret className="mr-2 inline h-[8px] w-[11px] align-[2px] text-pencil" />
          ) : (
            <b className="mr-1.5 font-serif text-[17px] font-normal text-pencil">{g}</b>
          )}
          {t}
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <div className="overflow-hidden border-y border-rule bg-panel py-7 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <p className="mb-4 text-center text-[13px] font-medium text-ink-faint">Ce que vos lecteurs repèrent avant vous</p>
      <Track items={SPOTTED} />
      <div className="mt-2.5">
        <Track items={[...SPOTTED].reverse()} reverse />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  The problem                                                        */
/* ------------------------------------------------------------------ */

export function Problem() {
  return (
    <section id="pourquoi" className="mx-auto max-w-[1180px] px-5 py-28 sm:px-6">
      <Reveal className="max-w-[760px]">
        <Eyebrow>Pourquoi Marge</Eyebrow>
        <H2>
          Les bonnes remarques méritent mieux <Ink>qu&apos;un fil de commentaires.</Ink>
        </H2>
      </Reveal>

      <div className="mt-14 grid gap-4 md:grid-cols-3">
        <Reveal>
          <Card className="h-full p-6">
            <div className="mb-6 h-36 rounded-xl bg-panel p-4">
              {[92, 70, 84, 60].map((w, i) => (
                <div key={i} className="mb-2.5 flex items-center gap-2">
                  <span className="h-4 w-4 shrink-0 rounded-full bg-rule" />
                  <span className="h-1.5 rounded-full bg-rule" style={{ width: `${w}%` }} />
                </div>
              ))}
              <div className="mt-3 text-[12px] text-ink-faint line-through decoration-pencil decoration-2">
                ↓ 37 commentaires
              </div>
            </div>
            <h3 className="text-[16px] font-bold tracking-tight">Les commentaires</h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">
              Tout en bas, loin du texte. La remarque juste se noie entre deux débats, et l&apos;auteur doit tout
              recopier à la main.
            </p>
          </Card>
        </Reveal>
        <Reveal delay={100}>
          <Card className="h-full p-6">
            <div className="mb-6 flex h-36 flex-wrap content-center items-center gap-1.5 rounded-xl bg-panel p-4 font-mono text-[11.5px] text-ink-soft">
              {["fork", "branche", "commit", "pull request", "review", "merge"].map((s, i, a) => (
                <span key={s} className="inline-flex items-center gap-1.5">
                  <span className="rounded border border-rule bg-paper px-1.5 py-0.5">{s}</span>
                  {i < a.length - 1 && <span className="text-ink-faint">→</span>}
                </span>
              ))}
              <span className="mt-1 w-full text-ink-faint">… pour corriger une date.</span>
            </div>
            <h3 className="text-[16px] font-bold tracking-tight">Les pull requests</h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">
              Parfaites pour du code. Mais un texte ne se relit pas ligne par ligne, et personne ne devrait apprendre
              Git pour proposer une virgule.
            </p>
          </Card>
        </Reveal>
        <Reveal delay={200}>
          <Card accent className="h-full p-6">
            <div className="mb-6 grid h-36 grid-cols-[1fr_88px] gap-3 rounded-xl bg-pencil-soft/60 p-4">
              <div className="space-y-2 rounded-md border-l-2 border-pencil pl-2.5 pt-1">
                {[95, 88, 92, 64].map((w, i) => (
                  <div key={i} className="h-1.5 rounded-full bg-[var(--rule-strong)]" style={{ width: `${w}%` }} />
                ))}
              </div>
              <div className="self-start rounded-md border-l-2 border-pencil bg-paper p-2 font-serif text-[12px] italic leading-tight text-pencil shadow-sm">
                « dès le XIXᵉ siècle »
              </div>
            </div>
            <h3 className="text-[16px] font-bold tracking-tight">La marge</h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">
              La proposition est accrochée au paragraphe qu&apos;elle concerne. Vous la lisez en contexte, vous tranchez
              en un clic. Le plus vieux geste de l&apos;édition.
            </p>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Attribution                                                        */
/* ------------------------------------------------------------------ */

const BEFORE = "deux personnes qui touchent la même ligne ont probablement un vrai conflit";
const AFTER = "deux personnes qui modifient la même ligne ont presque toujours un vrai conflit";

export function Attribution() {
  return (
    <section id="credits" className="border-t border-rule py-28">
      <div className="mx-auto grid max-w-[1180px] items-center gap-14 px-5 sm:px-6 lg:grid-cols-[.95fr_1.05fr]">
        <Reveal>
          <Eyebrow>Attribution</Eyebrow>
          <H2>
            Personne ne corrige <Ink>deux fois pour rien.</Ink>
          </H2>
          <Lead>
            Chaque proposition acceptée porte le nom de son auteur : sous l&apos;article, sur son profil, dans
            l&apos;historique des révisions. Et une notification part aussitôt. C&apos;est ce qui transforme une
            correction ponctuelle en habitude.
          </Lead>
          <Bullets
            items={[
              "Crédits « Ont amélioré cet article » sous chaque texte",
              "Contributions acceptées listées sur le profil public",
              "Notification dans l'app et par e-mail, désactivable dans les réglages",
            ]}
          />
        </Reveal>

        <Reveal delay={120} className="relative">
          {/* Notification */}
          <div className="relative z-10 mx-auto mb-[-18px] flex max-w-[420px] items-start gap-3 rounded-xl border border-rule bg-paper p-3.5 shadow-[0_20px_40px_-28px_rgba(23,25,28,.55)] lg:ml-10">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accepted-soft text-accepted">
              <Bell size={15} />
            </span>
            <div className="text-[13px] leading-snug">
              <b className="font-semibold">Yao Mensah</b> a accepté votre proposition sur
              <span className="font-serif italic"> « Le bloc, et pas la ligne »</span>
              <div className="mt-0.5 text-[11.5px] text-ink-faint">à l&apos;instant · révision 2</div>
            </div>
          </div>

          {/* Profile + history */}
          <div className="rounded-2xl border border-rule bg-paper p-6 pt-9 shadow-[0_40px_80px_-56px_rgba(23,25,28,.6)]">
            <div className="flex items-center gap-3">
              <Avatar name="Selim Rahmani" size={44} tone="pencil" />
              <div>
                <div className="font-serif text-[20px] leading-tight">Selim Rahmani</div>
                <div className="text-[12.5px] text-ink-faint">@selim · 4 contributions acceptées</div>
              </div>
            </div>
            <div className="mt-5 text-[10.5px] font-semibold uppercase tracking-[.06em] text-ink-faint">
              Historique des révisions
            </div>
            <ol className="mt-3 space-y-0">
              {[
                { r: 3, who: "Fatou Diallo", what: "correction · ¶ b6" },
                { r: 2, who: "Selim Rahmani", what: "correction · ¶ b3", diff: true },
                { r: 1, who: "Yao Mensah", what: "publication initiale" },
              ].map((rev, i, a) => (
                <li key={rev.r} className="relative pb-4 pl-7">
                  {i < a.length - 1 && <span className="absolute bottom-0 left-[7px] top-4 w-px bg-rule" />}
                  <span
                    className={`absolute left-0 top-1 grid h-[15px] w-[15px] place-items-center rounded-full border-2 ${rev.diff ? "border-pencil bg-pencil-soft" : "border-rule bg-paper"}`}
                  />
                  <div className="flex flex-wrap items-baseline gap-x-2 text-[13px]">
                    <span className="font-semibold">Révision {rev.r}</span>
                    <span className="text-ink-soft">{rev.who}</span>
                    <span className="text-[12px] text-ink-faint">{rev.what}</span>
                  </div>
                  {rev.diff && (
                    <div className="mt-2 rounded-lg bg-panel p-2.5 font-serif">
                      <Diff from={BEFORE} to={AFTER} size={13.5} />
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Author tools (bento)                                               */
/* ------------------------------------------------------------------ */

function Tile({
  icon: Icon,
  title,
  children,
  className = "",
  visual,
}: {
  icon: typeof Inbox;
  title: string;
  children: React.ReactNode;
  className?: string;
  visual?: React.ReactNode;
}) {
  return (
    <Card className={`flex flex-col p-6 ${className}`}>
      {visual && <div className="mb-6">{visual}</div>}
      <div className="mt-auto">
        <div className="mb-2 flex items-center gap-2">
          <Icon size={15} className="text-pencil" />
          <h3 className="text-[15.5px] font-bold tracking-tight">{title}</h3>
        </div>
        <p className="text-[14px] leading-relaxed text-ink-soft">{children}</p>
      </div>
    </Card>
  );
}

const QUEUE = [
  { who: "Selim Rahmani", where: "Le bloc, et pas la ligne · ¶ b3", kind: "typo" as const },
  { who: "Amina Kpodo", where: "Le bloc, et pas la ligne · ¶ b4", kind: "edit" as const },
  { who: "Fatou Diallo", where: "Écrire pour être relu · ¶ b2", kind: "typo" as const },
];

export function AuthorTools() {
  return (
    <section id="auteur" className="border-t border-rule bg-panel">
      <div className="mx-auto max-w-[1180px] px-5 py-28 sm:px-6">
        <Reveal className="max-w-[720px]">
          <Eyebrow>Pour l&apos;auteur</Eyebrow>
          <H2>
            Un vrai outil d&apos;écriture. <Ink>Pas un gadget collé sur un blog.</Ink>
          </H2>
          <Lead>
            Tout ce qu&apos;il faut pour écrire, publier, relire les propositions et suivre ce que vos lecteurs
            apportent.
          </Lead>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Reveal className="md:col-span-2">
            <Tile
              icon={Inbox}
              title="File de relecture"
              className="h-full"
              visual={
                <div className="overflow-hidden rounded-xl border border-rule">
                  {QUEUE.map((q, i) => (
                    <div
                      key={q.who}
                      className={`flex items-center gap-3 border-rule px-4 py-3 text-[13px] ${i ? "border-t" : ""} ${i === 0 ? "bg-pencil-soft/60" : ""}`}
                    >
                      <Avatar name={q.who} size={24} tone={i === 0 ? "pencil" : "ink"} />
                      <span className="font-semibold">{q.who}</span>
                      <span className="hidden truncate text-ink-faint sm:inline">{q.where}</span>
                      <span className="ml-auto">
                        <Pill tone={q.kind}>{q.kind === "typo" ? "correction" : "réécriture"}</Pill>
                      </span>
                    </div>
                  ))}
                  <div className="flex flex-wrap items-center gap-1.5 border-t border-rule bg-panel px-4 py-2 text-[11.5px] text-ink-faint">
                    <Kbd>J</Kbd>
                    <Kbd>K</Kbd> naviguer <Kbd>A</Kbd> accepter <Kbd>R</Kbd> refuser <Kbd>?</Kbd> aide
                  </div>
                </div>
              }
            >
              Toutes les propositions de tous vos articles, au même endroit, avec le diff sous les yeux. Au clavier, une
              file se vide en quelques minutes.
            </Tile>
          </Reveal>

          <Reveal delay={80}>
            <Tile
              icon={Radio}
              title="Temps réel"
              className="h-full"
              visual={
                <div className="relative grid h-[148px] place-items-center rounded-xl bg-panel">
                  <span className="relative flex h-16 w-16 items-center justify-center">
                    <span className="absolute h-full w-full animate-ping rounded-full bg-pencil/20" />
                    <span className="absolute h-10 w-10 rounded-full bg-pencil/20" />
                    <span className="relative h-4 w-4 rounded-full bg-pencil" />
                  </span>
                  <span className="absolute bottom-3 rounded-full bg-paper px-2.5 py-1 text-[11.5px] font-medium text-pencil shadow-sm">
                    + 1 proposition
                  </span>
                </div>
              }
            >
              Les propositions apparaissent dans la marge et dans la file sans recharger la page.
            </Tile>
          </Reveal>

          <Reveal>
            <Tile
              icon={GitBranch}
              title="Historique mot à mot"
              className="h-full"
              visual={
                <div className="rounded-xl bg-panel p-4 font-serif">
                  <Diff
                    from="détecter une proposition périmée devient trivial"
                    to="détecter une proposition périmée devient immédiat"
                    size={14}
                  />
                  <div className="mt-3 flex gap-1.5 font-sans">
                    {[1, 2, 3].map((r) => (
                      <span
                        key={r}
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${r === 3 ? "bg-ink text-paper" : "bg-paper text-ink-soft"}`}
                      >
                        r{r}
                      </span>
                    ))}
                  </div>
                </div>
              }
            >
              Chaque révision est un instantané complet. Comparez-en deux, voyez qui a changé quoi.
            </Tile>
          </Reveal>

          <Reveal delay={80}>
            <Tile
              icon={BarChart3}
              title="Tableau de bord"
              className="h-full"
              visual={
                <div className="grid grid-cols-2 gap-2">
                  {[
                    ["Vues totales", "1 284"],
                    ["Acceptées", "37"],
                    ["Taux d'acceptation", "82 %"],
                    ["En attente", "3"],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-lg bg-panel p-3">
                      <div className="font-serif text-[22px] leading-none tracking-tight">{value}</div>
                      <div className="mt-1.5 text-[11.5px] text-ink-soft">{label}</div>
                    </div>
                  ))}
                  <span className="col-span-2 text-right text-[10.5px] uppercase tracking-[.06em] text-ink-faint">
                    chiffres d&apos;exemple
                  </span>
                </div>
              }
            >
              Vues, propositions acceptées, taux d&apos;acceptation et contributeurs les plus actifs, article par
              article.
            </Tile>
          </Reveal>

          <Reveal delay={160}>
            <Tile
              icon={FileText}
              title="Un éditeur qui s'efface"
              className="h-full"
              visual={
                <div className="rounded-xl bg-panel p-4">
                  <div className="mb-3 flex gap-1 text-[12px] text-ink-soft">
                    {["B", "I", "🔗", "❝", "{ }"].map((t) => (
                      <span
                        key={t}
                        className="grid h-7 min-w-7 place-items-center rounded-md bg-paper px-1.5 font-semibold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5 text-[11.5px] text-accepted">
                    <Check size={12} /> Brouillon enregistré automatiquement
                  </div>
                </div>
              }
            >
              Formatage riche, liens, images. Sauvegarde automatique, import d&apos;un fichier Markdown existant.
            </Tile>
          </Reveal>

          <Reveal>
            <Tile icon={Search} title="Découverte" className="h-full">
              Recherche plein texte, tags, abonnements aux auteurs, flux d&apos;actualité et @mentions dans les
              discussions.
              <span className="mt-3 flex flex-wrap gap-1.5">
                {["#écriture", "#outils", "#typographie"].map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1 rounded-full bg-panel px-2.5 py-1 text-[12px] text-ink-soft"
                  >
                    <Tag size={11} /> {t.slice(1)}
                  </span>
                ))}
              </span>
            </Tile>
          </Reveal>

          <Reveal delay={80} className="md:col-span-1 lg:col-span-2">
            <Tile icon={Download} title="Vos textes restent les vôtres" className="h-full">
              Copiez ou téléchargez n&apos;importe quel article en Markdown, partagez-le sur X ou LinkedIn, abonnez vos
              lecteurs au flux RSS de votre blog. Mode clair, mode sombre{" "}
              <Moon size={12} className="inline align-[-1px]" />, comme vous préférez.
            </Tile>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Control & safeguards                                               */
/* ------------------------------------------------------------------ */

const PERMS: { what: string; detail?: string; who: string; badge: "free" | "author" | "locked" }[] = [
  { what: "Lire l'article", who: "Tout le monde", badge: "free" },
  {
    what: "Proposer une version d'un bloc",
    detail: "avec un motif pour une réécriture",
    who: "Lecteurs connectés",
    badge: "free",
  },
  {
    what: "Accepter une proposition",
    detail: "le bloc est remplacé, une révision est créée",
    who: "L'auteur",
    badge: "author",
  },
  { what: "Refuser", detail: "le texte reste tel quel", who: "L'auteur", badge: "author" },
  { what: "Modifier le texte publié directement", who: "Les lecteurs", badge: "locked" },
];

const BADGE = {
  free: ["Libre", "bg-accepted-soft text-accepted"],
  author: ["L'auteur décide", "bg-pencil-soft text-pencil"],
  locked: ["Verrouillé", "bg-panel text-ink-soft ring-1 ring-rule"],
} as const;

const SAFEGUARDS = [
  {
    icon: AlertTriangle,
    title: "Périmé, automatiquement",
    text: "Vous réécrivez un paragraphe ? Les propositions qui le visaient passent « périmées » au lieu de s'appliquer à un texte disparu.",
  },
  {
    icon: Lock,
    title: "Acceptation atomique",
    text: "Un verrou sérialise les acceptations simultanées : aucune modification n'est jamais perdue en route.",
  },
  {
    icon: Timer,
    title: "Limites anti-spam",
    text: "10 propositions par heure et par compte, et un compte de plus de 24 h pour les articles très sollicités.",
  },
  {
    icon: Ban,
    title: "Bloquer, signaler",
    text: "Un contributeur pénible ? Bloquez-le depuis la marge. Un abus ? Signalez-le en un clic.",
  },
];

export function Control() {
  return (
    <section id="controle" className="border-t border-rule py-28">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-6">
        <div className="grid items-start gap-14 lg:grid-cols-[.9fr_1.1fr]">
          <Reveal>
            <Eyebrow>Le contrôle</Eyebrow>
            <H2>
              Vos lecteurs ont un crayon. <Ink>Vous gardez la plume.</Ink>
            </H2>
            <Lead>
              N&apos;importe qui peut proposer, personne ne peut publier à votre place. Ce n&apos;est pas une promesse
              d&apos;interface : c&apos;est appliqué par la base de données elle-même, ligne par ligne.
            </Lead>
          </Reveal>

          <Reveal delay={120}>
            <div className="overflow-hidden rounded-2xl border border-rule bg-paper">
              <div className="flex items-center gap-2 border-b border-rule px-5 py-3 text-[12px] text-ink-faint">
                <ShieldCheck size={13} className="text-pencil" /> Qui peut faire quoi
              </div>
              {PERMS.map((p, i) => (
                <div
                  key={p.what}
                  className={`grid grid-cols-[1fr_auto] items-center gap-4 px-5 py-3.5 sm:grid-cols-[1fr_140px_auto] ${i ? "border-t border-rule" : ""}`}
                >
                  <span className="text-[14px]">
                    {p.what}
                    {p.what === "Refuser" && (
                      <>
                        {" · "}
                        <i className="font-serif text-[15.5px]">stet</i>
                      </>
                    )}
                    {p.detail && <small className="block text-[12px] text-ink-faint">{p.detail}</small>}
                  </span>
                  <span className="hidden text-[12.5px] text-ink-soft sm:block">{p.who}</span>
                  <span
                    className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[11.5px] font-semibold ${BADGE[p.badge][1]}`}
                  >
                    {BADGE[p.badge][0]}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SAFEGUARDS.map((g, i) => (
            <Reveal key={g.title} delay={i * 80}>
              <div className="h-full rounded-2xl border border-rule bg-paper p-5">
                <g.icon size={17} className={g.icon === AlertTriangle ? "text-stale" : "text-pencil"} />
                <h3 className="mt-3 text-[15px] font-bold tracking-tight">{g.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-soft">{g.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  FAQ                                                                */
/* ------------------------------------------------------------------ */

const FAQ: [string, React.ReactNode][] = [
  [
    "C'est quoi, Marge ?",
    "Une plateforme de blog où les lecteurs proposent des modifications aux articles, bloc par bloc, dans la marge. L'auteur accepte ou refuse chaque proposition.",
  ],
  [
    "En quoi est-ce différent de Git ou d'un wiki ?",
    "Git compare des lignes et demande des branches, des commits et des fusions. Un wiki laisse n'importe qui modifier le texte. Marge fonctionne comme une épreuve d'imprimerie : on annote un bloc dans la marge, et seul l'auteur tranche.",
  ],
  [
    "Un lecteur peut-il modifier mon article sans mon accord ?",
    "Non. Un lecteur propose, il ne publie pas. Le texte ne change que lorsque vous acceptez une proposition, et cette règle est appliquée par la base de données, pas seulement par l'interface.",
  ],
  [
    "Que devient une proposition si je modifie le paragraphe entre-temps ?",
    "Elle passe « périmée ». Chaque proposition mémorise le texte exact du bloc au moment où elle a été écrite : si le bloc a changé depuis, elle ne s'applique plus, et vous ne risquez pas d'écraser votre propre correction.",
  ],
  [
    "Faut-il un compte pour proposer ?",
    "Pour écrire sa proposition, non. Pour l'envoyer, oui : lien magique par e-mail, GitHub ou Google. Le brouillon est conservé pendant la connexion et renvoyé automatiquement au retour.",
  ],
  [
    "Et si quelqu'un abuse ?",
    "Les propositions sont limitées à 10 par heure et par compte, les articles très sollicités exigent un compte de plus de 24 h, et vous pouvez bloquer un contributeur ou signaler un abus.",
  ],
  [
    "Puis-je récupérer mes textes ?",
    "Oui. Chaque article se copie ou se télécharge en Markdown, ce qui permet aussi de le republier sur Medium ou Substack. Votre blog a son propre flux RSS.",
  ],
  [
    "Pourquoi « stet » ?",
    "C'est un mot latin qui signifie « que cela reste ». Les correcteurs d'imprimerie l'écrivaient dans la marge pour annuler une correction. Refuser une proposition, c'est exactement ça.",
  ],
  ["Combien ça coûte ?", "Rien pour un blog personnel. Aucune carte bancaire n'est demandée."],
  [
    "Où est le code ?",
    <>
      Sur GitHub :{" "}
      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-pencil underline underline-offset-2"
      >
        github.com/Kofi04/marge
      </a>
      .
    </>,
  ],
];

export function Faq() {
  return (
    <section id="faq" className="border-t border-rule">
      <div className="mx-auto grid max-w-[1180px] gap-12 px-5 py-28 sm:px-6 lg:grid-cols-[.8fr_1.2fr]">
        <Reveal>
          <Eyebrow>FAQ</Eyebrow>
          <H2>
            Questions, <Ink>relues.</Ink>
          </H2>
          <Lead>Une question qui manque ? Proposez-la… dans la marge, évidemment.</Lead>
        </Reveal>
        <Reveal delay={100}>
          <div className="divide-y divide-rule border-y border-rule">
            {FAQ.map(([q, a], i) => (
              <details key={q} open={i === 0} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[16px] font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
                  {q}
                  <span
                    aria-hidden="true"
                    className="font-mono text-[18px] font-normal text-pencil transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="-mt-1 pb-5 pr-8 text-[15px] leading-relaxed text-ink-soft">{a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Final CTA & footer                                                 */
/* ------------------------------------------------------------------ */

export function FinalCta() {
  return (
    <section className="px-5 pb-20 pt-10 text-center sm:px-6">
      <Reveal>
        <h2 className="mx-auto max-w-[900px] font-serif text-[clamp(2.6rem,7vw,5.4rem)] font-medium leading-[1.02] tracking-[-.03em]">
          Laissez de la <Ink>marge</Ink>
          <br /> à vos lecteurs.
        </h2>
        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          <PrimaryCta label="Créer mon blog" />
          <SecondaryCta href={DEMO_ARTICLE}>Voir un article vivant</SecondaryCta>
        </div>
        <p className="mt-5 inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[12.5px] text-ink-faint">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck size={13} /> Aucune carte bancaire
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Download size={13} /> Export Markdown à tout moment
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Flag size={13} /> Hébergé en Europe
          </span>
        </p>
      </Reveal>
    </section>
  );
}

export function LandingFooter() {
  const col = "flex flex-col gap-2";
  const link = "transition-colors hover:text-ink";
  return (
    <footer className="overflow-hidden border-t border-rule pt-16">
      <div className="mx-auto flex max-w-[1180px] flex-wrap justify-between gap-10 px-5 pb-12 text-[13.5px] text-ink-soft sm:px-6">
        <div className={`${col} max-w-[240px]`}>
          <Logo />
          <span className="mt-2">Le blog qui se relit à plusieurs.</span>
        </div>
        <div className={col}>
          <b className="mb-1 font-semibold text-ink">Produit</b>
          <a className={link} href="#demo">
            Démo
          </a>
          <a className={link} href="#bloc">
            Le bloc
          </a>
          <a className={link} href="#auteur">
            Pour l&apos;auteur
          </a>
          <a className={link} href="#controle">
            Le contrôle
          </a>
        </div>
        <div className={col}>
          <b className="mb-1 font-semibold text-ink">Ressources</b>
          <Link className={link} href={DEMO_ARTICLE}>
            Article de démo
          </Link>
          <Link className={link} href="/changelog">
            Journal des versions
          </Link>
          <a className={link} href="/rss.xml">
            Flux RSS
          </a>
          <a className={link} href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
        <div className={col}>
          <b className="mb-1 font-semibold text-ink">Légal</b>
          <Link className={link} href="/legal">
            Conditions
          </Link>
          <Link className={link} href="/privacy">
            Confidentialité
          </Link>
        </div>
        <div className={col}>
          <b className="mb-1 font-semibold text-ink">Signes</b>
          <span>
            <Caret className="mr-1 inline h-[7px] w-[10px] align-[2px] text-pencil" /> insérer
          </span>
          <span>
            <span className="font-serif text-pencil">¶</span> bloc
          </span>
          <span>
            <span className="font-serif italic text-pencil">stet</span> que cela reste
          </span>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="select-none whitespace-nowrap text-center font-serif text-[clamp(7rem,26vw,22rem)] font-medium leading-[.78] tracking-[-.05em] text-ink"
      >
        marge
        <Caret className="ml-[.02em] inline h-[.22em] w-[.3em] align-[.62em] text-pencil" />
      </div>
    </footer>
  );
}
