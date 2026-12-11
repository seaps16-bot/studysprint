# Ticket 5 — Deploy to Vercel

**Depends on:** Ticket 1 only (deploy early; every later push to `main` redeploys automatically)
**Delivers:** the app live on a public Vercel URL, reading/writing the Supabase production database.

## Scope
- Push the repo to a **public** GitHub repository named `studysprint`.
- Vercel → Add New… → Project → Import `studysprint` (framework preset: Next.js, defaults).
- Add environment variables in Vercel (same names/values as `.env.local`):
  - `SUPABASE_URL`
  - `SUPABASE_SECRET_KEY`
- Deploy; open the live URL; create a deck and add a card to prove the production database works.

## Acceptance criteria
- Live URL loads, creates decks, adds cards, and study mode updates boxes.
- `.env.local` is not in the repo; secrets exist only in Vercel's settings and locally.
- `git push` to `main` triggers a redeploy.

## Done when
The submission's live URL passes AC-1, AC-4 and AC-9 in production.
