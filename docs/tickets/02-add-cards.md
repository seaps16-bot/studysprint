# Ticket 2 — Add cards to a deck, with validation

**Depends on:** Ticket 1
**Delivers (vertical slice):** a deck detail page where a user adds question/answer cards; invalid cards are rejected with clear messages.

## Scope
- Page `/decks/[id]`: deck name as heading, "Add card" form (front textarea, back textarea, save button), and the list of the deck's cards (front text + box number).
- Server action `addCard(deckId, front, back)` — validates via the `validateCard` seam, inserts with `box: 1`, revalidates the page.
- Validation errors are shown next to the form (returned from the action, not thrown).
- Clicking a deck on the home page navigates here.

## Test seams (tests first, TDD)
- `validateCard({ front, back })` in `src/lib/validation.ts`:
  - empty front → `{ ok: false, error: "Front is required" }`
  - empty back → `{ ok: false, error: "Back is required" }`
  - front of 201 chars → rejected (max 200)
  - back of 201 chars → rejected (max 200)
  - front/back of exactly 200 chars → `{ ok: true }`
  - whitespace-only front/back → treated as empty

## Acceptance criteria
- AC-4, AC-5, AC-6, AC-7, AC-8 from the PRD pass.
- `npm test` passes with the new validation tests.

## Done when
Adding a valid card shows it in the deck's card list; submitting an empty front shows "Front is required" and saves nothing.
