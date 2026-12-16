# Database Schema — Kynova Pay (Supabase PostgreSQL)

## Migrations
- `202612160001_profiles_and_rls.sql`: `profiles` (linked to `auth.users`), `kynova_role`, `kynova_kyc_tier`, `kynova_theme`, `handle_new_user()` trigger, and `protect_profile_privileged_fields()` trigger.
- `202612160002_financial_ledger_and_rls.sql`: `wallets`, `ledger_accounts`, `transactions`, `ledger_entries` (immutable via `prevent_ledger_mutation()` trigger), `payment_intents`, `funding_requests`, `transaction_events`, `reconciliation_records`.
- `202612160003_campus_network_foundation.sql`: `campus_packages`, `campus_subscriptions`, `campus_access_sessions`.

All monetary amounts use `BIGINT` minor units (NGN kobo) with `CHECK (amount_minor > 0)`.
