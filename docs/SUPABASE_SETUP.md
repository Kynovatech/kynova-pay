# Supabase Setup Guide — Kynova Pay

1. Create a Supabase project in the Supabase Dashboard.
2. Copy `.env.example` to `.env.local` and set:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (server-side only, never commit)
   - `NEXT_PUBLIC_DEMO_MODE="false"`
3. Apply migrations in `supabase/migrations/` in order:
   - `202612160001_profiles_and_rls.sql`
   - `202612160002_financial_ledger_and_rls.sql`
   - `202612160003_campus_network_foundation.sql`
4. Enable Email/Password auth in Supabase Auth settings and add your app URL to Redirect URLs (`/auth/verify`, `/auth/reset-password`).
