import { describe, it, expect } from "vitest";
import { isDeletionConfirmed } from "@/lib/account";

describe("isDeletionConfirmed", () => {
  it("accepts the exact handle, with or without @", () => {
    expect(isDeletionConfirmed("yao", "yao")).toBe(true);
    expect(isDeletionConfirmed("@yao", "yao")).toBe(true);
  });

  it("ignores surrounding spaces and case", () => {
    expect(isDeletionConfirmed("  @Yao ", "yao")).toBe(true);
  });

  it("rejects a cancelled dialog, an empty value or another handle", () => {
    expect(isDeletionConfirmed(null, "yao")).toBe(false);
    expect(isDeletionConfirmed("", "yao")).toBe(false);
    expect(isDeletionConfirmed("yaoo", "yao")).toBe(false);
    expect(isDeletionConfirmed("supprimer", "yao")).toBe(false);
  });
});
