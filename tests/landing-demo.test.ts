import { describe, it, expect } from "vitest";
import { DEMO_SUGGESTIONS, decide, excerptPair, initialDemoState, pendingCount, resolveDemo } from "@/lib/landing-demo";

const statusOf = (state: ReturnType<typeof initialDemoState>, id: string) =>
  resolveDemo(state).find((s) => s.id === id)!.status;

describe("landing demo", () => {
  it("starts at revision 1 with every suggestion open", () => {
    const s = initialDemoState();
    expect(s.revision).toBe(1);
    expect(pendingCount(s)).toBe(DEMO_SUGGESTIONS.length);
  });

  it("classifies kinds with the real 25-char threshold", () => {
    const kinds = Object.fromEntries(DEMO_SUGGESTIONS.map((s) => [s.id, s.kind]));
    expect(kinds).toEqual({ s1: "typo", s2: "typo", s3: "edit", s4: "typo" });
  });

  it("accepting replaces the block, bumps the revision and credits the author", () => {
    const s = decide(initialDemoState(), "s4", "accepted");
    expect(s.revision).toBe(2);
    expect(s.blocks.find((b) => b.id === "b6")!.text).toContain("devient immédiat");
    expect(s.credits).toEqual([{ name: "Fatou Diallo", count: 1 }]);
    expect(s.lastChanged).toBe("b6");
  });

  it("makes the other suggestion on the same block stale", () => {
    const s = decide(initialDemoState(), "s1", "accepted");
    expect(statusOf(s, "s1")).toBe("accepted");
    expect(statusOf(s, "s2")).toBe("stale");
    expect(statusOf(s, "s3")).toBe("open");
  });

  it("ignores a stale suggestion and a double accept (single revision N+1)", () => {
    let s = decide(initialDemoState(), "s1", "accepted");
    const afterStale = decide(s, "s2", "accepted");
    expect(afterStale).toBe(s);
    s = decide(s, "s1", "accepted");
    expect(s.revision).toBe(2);
  });

  it("crops a diff to the changed region with context", () => {
    const { from, to } = excerptPair("a b c d e f g h i j", "a b c d e X g h i j", 2);
    expect(from).toBe("… d e f g h …");
    expect(to).toBe("… d e X g h …");
  });

  it("keeps the whole text when the change is near both ends", () => {
    expect(excerptPair("un deux trois", "un 2 trois")).toEqual({ from: "un deux trois", to: "un 2 trois" });
  });

  it("rejecting (stet) leaves the text and the revision untouched", () => {
    const initial = initialDemoState();
    const s = decide(initial, "s3", "rejected");
    expect(s.revision).toBe(1);
    expect(s.blocks).toEqual(initial.blocks);
    expect(statusOf(s, "s3")).toBe("rejected");
    expect(pendingCount(s)).toBe(DEMO_SUGGESTIONS.length - 1);
  });
});
