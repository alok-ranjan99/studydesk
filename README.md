# StudyDesk

A private, Notion-style study tracker: topics with status, sources, references and notes,
across learning roadmaps. Next.js + Tailwind + Supabase, dark and light themes, Inter font.

## Preloaded tracks
- **Spark Mastery - 15 Day Plan**: fundamentals to internals, optimization and two projects.
- **AI Engineer in 6 Months**: the month-by-month roadmap with free course links.

## Setup
1. Create a free project at https://supabase.com (New project, pick a region, set a database password).
2. In the Supabase dashboard open **SQL Editor** and run `supabase/schema.sql`, then `supabase/seed.sql`.
3. In **Authentication > Sign In / Providers**, keep Email enabled. (For a single private user you can
   disable "Confirm email" so sign-up works instantly.)
4. Copy `.env.example` to `.env.local` and fill in the project URL and anon key
   (Supabase dashboard > Project Settings > API).
5. `npm install` then `npm run dev`. Open http://localhost:3000, create your account, sign in.

## Deploy to Vercel (free)
1. Push this repo to GitHub.
2. At https://vercel.com sign in with GitHub, "Add New > Project", import the repo.
3. Add the two env vars from `.env.local` in the Vercel project settings, deploy.

## Stack
- Next.js (App Router) + Tailwind CSS, Inter font, lucide icons, next-themes
- Supabase: Postgres + Row Level Security + email/password auth
- Content (tracks/modules/topics) is shared; progress, sources, refs and notes are per user.
