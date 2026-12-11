# Ticket 3 — Study mode with Leitner boxes

**Depends on:** Ticket 2
**Delivers (vertical slice):** a study page where cards are shown one at a time in Leitner order; right/wrong answers update boxes in the database.

## Scope
- Page `/decks/[id]/study`: shows one card front, a "Show answer" flip, then "Got it" / "Missed it" buttons.
- Study queue = the deck's cards ordered by `nextCard` rules (lowest box first, oldest first within a box). One pass through the queue = one session.
- "Got it" → server action `answerCard(cardId, true)` → box becomes `min(box + 1, 5)`.
- "Missed it" → `answerCard(cardId, false)` → box becomes 1.
- Session-complete state when the queue is empty, with a "Study again" link.
- "Study" button on the deck detail page navigates here.

## Test seams (tests first, TDD)
- `applyAnswer(box, correct)` in `src/lib/leitner.ts`:
  - box 2 + correct → 3
  - box 5 + correct → 5 (capped)
  - box 4 + wrong → 1
  - box 1 + wrong → 1
- `nextCard(cards)` in `src/lib/leitner.ts`:
  - given boxes [3, 1, 2] → returns the box-1 card
  - same box → oldest `created_at` first
  - empty array → `null`

## Acceptance criteria
- AC-9 through AC-14 from the PRD pass.
- `npm test` passes with the Leitner tests.

## Done when
Studying a deck shows the weakest card first; answering updates the card's box in Supabase (visible on the deck page's card list).
