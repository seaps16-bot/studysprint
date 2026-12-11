import { describe, expect, it } from "vitest";
import { applyAnswer, nextCard, sortForStudy } from "./leitner";

const card = (id: string, box: number, created_at: string) => ({
  id,
  box,
  created_at,
});

describe("applyAnswer", () => {
  it("moves a card in box 2 up to box 3 on a correct answer", () => {
    expect(applyAnswer(2, true)).toBe(3);
  });

  it("keeps a card in box 5 in box 5 on a correct answer (top box)", () => {
    expect(applyAnswer(5, true)).toBe(5);
  });

  it("sends a card in box 4 back to box 1 on a wrong answer", () => {
    expect(applyAnswer(4, false)).toBe(1);
  });

  it("keeps a box-1 card in box 1 on a wrong answer", () => {
    expect(applyAnswer(1, false)).toBe(1);
  });
});

describe("nextCard", () => {
  it("shows the lowest-box card first: boxes 3, 1, 2 → the box-1 card", () => {
    const cards = [
      card("box3", 3, "2026-01-01T00:00:00Z"),
      card("box1", 1, "2026-01-02T00:00:00Z"),
      card("box2", 2, "2026-01-03T00:00:00Z"),
    ];
    expect(nextCard(cards)?.id).toBe("box1");
  });

  it("breaks ties within a box by oldest created_at first", () => {
    const cards = [
      card("newer", 1, "2026-01-02T00:00:00Z"),
      card("older", 1, "2026-01-01T00:00:00Z"),
    ];
    expect(nextCard(cards)?.id).toBe("older");
  });

  it("returns null when there are no cards", () => {
    expect(nextCard([])).toBeNull();
  });
});

describe("sortForStudy", () => {
  it("orders the whole queue lowest-box-first, oldest first within a box", () => {
    const cards = [
      card("a", 2, "2026-01-01T00:00:00Z"),
      card("b", 1, "2026-01-02T00:00:00Z"),
      card("c", 1, "2026-01-01T00:00:00Z"),
    ];
    expect(sortForStudy(cards).map((c) => c.id)).toEqual(["c", "b", "a"]);
  });
});
