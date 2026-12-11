# Reflection — 5 answers

**1. Which /grill-me recommendation did you disagree with, and why?**

GLM recommended "proper" spaced repetition with per-card due timestamps (show
cards only when due). I disagreed: due-date scheduling adds a whole time
dimension — due checks, "nothing due today" states, timezone edge cases — that
can't be built *and* tested in a 2-hour MVP. Ordering by Leitner box gives most
of the benefit (weak cards first) with a fraction of the complexity, and it's
trivially testable with pure functions.

**2. What did you cut from scope, and why?**

Login/accounts, editing and deleting decks/cards, images and rich text,
statistics/streaks, and time-based scheduling. Each one multiplies surface area
(auth alone would have eaten the whole budget), and none of them is needed to
prove the core loop: create deck → add cards → study with Leitner boxes. A small
app that's tested, committed and live beats a big one that isn't.

**3. Name one bug or mistake that a test or git diff caught (or would have caught).**

The `applyAnswer` seam caps correct answers at box 5 with `Math.min(box + 1, 5)`.
Without the "box 5 stays in box 5" test, an off-by-one (`box + 1` unclamped)
would have written box 6 to the database and crashed on the `box between 1 and
5` constraint — in production, not in dev. The validation tests similarly pin
the exact error strings ("Front is required") so a refactor can't silently
change user-facing copy.

**4. What's the difference between your GLM.md rules and a skill like tdd?**

GLM.md is *standing policy*: project-specific constraints that are always on
(secrets only from `process.env`, server-side validation limits, one ticket at a
time, files under ~200 lines). A skill like `tdd` is a *procedure* invoked for a
kind of task: red → green → refactor while building a ticket. Rules constrain
every output; a skill shapes how one job gets done. GLM.md says *what* must
always be true; the skill says *how* to work when it applies.

**5. Why must .env.local never be committed, and where do the keys live in production?**

Because it holds the Supabase secret key, which bypasses Row Level Security
entirely — anyone with it has full read/write access to the database, and a
public GitHub repo is scraped for keys within minutes. Once committed, the key
is in history forever and must be rotated. In production the keys live in
Vercel's encrypted environment-variable settings (Project → Settings →
Environment Variables), injected at build/runtime — never in the repo.
