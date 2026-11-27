"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { AlertTriangle, Check, GitBranch, MessageSquare, PenLine, RotateCcw, X } from "lucide-react";
import { EASE } from "@/lib/tokens";
import type { Block } from "@/lib/types";
import {
  decide,
  excerptPair,
  initialDemoState,
  resolveDemo,
  type DemoDecision,
  type ResolvedDemoSuggestion,
} from "@/lib/landing-demo";
import { Avatar } from "@/components/ui/Avatar";
import { Pill } from "@/components/ui/Pill";
import { Btn } from "@/components/ui/Btn";
import { Diff } from "@/components/ui/Diff";

const ease = EASE as unknown as [number, number, number, number];

/** Suggestion that "arrives" live a few seconds after the demo is visible. */
const LIVE_ID = "s4";

/** Static discussion shown on the rewrite card (rewrites open a thread). */
const THREAD = [
  { who: "Yao Mensah", text: "Bonne idée. Tu aurais une source sur les épreuves annotées ?" },
  { who: "Amina Kpodo", text: "Le Code typographique en parle, je peux ajouter le lien après." },
];

export function ProofDemo() {
  const [state, setState] = useState(initialDemoState);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [arrived, setArrived] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { once: true, amount: 0.35 });

  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => setArrived(true), 2800);
    return () => clearTimeout(t);
  }, [inView]);

  const visible = useMemo(() => resolveDemo(state).filter((s) => s.id !== LIVE_ID || arrived), [state, arrived]);
  const open = visible.filter((s) => s.status === "open");
  const active = open.find((s) => s.id === activeId) ?? open[0] ?? null;

  function act(id: string, decision: DemoDecision) {
    setState((s) => decide(s, id, decision));
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (!active) return;
    const key = e.key.toLowerCase();
    const i = open.indexOf(active);
    if (key === "j" || e.key === "ArrowDown") setActiveId(open[(i + 1) % open.length].id);
    else if (key === "k" || e.key === "ArrowUp") setActiveId(open[(i - 1 + open.length) % open.length].id);
    else if (key === "a") act(active.id, "accepted");
    else if (key === "r") act(active.id, "rejected");
    else return;
    e.preventDefault();
  }

  const done = open.length === 0 && arrived;

  return (
    <div
      ref={rootRef}
      tabIndex={0}
      onKeyDown={onKeyDown}
      aria-label="Démo interactive : vous êtes l'auteur, acceptez ou refusez les propositions"
      className="overflow-hidden rounded-2xl border border-rule bg-paper text-left shadow-[0_40px_80px_-48px_rgba(23,25,28,.55),0_2px_6px_-2px_rgba(23,25,28,.08)] focus-visible:outline-2 focus-visible:outline-offset-4"
    >
      {/* Window bar */}
      <div className="flex items-center gap-3 border-b border-rule bg-panel px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-rule" />
          <span className="h-2.5 w-2.5 rounded-full bg-rule" />
          <span className="h-2.5 w-2.5 rounded-full bg-rule" />
        </div>
        <div className="min-w-0 truncate rounded-md border border-rule bg-paper px-2.5 py-1 font-mono text-[11.5px] text-ink-faint">
          marge/<span className="text-ink-soft">@yao/le-bloc-et-pas-la-ligne</span>
        </div>
        <div className="ml-auto flex shrink-0 items-center gap-2">
          <span className="hidden rounded-full bg-pencil-soft px-2.5 py-1 text-[11px] font-semibold text-pencil sm:inline">
            Vous êtes l&apos;auteur
          </span>
          <motion.span
            key={state.revision}
            initial={{ scale: 0.85, opacity: 0.4 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease }}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
              state.revision > 1 ? "bg-accepted-soft text-accepted" : "bg-paper text-ink-soft"
            }`}
          >
            <GitBranch size={11} /> révision {state.revision}
          </motion.span>
        </div>
      </div>

      {/* Article + margin */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[340px] border-l border-dashed border-rule bg-panel/50 md:block"
        />
        {state.blocks.map((block) => {
          const cards = visible.filter((s) => s.blockId === block.id);
          const isActive = active?.blockId === block.id;
          const openCount = cards.filter((s) => s.status === "open").length;
          return (
            <div key={block.id} className="relative grid md:grid-cols-[minmax(0,1fr)_340px]">
              <div className="relative px-6 py-3 sm:pl-14 sm:pr-10">
                {openCount > 0 && (
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={() => setActiveId(cards.find((s) => s.status === "open")!.id)}
                    aria-label={`${openCount} proposition(s) sur ce bloc`}
                    className={`absolute left-4 top-4 hidden h-6 min-w-6 items-center justify-center gap-0.5 rounded-md border px-1 text-[10.5px] font-bold transition-colors sm:inline-flex ${
                      isActive ? "border-pencil bg-pencil text-paper" : "border-rule bg-paper text-pencil"
                    }`}
                  >
                    <PenLine size={10} />
                    {openCount > 1 && openCount}
                  </button>
                )}
                <DemoBlock
                  block={block}
                  active={isActive}
                  flashKey={state.lastChanged === block.id ? state.revision : 0}
                />
              </div>
              <div className="relative px-6 pb-3 md:px-4 md:py-3">
                <AnimatePresence initial={false}>
                  {cards.map((s) => (
                    <MarginCard
                      key={s.id}
                      s={s}
                      live={s.id === LIVE_ID}
                      active={active?.id === s.id}
                      onFocus={() => s.status === "open" && setActiveId(s.id)}
                      onDecide={(d) => act(s.id, d)}
                    />
                  ))}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer: credits + status */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-rule bg-panel px-5 py-3.5 text-[12.5px] text-ink-soft">
        <div className="flex min-w-0 items-center gap-2">
          <span className="font-semibold uppercase tracking-[.06em] text-[10.5px] text-ink-faint">
            Ont amélioré cet article
          </span>
          {state.credits.length === 0 ? (
            <span className="text-ink-faint">personne, pour l&apos;instant</span>
          ) : (
            <span className="flex flex-wrap items-center gap-2">
              {state.credits.map((c) => (
                <motion.span
                  key={c.name}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-1.5 font-medium text-ink"
                >
                  <Avatar name={c.name} size={20} tone="pencil" /> {c.name}
                </motion.span>
              ))}
            </span>
          )}
        </div>
        <div className="ml-auto flex items-center gap-4">
          <span className="hidden items-center gap-1 text-ink-faint lg:inline-flex">
            <Kbd>J</Kbd>
            <Kbd>K</Kbd> naviguer · <Kbd>A</Kbd> accepter · <Kbd>R</Kbd> refuser
          </span>
          <span className={done ? "font-semibold text-accepted" : ""} aria-live="polite">
            {done ? "Épreuve relue · bon à tirer ✓" : `${open.length} à relire`}
          </span>
          <button
            type="button"
            onClick={() => {
              setState(initialDemoState());
              setActiveId(null);
            }}
            className="inline-flex items-center gap-1 text-ink-faint underline-offset-4 hover:text-ink hover:underline"
          >
            <RotateCcw size={12} /> Recommencer
          </button>
        </div>
      </div>
    </div>
  );
}

export function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-grid min-w-[20px] place-items-center rounded border border-rule bg-paper px-1 font-mono text-[10.5px] font-semibold text-ink-soft shadow-[0_1px_0_var(--rule)]">
      {children}
    </kbd>
  );
}

function DemoBlock({ block, active, flashKey }: { block: Block; active: boolean; flashKey: number }) {
  const base = "relative -mx-2 rounded-md px-2 font-serif transition-colors duration-300";
  const tone = active ? "bg-pencil-soft/70" : "";
  const content = (() => {
    switch (block.type) {
      case "h1":
        return (
          <h3 className="pt-5 text-[30px] font-medium leading-[1.1] tracking-[-.02em] text-ink sm:text-[36px]">
            {block.text}
          </h3>
        );
      case "lede":
        return <p className="text-[18px] italic leading-relaxed text-ink-soft">{block.text}</p>;
      case "quote":
        return (
          <blockquote className="border-l-2 border-ink py-1 pl-4 text-[20px] italic leading-snug text-ink">
            {block.text}
          </blockquote>
        );
      default:
        return <p className="text-[16.5px] leading-[1.72] text-ink">{block.text}</p>;
    }
  })();
  return (
    <motion.div
      key={flashKey}
      className={`${base} ${tone}`}
      initial={flashKey ? { backgroundColor: "var(--accepted-soft)" } : false}
      animate={flashKey ? { backgroundColor: "rgba(0,0,0,0)" } : undefined}
      transition={{ duration: 1.6, ease: "easeOut" }}
    >
      {content}
    </motion.div>
  );
}

function MarginCard({
  s,
  live,
  active,
  onFocus,
  onDecide,
}: {
  s: ResolvedDemoSuggestion;
  live: boolean;
  active: boolean;
  onFocus: () => void;
  onDecide: (d: DemoDecision) => void;
}) {
  const [threadOpen, setThreadOpen] = useState(false);
  const excerpt = useMemo(() => excerptPair(s.original, s.proposed), [s.original, s.proposed]);

  if (s.status !== "open") {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, x: 6 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35, ease }}
        className="mb-2 flex items-start gap-2 text-[12px] leading-snug"
      >
        {s.status === "accepted" && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accepted-soft px-2.5 py-1 font-semibold text-accepted">
            <Check size={11} /> Intégrée · {s.author}
          </span>
        )}
        {s.status === "rejected" && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-panel px-2.5 py-1 text-ink-soft ring-1 ring-rule">
            <span className="font-serif text-[13px] italic">stet</span> · refusée · {s.author}
          </span>
        )}
        {s.status === "stale" && (
          <span className="inline-flex items-start gap-1.5 rounded-lg bg-stale-soft px-2.5 py-1.5 text-stale">
            <AlertTriangle size={12} className="mt-px shrink-0" />
            <span>
              <b className="font-semibold">Périmée</b> · {s.author}. Le paragraphe a changé depuis : elle ne
              s&apos;applique plus.
            </span>
          </span>
        )}
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1, x: active ? -3 : 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.4, ease }}
      onMouseEnter={onFocus}
      onClick={onFocus}
      className={`mb-2.5 rounded-[10px] border border-l-2 bg-paper p-3 transition-[border-color,box-shadow] ${
        active ? "border-pencil shadow-[0_10px_28px_-18px_rgba(23,25,28,.55)]" : "border-rule"
      }`}
    >
      <div className="mb-2 flex items-center gap-2">
        <Avatar name={s.author} size={22} tone={active ? "pencil" : "ink"} />
        <span className="truncate text-[12.5px] font-semibold text-ink">{s.author}</span>
        <span className="shrink-0 text-[11px] text-ink-faint">{live ? "à l'instant" : s.ago}</span>
        <span className="ml-auto">
          <Pill tone={s.kind}>{s.kind === "typo" ? "correction" : "réécriture"}</Pill>
        </span>
      </div>
      {live && (
        <div className="mb-2 inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[.05em] text-pencil">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pencil opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-pencil" />
          </span>
          Arrivée en temps réel
        </div>
      )}
      {!active ? (
        <p className="line-clamp-1 cursor-pointer text-[12px] text-ink-faint">{s.reason}</p>
      ) : (
        <>
          <div className="font-serif">
            <Diff from={excerpt.from} to={excerpt.to} size={13.5} />
          </div>
          <div className="mt-2 flex items-start gap-1.5">
            <MessageSquare size={12} className="mt-0.5 shrink-0 text-ink-faint" />
            <p className="text-[12px] leading-normal text-ink-soft">{s.reason}</p>
          </div>
          {s.kind === "edit" && (
            <div className="mt-2">
              <button
                type="button"
                onClick={() => setThreadOpen((v) => !v)}
                className="inline-flex items-center gap-1 text-[12px] font-semibold text-pencil"
              >
                <MessageSquare size={12} /> {threadOpen ? "Masquer la discussion" : `Discussion · ${THREAD.length}`}
              </button>
              <AnimatePresence initial={false}>
                {threadOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-2 space-y-2 border-l border-rule pl-2.5">
                      {THREAD.map((m) => (
                        <div key={m.text} className="text-[11.5px] leading-snug">
                          <span className="font-semibold text-ink">{m.who}</span>{" "}
                          <span className="text-ink-soft">{m.text}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
          <div className="mt-3 flex items-center gap-1.5">
            <Btn variant="accept" icon={Check} onClick={() => onDecide("accepted")}>
              Accepter
            </Btn>
            <Btn variant="outline" icon={X} onClick={() => onDecide("rejected")}>
              Refuser
            </Btn>
          </div>
        </>
      )}
    </motion.div>
  );
}
