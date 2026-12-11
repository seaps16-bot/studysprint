import { describe, expect, it } from "vitest";
import { validateDeckName } from "./validation";

describe("validateDeckName", () => {
  it("rejects an empty name", () => {
    const result = validateDeckName("");
    expect(result).toEqual({ ok: false, error: "Name is required" });
  });

  it("rejects a whitespace-only name", () => {
    const result = validateDeckName("   ");
    expect(result).toEqual({ ok: false, error: "Name is required" });
  });

  it("rejects a name longer than 80 characters", () => {
    const result = validateDeckName("a".repeat(81));
    expect(result).toEqual({
      ok: false,
      error: "Name must be 80 characters or fewer",
    });
  });

  it("accepts a valid name", () => {
    expect(validateDeckName("Spanish verbs")).toEqual({ ok: true });
  });
});
