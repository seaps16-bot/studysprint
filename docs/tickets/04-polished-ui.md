# Ticket 4 — Polished UI (frontend-design skill)

**Depends on:** Ticket 3
**Delivers (vertical slice):** a calm, readable, phone-friendly visual design across all three pages.

## Visual direction
Calm study app. Warm off-white background (`#faf7f2`), one strong accent colour (deep indigo `#4f46e5`), generous whitespace, rounded cards with soft shadows. A big readable card centred in study mode that flips to show the answer, with clear "Got it" (green) / "Missed it" (red) buttons. Must work on a phone screen (single column, large tap targets, text ≥ 16px).

## Scope
- Shared layout: centred max-width container, app header with the StudySprint wordmark linking home.
- Home: deck list as cards in a responsive grid; the new-deck form in a subtle panel.
- Deck page: add-card form above the card list; each card row shows front text and a small box badge (B1–B5).
- Study page: the flip card is the hero — min-height ~16rem, centred, flips on "Show answer"; buttons full-width on mobile.
- Use Tailwind only; no new component libraries.

## Acceptance criteria
- All pages readable and usable at 375px width.
- Study card flips between question and answer without page reload.
- No logic changes — `npm test` still passes untouched.

## Done when
The three pages share one visual language and the study screen feels like a real flashcard.
