import type { ValidationResult } from "./types";

export const DECK_NAME_MAX = 80;
export const CARD_FIELD_MAX = 200;

export function validateDeckName(name: string): ValidationResult {
  const trimmed = name.trim();
  if (trimmed.length === 0) {
    return { ok: false, error: "Name is required" };
  }
  if (trimmed.length > DECK_NAME_MAX) {
    return { ok: false, error: `Name must be ${DECK_NAME_MAX} characters or fewer` };
  }
  return { ok: true };
}

export function validateCard(input: {
  front: string;
  back: string;
}): ValidationResult {
  const front = input.front.trim();
  const back = input.back.trim();

  if (front.length === 0) {
    return { ok: false, error: "Front is required" };
  }
  if (back.length === 0) {
    return { ok: false, error: "Back is required" };
  }
  if (front.length > CARD_FIELD_MAX) {
    return {
      ok: false,
      error: `Front must be ${CARD_FIELD_MAX} characters or fewer`,
    };
  }
  if (back.length > CARD_FIELD_MAX) {
    return {
      ok: false,
      error: `Back must be ${CARD_FIELD_MAX} characters or fewer`,
    };
  }
  return { ok: true };
}
