# StudySprint — Product Requirements Document

> Produced with GLM using the `grill-me` and `to-spec` skills. Scope decisions were made during the grilling session; the open questions were resolved with the recommended defaults listed at the bottom.

## 1. Problem and users

Students cramming for exams lose track of *what* to review and *when*. Paper flashcards work, but they don't schedule themselves — every card comes back every session, so learners waste time on cards they already know. StudySprint is a tiny web app for a single student: they create decks, add question/answer cards, and study them with a Leitner box system that shows weak cards first and spaces out the ones they keep getting right. No accounts, no AI, no paid services — just focused repetition.

## 2. Goals and non-goals

**Goal:** a working, tested, deployed MVP in ~2 hours of build time.

**Non-goal:** a full spaced-repetition platform. Anything that doesn't serve "create deck → add cards → study" is cut.

## 3. User stories

- US-1: As a student, I can create a named deck so I can group cards by subject.
- US-2: As a student, I can see a list of all my decks so I can pick one to work on.
- US-3: As a student, I can add a card (front = question, back = answer) to a deck.
- US-4: As a student, I get a clear error if I try to save an invalid card, so I don't save junk.
- US-5: As a student, I can study a deck: I see the front of one card at a time, reveal the answer, and mark whether I got it right or wrong.
- US-6: As a student, cards I get wrong come back sooner (box 1) and cards I get right come back less often (higher boxes), so I spend time on my weak spots.
- US-7: As a student, I know when a study session is finished (all cards in the session queue answered).

## 4. Acceptance criteria (testable)

### Decks
- AC-1: Submitting the new-deck form with a name of 1–80 characters creates the deck and it appears in the deck list.
- AC-2: Submitting the new-deck form with an empty name shows "Name is required" and nothing is saved.
- AC-3: The deck list shows each deck's name and its card count.

### Cards
- AC-4: Saving a card with an empty front shows "Front is required" and nothing is saved.
- AC-5: Saving a card with an empty back shows "Back is required" and nothing is saved.
- AC-6: Saving a card with a front longer than 200 characters is rejected with a validation error.
- AC-7: Saving a card with a back longer than 200 characters is rejected with a validation error.
- AC-8: A newly created card starts in box 1.

### Study mode (Leitner)
- AC-9: A card in box 2 answered correctly moves to box 3.
- AC-10: A card in box 5 answered correctly stays in box 5 (boxes are capped at 5).
- AC-11: A card in box 4 answered wrong goes back to box 1.
- AC-12: Given cards in boxes 3, 1 and 2, the next card shown is the box-1 card (lowest box first).
- AC-13: Within the same box, the oldest card (earliest `created_at`) is shown first.
- AC-14: When every card in the session queue has been answered, a "session complete" state is shown with a way to restart.

### Security / plumbing
- AC-15: The browser never talks to Supabase directly; all reads/writes happen in server code using `SUPABASE_SECRET_KEY`.
- AC-16: No `.env` file or key appears in the git history.

## 5. Out of scope

- Login, accounts, or sharing between users (single-user app).
- Editing or deleting decks and cards (adding only; delete is a stretch goal).
- Images, rich text, import/export.
- Statistics pages, charts, streaks, reminders.
- Real spaced-repetition scheduling with timestamps/due dates — box order only.
- Anything needing a paid service or an API key besides Supabase.

## 6. Data model (Supabase Postgres)

### `decks`
| Column | Type | Constraints |
|---|---|---|
| id | uuid | primary key, default `gen_random_uuid()` |
| name | text | not null, `char_length(name) between 1 and 80` |
| created_at | timestamptz | default `now()` |

### `cards`
| Column | Type | Constraints |
|---|---|---|
| id | uuid | primary key, default `gen_random_uuid()` |
| deck_id | uuid | not null, references `decks(id)` on delete cascade |
| front | text | not null, `char_length(front) between 1 and 200` |
| back | text | not null, `char_length(back) between 1 and 200` |
| box | int | not null, default 1, `box between 1 and 5` |
| created_at | timestamptz | default `now()` |

Row Level Security is **enabled on both tables with no policies**: the browser has zero access; only server code holding the secret key can read/write.

## 7. Leitner rules (exact)

1. There are 5 boxes, numbered 1–5. Every new card starts in box 1.
2. **Correct answer:** the card moves up exactly one box, capped at box 5 (`min(box + 1, 5)`).
3. **Wrong answer:** the card moves to box 1, regardless of where it was.
4. **Study order:** cards are shown lowest-box-first; ties are broken by oldest `created_at` first.
5. A study session is the deck's cards sorted by rule 4; the session ends when the queue is empty.

## 8. Test seams (the functions all tests go through)

Pure, framework-free functions in `src/lib/`:

- `applyAnswer(card, correct)` → returns the card's new box number per rules 2–3.
- `nextCard(cards)` → returns the next card to study per rule 4 (or `null` when empty).
- `validateCard(input)` → returns `{ ok: true }` or `{ ok: false, error }` for AC-4…AC-7.
- `validateDeckName(name)` → returns `{ ok: true }` or `{ ok: false, error }` for AC-2.

Server actions call these seams; the UI never contains Leitner or validation logic.

## 9. Grill-me decision log

Decisions made during grilling (with GLM):

1. **No login** — single user, data is global to the deployment. (Accepted recommendation.)
2. **Box-order study, not time-based scheduling** — real SRS due-dates were recommended as the "proper" approach, but I **disagreed**: computing due dates and "is this card due today" adds a whole time dimension that can't be built and tested in 2 hours. Box order gives 80% of the benefit for 20% of the work.
3. **Server Actions instead of API routes** — less boilerplate, same security boundary. (Accepted.)
4. **RLS on with no policies** — browser locked out completely; server-only access via secret key. (Accepted.)
5. **Card count on deck list** — cheap and useful; kept. (Accepted.)
6. **No edit/delete in MVP** — delete deck is a stretch goal only. (Accepted.)
7. **Session = one pass through the sorted queue** — no infinite looping within a session. (Accepted.)
8. **Deploy right after ticket 1** — every later push redeploys automatically. (Accepted.)

Open questions resolved with recommended defaults: styling via Tailwind with a calm "warm off-white + one accent" direction; tests with Vitest on the pure seams only (no component tests in MVP); npm as package manager.
