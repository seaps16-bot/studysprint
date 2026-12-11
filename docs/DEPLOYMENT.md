# Deployment guide — Supabase + Vercel

The app is deploy-ready. Accounts on Supabase/Vercel require browser sign-up
(GitHub OAuth + email verification), so those two steps are manual. Everything
else is in this repo.

## 1. Supabase (database)

1. Go to supabase.com/dashboard → **New project**.
2. Name it `studysprint`, set a database password (save it), pick the closest region.
3. Wait ~2 minutes for provisioning.
4. Open **SQL Editor → New query**, paste the contents of
   [`supabase/schema.sql`](../supabase/schema.sql), click **Run**.
5. Open **Project Settings → API Keys** and copy:
   - **Project URL** (`https://<ref>.supabase.co`)
   - **Secret key** (`sb_secret_…`; on older dashboards: the `service_role` key)

> Never paste the secret key into code, chat, or a screenshot.

## 2. Local environment

Create a file named `.env.local` in the project root with the two values above:

```
SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
SUPABASE_SECRET_KEY=sb_secret_xxxxxxxxxxxxxxxxxxxx
```

Then verify it's protected: `git status` must NOT list `.env.local`
(`.gitignore` covers `.env*`).

## 3. GitHub (public repo)

```bash
# On github.com: New repository → name "studysprint", Public,
# leave README/.gitignore/license unticked (repo must start empty).
git remote add origin https://github.com/YOUR-USERNAME/studysprint.git
git branch -M main
git push -u origin main
```

If git asks for a password, use the GitHub CLI instead: `brew install gh`,
`gh auth login`, then push again.

## 4. Vercel (hosting)

1. vercel.com → log in with GitHub → **Add New… → Project**.
2. Import `studysprint` (grant the Vercel GitHub App access if asked).
3. Framework preset: **Next.js** (auto-detected). Leave build settings as-is.
4. **Environment Variables** — add both, same names/values as `.env.local`:

   | Name | Value |
   |---|---|
   | `SUPABASE_URL` | your Project URL |
   | `SUPABASE_SECRET_KEY` | your secret key |

5. Click **Deploy**, wait 1–2 minutes, open the live URL.
6. Smoke test: create a deck, add a card, study it (answer once, check the box
   number changes on the deck page).

Every later `git push` to `main` redeploys automatically.

## Troubleshooting

| Symptom | Fix |
|---|---|
| Build failed on Vercel | Run `npm run build` locally and fix the error first |
| Site loads but saving fails | Env vars missing/misspelled → Vercel → Settings → Environment Variables, then Deployments → ⋯ → **Redeploy** |
| `permission denied for table` | Database call leaked into browser code — all DB access must stay in server code using `SUPABASE_SECRET_KEY` |
| App worked, stopped weeks later | Supabase free plan pauses idle projects → dashboard → **Restore project** |
