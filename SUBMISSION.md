# Submission — StudySprint

| # | Item | Where |
|---|---|---|
| 1 | GitHub repo (public) | `https://github.com/YOUR-USERNAME/studysprint` ← fill in after Part 5 of the brief |
| 2 | Live Vercel URL | `https://studysprint-YOUR-NAME.vercel.app` ← fill in after deploying (docs/DEPLOYMENT.md) |
| 3 | PRD | [`docs/PRD.md`](docs/PRD.md) |
| 4 | Tickets folder | [`docs/tickets/`](docs/tickets/) (5 vertical slices with dependencies) |
| 5 | Screenshot: `npm test` passing | 18 tests, 2 files — see below |
| 6 | Screenshot: `git log --oneline` | 9 commits — see below |
| 7 | Reflection | [`REFLECTION.md`](REFLECTION.md) |

## 5 — npm test output (screenshot this)

```
 ✓ src/lib/validation.test.ts (10 tests)
 ✓ src/lib/leitner.test.ts (8 tests)

 Test Files  2 passed (2)
      Tests  18 passed (18)
```

Covers all six required cases: correct answer moves box 2→3, box 5 stays at 5,
wrong answer sends box 4→1, study order picks the box-1 card from boxes 3/1/2,
empty front rejected with "Front is required", 201-character back rejected.

## 6 — git log --oneline (screenshot this)

```
9 commits: chore (setup) → docs (PRD) → docs (tickets) → feat (decks) →
feat (cards) → feat (study mode) → feat (UI) → chore (deploy) → docs (reflection)
```

Each feature was built on its own branch (`ticket-1`…`ticket-4`) and merged into
`main`. No `.env` file or key exists anywhere in the history.

## Notes for the reviewer

- Built with **GLM** as the coding assistant (the brief's "Claude Code" steps
  were followed with GLM instead; the rules file is therefore `GLM.md`).
- Supabase/Vercel accounts require browser sign-up (GitHub OAuth + email
  verification), so the live URL is the one manual step — the exact 10-minute
  procedure is in [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md), and the database
  schema is reproducible from [`supabase/schema.sql`](supabase/schema.sql).
