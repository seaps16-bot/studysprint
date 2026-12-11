import { describe, expect, it } from "vitest";
import { validateCard, validateDeckName } from "./validation";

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

describe("validateCard", () => {
  it("rejects an empty front with 'Front is required'", () => {
    const result = validateCard({ front: "", back: "Paris" });
    expect(result).toEqual({ ok: false, error: "Front is required" });
  });

  it("rejects a whitespace-only front", () => {
    const result = validateCard({ front: "   ", back: "Paris" });
    expect(result).toEqual({ ok: false, error: "Front is required" });
  });

  it("rejects an empty back with 'Back is required'", () => {
    const result = validateCard({ front: "Capital of France?", back: " " });
    expect(result).toEqual({ ok: false, error: "Back is required" });
  });

  it("rejects a front longer than 200 characters", () => {
    const result = validateCard({ front: "a".repeat(201), back: "ok" });
    expect(result).toEqual({
      ok: false,
      error: "Front must be 200 characters or fewer",
    });
  });

  it("rejects a back longer than 200 characters", () => {
    const result = validateCard({ front: "ok", back: "b".repeat(201) });
    expect(result).toEqual({
      ok: false,
      error: "Back must be 200 characters or fewer",
    });
  });

  it("accepts front and back of exactly 200 characters", () => {
    const result = validateCard({
      front: "a".repeat(200),
      back: "b".repeat(200),
    });
    expect(result).toEqual({ ok: true });
  });
});
