"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { C } from "@/lib/tokens";
import { useDialog } from "@/components/ui/Dialog";
import { isDeletionConfirmed } from "@/lib/account";

/** « Zone de danger » des réglages : suppression définitive du compte. */
export function DeleteAccount({ handle }: { handle: string }) {
  const { prompt } = useDialog();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onDelete() {
    setError(null);
    const typed = await prompt({
      title: "Supprimer définitivement votre compte ?",
      message: `Cette action est irréversible. Pour confirmer, tapez votre handle : @${handle}`,
      placeholder: `@${handle}`,
      confirmLabel: "Supprimer mon compte",
      danger: true,
    });
    if (typed === null) return;
    if (!isDeletionConfirmed(typed, handle)) {
      setError(`Le handle saisi ne correspond pas à @${handle}. Rien n'a été supprimé.`);
      return;
    }

    setBusy(true);
    const res = await fetch("/api/users/me", { method: "DELETE" });
    if (!res.ok) {
      const body = await res.json().catch(() => null);
      setError(body?.message ?? "La suppression a échoué. Réessayez.");
      setBusy(false);
      return;
    }
    // Rechargement complet : la session n'existe plus, aucun état client ne doit survivre.
    window.location.assign("/");
  }

  return (
    <div style={{ border: `1px solid ${C.delInk}`, borderRadius: 12, padding: 18 }}>
      <p style={{ fontSize: 14.5, fontWeight: 600, margin: "0 0 6px", color: C.ink }}>Supprimer mon compte</p>
      <p style={{ fontSize: 13.5, lineHeight: 1.6, color: C.inkSoft, margin: "0 0 10px" }}>
        Sont effacés immédiatement et définitivement : votre profil, vos articles et leurs révisions, vos propositions,
        vos commentaires, vos abonnements, vos blocages et vos signalements.
      </p>
      <p style={{ fontSize: 13.5, lineHeight: 1.6, color: C.inkSoft, margin: "0 0 14px" }}>
        Un texte que vous avez proposé et qu&apos;un auteur a accepté reste dans son article, sans votre nom. Pensez à
        exporter vos articles en Markdown avant de partir.
      </p>
      <button
        type="button"
        onClick={onDelete}
        disabled={busy}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          border: "none",
          borderRadius: 8,
          padding: "9px 14px",
          fontSize: 13.5,
          fontWeight: 600,
          fontFamily: "inherit",
          background: C.delInk,
          color: C.paper,
          cursor: busy ? "default" : "pointer",
          opacity: busy ? 0.6 : 1,
        }}
      >
        <Trash2 size={14} /> {busy ? "Suppression…" : "Supprimer mon compte"}
      </button>
      {error && (
        <p role="alert" style={{ fontSize: 13, color: C.delInk, margin: "12px 0 0" }}>
          {error}
        </p>
      )}
    </div>
  );
}
