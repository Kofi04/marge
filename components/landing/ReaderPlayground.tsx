"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, MessageSquare, RotateCcw, Send } from "lucide-react";
import { DEMO_BLOCKS } from "@/lib/landing-demo";
import { computeKind, hasChanged, TYPO_THRESHOLD } from "@/lib/suggestion";
import { Diff } from "@/components/ui/Diff";
import { Pill } from "@/components/ui/Pill";
import { DEMO_ARTICLE } from "@/components/landing/LandingNav";

const ORIGINAL = DEMO_BLOCKS.find((b) => b.id === "b5")!.text;

/**
 * The reader's side: rewrite a real block and watch the live word diff and the
 * correction / rewrite classification (same `computeKind` as the API).
 */
export function ReaderPlayground() {
  const [text, setText] = useState(ORIGINAL);
  const [reason, setReason] = useState("");
  const [sent, setSent] = useState(false);

  const changed = hasChanged(ORIGINAL, text);
  const kind = computeKind(ORIGINAL, text);
  const delta = Math.abs(text.length - ORIGINAL.length);
  const canSend = changed && (kind === "typo" || reason.trim().length > 0);

  function reset() {
    setText(ORIGINAL);
    setReason("");
    setSent(false);
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-rule bg-paper shadow-[0_30px_60px_-44px_rgba(23,25,28,.5)]">
      <div className="flex items-center gap-2 border-b border-rule bg-panel px-4 py-2.5 text-[12px] text-ink-faint">
        <span className="font-mono">¶ b5</span> · citation ·{" "}
        <span className="text-ink-soft">modifiez le texte ci-dessous</span>
        <button
          type="button"
          onClick={reset}
          className="ml-auto inline-flex items-center gap-1 hover:text-ink"
          aria-label="Réinitialiser le bloc"
        >
          <RotateCcw size={12} /> Réinitialiser
        </button>
      </div>

      <div className="p-5">
        <label htmlFor="pg-text" className="sr-only">
          Votre version du bloc
        </label>
        <textarea
          id="pg-text"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setSent(false);
          }}
          rows={3}
          spellCheck={false}
          className="w-full resize-none rounded-lg border border-rule bg-[var(--field)] p-3 font-serif text-[18px] italic leading-snug text-ink outline-none transition-colors focus:border-pencil"
        />

        <div className="mt-4 rounded-lg bg-panel p-3.5">
          <div className="mb-2 flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[.06em] text-ink-faint">
            Aperçu du diff
            {changed && (
              <span className="ml-auto flex items-center gap-2 normal-case tracking-normal">
                <span className="font-mono text-[11px] font-normal">
                  Δ {delta} car. {kind === "typo" ? "<" : "≥"} {TYPO_THRESHOLD}
                </span>
                <Pill tone={kind}>{kind === "typo" ? "correction" : "réécriture"}</Pill>
              </span>
            )}
          </div>
          {changed ? (
            <Diff from={ORIGINAL} to={text} size={15} />
          ) : (
            <p className="text-[13px] text-ink-faint">
              Changez un mot pour voir apparaître le diff. Essayez par exemple « personne » → « plus personne ».
            </p>
          )}
        </div>

        <AnimatePresence initial={false}>
          {changed && kind === "edit" && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <label
                htmlFor="pg-reason"
                className="mt-4 flex items-center gap-1.5 text-[12.5px] font-semibold text-ink"
              >
                <MessageSquare size={13} className="text-pencil" /> Pourquoi ce changement ?
                <span className="font-normal text-ink-faint">(requis pour une réécriture)</span>
              </label>
              <input
                id="pg-reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Expliquez votre intention à l'auteur…"
                className="mt-1.5 w-full rounded-lg border border-rule bg-[var(--field)] px-3 py-2 text-[13.5px] text-ink outline-none focus:border-pencil"
              />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={!canSend}
            onClick={() => setSent(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-[13.5px] font-semibold text-paper transition-opacity disabled:cursor-not-allowed disabled:opacity-35"
          >
            <Send size={14} /> Envoyer la proposition
          </button>
          <span className="text-[12px] text-ink-faint">
            {kind === "typo" || !changed
              ? "Une correction s'accepte en un clic."
              : "Une réécriture ouvre une discussion avec l'auteur."}
          </span>
        </div>

        <AnimatePresence>
          {sent && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-4 flex items-start gap-2.5 rounded-lg bg-accepted-soft p-3.5 text-[13px] leading-normal text-accepted"
            >
              <Check size={15} className="mt-0.5 shrink-0" />
              <span>
                Sur un vrai article, c&apos;est ici qu&apos;on vous demanderait de vous connecter. Votre brouillon
                serait conservé, puis renvoyé automatiquement au retour.{" "}
                <Link
                  href={DEMO_ARTICLE}
                  className="inline-flex items-center gap-1 font-semibold underline underline-offset-2"
                >
                  Essayer sur l&apos;article de démo <ArrowRight size={12} />
                </Link>
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
