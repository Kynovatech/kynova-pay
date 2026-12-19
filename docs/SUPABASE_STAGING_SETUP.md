# Supabase Staging Setup — `kynova-pay-staging` (Stage 06C)

## Configuration Format
Kynova Pay supports the new Supabase Publishable & Secret key format (`src/config/env.ts`):
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (with fallback to `NEXT_PUBLIC_SUPABASE_ANON_KEY`)
- `SUPABASE_SECRET_KEY` (server-only, never exposed to browser; fallback to `SUPABASE_SERVICE_ROLE_KEY`)

## Connecting `kynova-pay-staging`
1. Create the `kynova-pay-staging` project in Supabase Dashboard.
2. Copy the Project URL, Publishable Key (`sb_publishable_...`), and Secret Key (`sb_secret_...`) into `.env.local` (never commit `.env.local`).
3. Set `NEXT_PUBLIC_DEMO_MODE="false"`.
4. Install/run Supabase CLI (`npx supabase@latest login` and `npx supabase@latest link --project-ref <STAGING_PROJECT_REF>`).
5. Push migrations: `npx supabase@latest db push`.
