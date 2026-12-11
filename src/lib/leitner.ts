// Pure Leitner-box logic — the test seam for study mode (PRD §7).
// No framework imports here on purpose.

export const BOX_MIN = 1;
export const BOX_MAX = 5;

/**
 * Rule 2: a correct answer moves the card up one box, capped at BOX_MAX.
 * Rule 3: a wrong answer sends the card back to box 1, from anywhere.
 */
export function applyAnswer(box: number, correct: boolean): number {
  if (!correct) return BOX_MIN;
  return Math.min(box + 1, BOX_MAX);
}

type StudyCard = { box: number; created_at: string };

function byLeitnerOrder(a: StudyCard, b: StudyCard): number {
  // Rule 4: lowest box first; ties broken by oldest created_at first.
  if (a.box !== b.box) return a.box - b.box;
  return a.created_at.localeCompare(b.created_at);
}

/** The next card to study, or null when the queue is empty. */
export function nextCard<T extends StudyCard>(cards: T[]): T | null {
  if (cards.length === 0) return null;
  return [...cards].sort(byLeitnerOrder)[0];
}

/** The whole deck sorted into study order (one pass = one session). */
export function sortForStudy<T extends StudyCard>(cards: T[]): T[] {
  return [...cards].sort(byLeitnerOrder);
}
