# Ticket 1 — App skeleton + create a deck + list decks

**Depends on:** none
**Delivers (vertical slice):** a running Next.js app, deployed-ready, where a user can create a deck and see all decks. Data persists in Supabase.

## Scope
- Scaffold Next.js (App Router, TypeScript) + Tailwind + Vitest. Package manager: npm.
- Supabase server client in `src/lib/supabase.ts` — reads `SUPABASE_URL` and `SUPABASE_SECRET_KEY` from `process.env`, created lazily inside a function (never at module top level, never in client components).
- `decks` table already exists in Supabase (SQL in PRD §6).
- Home page `/`: heading "StudySprint", a "New deck" form (name input + button), and the list of decks with name + card count.
- Server action `createDeck` — validates via the `validateDeckName` seam, inserts, revalidates `/`.
- Server function `listDecks` — returns decks with card counts, newest first.

## Test seams (tests first, TDD)
- `validateDeckName(name)` in `src/lib/validation.ts`:
  - empty/whitespace name → `{ ok: false, error: "Name is required" }`
  - name > 80 chars → `{ ok: false, error: "Name must be 80 characters or fewer" }`
  - valid name → `{ ok: true }`

## Acceptance criteria
- AC-1, AC-2, AC-3 from the PRD pass.
- `npm test` passes; `npm run build` passes; `npm run dev` shows the page at localhost:3000.
- No secrets in code; `.env.local` is gitignored.

## Done when
Creating a deck on the running app saves to Supabase and the deck appears in the list on reload.
