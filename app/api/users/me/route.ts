import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

function err(status: number, message: string) {
  return NextResponse.json({ error: "account_error", message }, { status });
}

/**
 * Deletes the signed-in user's account and everything attached to it, then
 * clears the session. The SQL function only ever deletes auth.uid(), so the
 * caller cannot target anyone else. `getUser()` (not `getSession()`) because
 * an irreversible action must be checked against the auth server.
 */
export async function DELETE() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return err(401, "Connexion requise.");

  const { error } = await supabase.rpc("delete_my_account");
  if (error) return err(500, "La suppression du compte a échoué. Réessayez ou contactez-nous.");

  // The user no longer exists: drop the session cookies.
  await supabase.auth.signOut();
  return NextResponse.json({ deleted: true });
}
