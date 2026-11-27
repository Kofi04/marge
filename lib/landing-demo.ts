import type { Block, SuggestionKind, ResolvedStatus } from "@/lib/types";
import { resolveStatus } from "@/lib/stale";
import { computeKind } from "@/lib/suggestion";

/**
 * Interactive "proof" demo of the landing page. A pure state machine that
 * reuses the real business rules (`computeKind`, `resolveStatus`) so the demo
 * behaves exactly like the product: accepting a suggestion replaces the block,
 * bumps the revision and makes other open suggestions on that block stale.
 */

export interface DemoSuggestion {
  id: string;
  blockId: string;
  author: string;
  ago: string;
  original: string;
  proposed: string;
  reason: string;
  kind: SuggestionKind;
}

export type DemoDecision = "accepted" | "rejected";

export interface DemoState {
  blocks: Block[];
  decisions: Record<string, DemoDecision>;
  revision: number;
  /** Contributors credited by accepted suggestions, in order of acceptance. */
  credits: { name: string; count: number }[];
  /** Id of the block that was just rewritten (used to flash it). */
  lastChanged: string | null;
}

export interface ResolvedDemoSuggestion extends DemoSuggestion {
  status: ResolvedStatus;
}

/** Article "Le bloc, et pas la ligne" — same blocks as `scripts/seed.mjs`. */
export const DEMO_BLOCKS: Block[] = [
  { id: "b1", type: "h1", text: "Le bloc, et pas la ligne" },
  { id: "b2", type: "lede", text: "Pourquoi un système de contribution pour du texte ne doit surtout pas copier Git." },
  {
    id: "b3",
    type: "p",
    text: "Git compare des lignes. C'est le bon choix quand on écrit du code : une ligne y est une unité de sens, et deux personnes qui touchent la même ligne ont probablement un vrai conflit à résoudre.",
  },
  {
    id: "b4",
    type: "p",
    text: "Le texte ne fonctionne pas comme ça. Un lecteur qui corrige un article ne pense jamais en lignes. Il pense « cette phrase est bancale », « ce paragraphe manque une source ». L'unité mentale est le bloc.",
  },
  {
    id: "b5",
    type: "quote",
    text: "Un diff ligne à ligne sur de la prose produit un mur rouge et vert que personne ne relit.",
  },
  {
    id: "b6",
    type: "p",
    text: "En ancrant chaque proposition sur un identifiant de bloc stable, trois problèmes disparaissent d'un coup : le diff redevient lisible, les conflits de fusion n'existent plus, et détecter qu'une proposition est périmée devient trivial — le bloc a changé, donc la proposition ne s'applique plus.",
  },
];

const textOf = (id: string) => DEMO_BLOCKS.find((b) => b.id === id)!.text;

function suggestion(s: Omit<DemoSuggestion, "original" | "kind">): DemoSuggestion {
  const original = textOf(s.blockId);
  return { ...s, original, kind: computeKind(original, s.proposed) };
}

/** Demo suggestions, in reading order. Two of them target the same block (b3). */
export const DEMO_SUGGESTIONS: DemoSuggestion[] = [
  suggestion({
    id: "s1",
    blockId: "b3",
    author: "Selim Rahmani",
    ago: "il y a 2 h",
    proposed: textOf("b3").replace("touchent", "modifient").replace("ont probablement", "ont presque toujours"),
    reason: "« touchent » est un peu vague pour un texte technique.",
  }),
  suggestion({
    id: "s2",
    blockId: "b3",
    author: "Kwame Boateng",
    ago: "il y a 40 min",
    proposed: textOf("b3").replace("une ligne y est une unité", "une ligne y est souvent une unité"),
    reason: "Nuance : ce n'est pas toujours vrai (lignes très longues, minifiées…).",
  }),
  suggestion({
    id: "s3",
    blockId: "b4",
    author: "Amina Kpodo",
    ago: "il y a 25 min",
    proposed:
      textOf("b4") +
      " C'est exactement le geste du correcteur d'imprimerie : il annote dans la marge, il ne réécrit pas la page.",
    reason: "Un exemple concret ancrerait l'idée. L'épreuve d'imprimerie, c'est le modèle mental.",
  }),
  suggestion({
    id: "s4",
    blockId: "b6",
    author: "Fatou Diallo",
    ago: "il y a 8 min",
    proposed: textOf("b6").replace("devient trivial", "devient immédiat"),
    reason: "« immédiat » se lit un peu mieux ici.",
  }),
];

/**
 * Crops two versions of a text to the changed region plus `context` words on
 * each side, so a margin card shows the edit rather than the whole paragraph.
 */
export function excerptPair(a: string, b: string, context = 5): { from: string; to: string } {
  const A = a.split(" ");
  const B = b.split(" ");
  let start = 0;
  while (start < A.length && start < B.length && A[start] === B[start]) start++;
  let end = 0;
  while (end < A.length - start && end < B.length - start && A[A.length - 1 - end] === B[B.length - 1 - end]) end++;

  const from = Math.max(0, start - context);
  const keepEnd = Math.max(0, end - context);
  const crop = (words: string[]) =>
    (from > 0 ? "… " : "") + words.slice(from, words.length - keepEnd).join(" ") + (keepEnd > 0 ? " …" : "");
  return { from: crop(A), to: crop(B) };
}

export function initialDemoState(): DemoState {
  return {
    blocks: DEMO_BLOCKS.map((b) => ({ ...b })),
    decisions: {},
    revision: 1,
    credits: [],
    lastChanged: null,
  };
}

/** Effective status of every suggestion, with `stale` derived (never stored). */
export function resolveDemo(state: DemoState): ResolvedDemoSuggestion[] {
  return DEMO_SUGGESTIONS.map((s) => {
    const decision = state.decisions[s.id];
    const { resolved_status } = resolveStatus(
      { status: decision ?? "open", block_id: s.blockId, original_text: s.original },
      state.blocks,
    );
    return { ...s, status: resolved_status };
  });
}

/** Number of suggestions still actionable by the author. */
export function pendingCount(state: DemoState): number {
  return resolveDemo(state).filter((s) => s.status === "open").length;
}

/**
 * Apply the author's decision. Mirrors `accept_suggestion`: a suggestion that
 * is no longer open (already decided, or stale) is left untouched, so a double
 * call never produces two revisions.
 */
export function decide(state: DemoState, id: string, decision: DemoDecision): DemoState {
  const target = resolveDemo(state).find((s) => s.id === id);
  if (!target || target.status !== "open") return state;

  const decisions = { ...state.decisions, [id]: decision };
  if (decision === "rejected") return { ...state, decisions, lastChanged: null };

  const blocks = state.blocks.map((b) => (b.id === target.blockId ? { ...b, text: target.proposed } : b));
  const existing = state.credits.find((c) => c.name === target.author);
  const credits = existing
    ? state.credits.map((c) => (c === existing ? { ...c, count: c.count + 1 } : c))
    : [...state.credits, { name: target.author, count: 1 }];

  return { blocks, decisions, revision: state.revision + 1, credits, lastChanged: target.blockId };
}
