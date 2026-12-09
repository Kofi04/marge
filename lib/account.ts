/**
 * Account deletion is irreversible, so the user must type their handle to
 * confirm (like GitHub does for repositories). The leading "@" is optional and
 * surrounding spaces are ignored; the handle itself must match exactly.
 */
export function isDeletionConfirmed(input: string | null, handle: string): boolean {
  if (!input) return false;
  return input.trim().replace(/^@/, "").toLowerCase() === handle.toLowerCase();
}
