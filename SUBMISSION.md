# Submission — StudySprint

| # | Item | Where |
|---|---|---|
| 1 | GitHub repo (public) | **https://github.com/seaps16-bot/studysprint** |
| 2 | Live Vercel URL | **https://studysprint-iota.vercel.app** |
| 3 | PRD | [`docs/PRD.md`](docs/PRD.md) |
| 4 | Tickets folder | [`docs/tickets/`](docs/tickets/) (5 vertical slices with dependencies) |
| 5 | Screenshot: `npm test` passing | 18 tests, 2 files — see below |
| 6 | Screenshot: `git log --oneline` | 10 commits — see below |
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
d131d6b docs: reflection and submission checklist
a7b9938 chore: deploy artifacts (env example, schema, README, deployment guide)
9e52ae2 feat: polished calm UI with flip-card study mode
3cadece feat: study mode with Leitner boxes
788e1cf feat: add cards to a deck with validation
b200b55 feat: create and list decks
9c82192 docs: tickets
78e13f2 docs: PRD for StudySprint
143233d chore: project setup, skills config and GLM.md
```

(plus one final commit adding the live URLs to this file)

Each feature was built on its own branch (`ticket-1`…`ticket-4`, all visible on
GitHub) and merged into `main`. No `.env` file or key exists anywhere in the
history — verified with a secret scan.

## Deployment details

- **Live app:** https://studysprint-iota.vercel.app — smoke-tested in
  production: deck list renders from the live database (HTTP 200).
- **Database:** Supabase project `studysprint` (region ap-south-1), schema from
  [`supabase/schema.sql`](supabase/schema.sql), RLS enabled on both tables with
  no policies (server-only access). Verified end-to-end: deck → card (box 1) →
  correct answer (box 2) → cleanup.
- **Secrets:** `SUPABASE_URL` + `SUPABASE_SECRET_KEY` live in Vercel's
  environment-variable settings and in local `.env.local` (gitignored) only.

## Notes for the reviewer

- Built with **GLM** as the coding assistant (the brief's "Claude Code" steps
  were followed with GLM instead; the rules file is therefore `GLM.md`).
- The database schema is reproducible from
  [`supabase/schema.sql`](supabase/schema.sql); the full deploy procedure is in
  [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md).
