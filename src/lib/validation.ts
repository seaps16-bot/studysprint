import type { ValidationResult } from "./types";

export const DECK_NAME_MAX = 80;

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
