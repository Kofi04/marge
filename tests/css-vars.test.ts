import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

/**
 * Every `var(--x)` used in the code must be defined somewhere. An undefined
 * custom property fails silently in CSS (the declaration is dropped), which is
 * how `var(--serif)` once rendered article text in the UI font.
 */

const ROOT = join(__dirname, "..");
// Set by next/font on <html> (app/layout.tsx), not in a stylesheet.
const NEXT_FONT_VARS = new Set(["font-manrope", "font-newsreader"]);

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.(tsx?|css)$/.test(name) ? [path] : [];
  });
}

describe("CSS custom properties", () => {
  it("are all defined", () => {
    const files = ["app", "components", "lib"].flatMap((d) => sourceFiles(join(ROOT, d)));
    const sources = files.map((f) => readFileSync(f, "utf8"));
    const defined = new Set(sources.flatMap((s) => [...s.matchAll(/(--[a-z0-9-]+)\s*:/g)].map((m) => m[1].slice(2))));

    const undefinedVars = new Set<string>();
    for (const s of sources) {
      for (const [, name] of s.matchAll(/var\(--([a-z0-9-]+)/g)) {
        if (!defined.has(name) && !NEXT_FONT_VARS.has(name)) undefinedVars.add(name);
      }
    }
    expect([...undefinedVars].sort()).toEqual([]);
  });
});
