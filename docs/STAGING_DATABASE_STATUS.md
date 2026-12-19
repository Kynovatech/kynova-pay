# Staging Database Status — `kynova-pay` (`evtuehcutdjonkfkhyud`)

## Current Connection Status
- **Connected**: **Yes** (`https://evtuehcutdjonkfkhyud.supabase.co`)
- **Auth Connectivity**: Verified (`GET /auth/v1/settings` returned HTTP `200`).
- **Migrations Applied**: **All 6 migrations applied cleanly via `supabase db push --remote`**.

## Applied Migrations
1. `202612160001_profiles_and_rls.sql` — Applied
2. `202612160002_financial_ledger_and_rls.sql` — Applied
3. `202612160003_campus_network_foundation.sql` — Applied
4. `202612190001_financial_engine_v2.sql` — Applied
5. `202612190002_funding_and_reversals_rpc.sql` — Applied
6. `202612190003_multi_gateway_payments.sql` — Applied

## Live PostgREST & RLS Verification
- `profiles`, `wallets`, `transactions`, `ledger_entries`, `ledger_transactions`: HTTP `200`, `0` rows returned for unauthenticated publishable key (RLS enforced).
- `payment_providers`: HTTP `200`, `1` enabled row (`PAYMENTPOINT`).
