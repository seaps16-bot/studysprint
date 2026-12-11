# StudySprint

A tiny flashcard app: create decks, add cards (question on the front, answer on the
back), and study them with Leitner boxes. A right answer moves a card up a box
(max 5); a wrong answer sends it back to box 1. Lowest boxes are shown first.

Built with GLM as the coding assistant, following a PRD → tickets → TDD → git →
deploy process. No AI inside the app, no paid services.

## Stack

Next.js (App Router, TypeScript) · Tailwind · Supabase Postgres · Vitest · Vercel

## Docs

- [PRD](docs/PRD.md) — problem, user stories, acceptance criteria, data model, Leitner rules
- [Tickets](docs/tickets/) — 5 vertical slices with dependencies
- [Deployment guide](docs/DEPLOYMENT.md) — Supabase + Vercel step by step
- [Reflection](REFLECTION.md) — 5 answers on the process

## Run locally

```bash
npm install
# create .env.local with your Supabase values (gitignored — never commit it):
#   SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
#   SUPABASE_SECRET_KEY=sb_secret_xxxxxxxxxxxxxxxxxxxx
npm run dev                  # http://localhost:3000
```

Database setup: run [`supabase/schema.sql`](supabase/schema.sql) once in the
Supabase SQL Editor.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm test` | Run the Vitest suite (18 tests: Leitner rules + validation) |
| `npm run build` | Production build |
| `npm run lint` | Lint |

## How study mode works

1. Every new card starts in **box 1**.
2. **Got it** → the card moves up one box, capped at box 5.
3. **Missed it** → the card goes back to box 1.
4. Cards are shown lowest-box-first; ties broken by oldest first.

The rules live in [`src/lib/leitner.ts`](src/lib/leitner.ts) and are covered by
[`src/lib/leitner.test.ts`](src/lib/leitner.test.ts).
