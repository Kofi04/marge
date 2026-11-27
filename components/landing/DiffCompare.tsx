"use client";

import { useState } from "react";
import { DEMO_SUGGESTIONS } from "@/lib/landing-demo";
import { Diff } from "@/components/ui/Diff";
import { Avatar } from "@/components/ui/Avatar";
import { Pill } from "@/components/ui/Pill";

const S = DEMO_SUGGESTIONS[0];

/** Wraps prose at a fixed width, the way a line-based tool would see it. */
function hardWrap(text: string, width = 58): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    if ((line + " " + word).trim().length > width) {
      lines.push(line);
      line = word;
    } else line = (line + " " + word).trim();
  }
  return line ? [...lines, line] : lines;
}

/** Same correction, shown as a line-based diff then as Marge's word diff. */
export function DiffCompare() {
  const [view, setView] = useState<"lines" | "marge">("marge");
  const before = hardWrap(S.original);
  const after = hardWrap(S.proposed);

  return (
    <div className="overflow-hidden rounded-2xl border border-rule bg-paper shadow-[0_30px_60px_-44px_rgba(23,25,28,.5)]">
      <div className="flex items-center justify-between gap-3 border-b border-rule bg-panel px-4 py-2.5">
        <span className="text-[12px] text-ink-faint">La même correction, deux outils</span>
        <div role="tablist" className="flex gap-1 rounded-lg bg-paper p-1 ring-1 ring-rule">
          {(
            [
              ["lines", "Diff ligne à ligne"],
              ["marge", "Marge"],
            ] as const
          ).map(([v, label]) => (
            <button
              key={v}
              role="tab"
              aria-selected={view === v}
              onClick={() => setView(v)}
              className={`rounded-md px-3 py-1 text-[12.5px] font-medium transition-colors ${
                view === v ? "bg-ink text-paper" : "text-ink-soft hover:text-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="min-h-[260px] p-5">
        {view === "lines" ? (
          <div>
            <div className="overflow-x-auto rounded-lg bg-[#17191c] p-4 font-mono text-[12px] leading-[1.75] text-[#a9acb2]">
              <div className="text-[#8b97f0]">@@ article.md · lignes 12-15 @@</div>
              {before.map((l, i) =>
                l === after[i] ? (
                  <div key={`s${i}`}>&nbsp; {l}</div>
                ) : (
                  <div key={`d${i}`} className="bg-[#3a2020] text-[#e8a7a3]">
                    - {l}
                  </div>
                ),
              )}
              {after.map((l, i) =>
                l === before[i] ? null : (
                  <div key={`a${i}`} className="bg-[#16271f] text-[#7fcfa5]">
                    + {l}
                  </div>
                ),
              )}
            </div>
            <p className="mt-3 font-mono text-[12px] text-ink-faint">
              fork → branche → commit → pull request → review → merge. Pour deux mots.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_220px]">
            <p className="border-l-2 border-pencil pl-4 font-serif text-[16px] leading-[1.7] text-ink">
              <Diff from={S.original} to={S.proposed} size={16} />
            </p>
            <div className="self-start rounded-[10px] border border-rule p-3">
              <div className="mb-2 flex items-center gap-2">
                <Avatar name={S.author} size={20} tone="pencil" />
                <span className="text-[12px] font-semibold">{S.author}</span>
                <span className="ml-auto">
                  <Pill tone="typo">correction</Pill>
                </span>
              </div>
              <p className="text-[12px] leading-snug text-ink-soft">{S.reason}</p>
              <p className="mt-2 font-mono text-[10.5px] text-ink-faint">¶ ancrée sur le bloc b3</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
