# Migration Deployment Guide — `kynova-pay-staging`

## Pre-Deployment Checklist
- Verify target project ref belongs to **`kynova-pay-staging`** (never production).
- Check existing migration history: `npx supabase@latest migration list`.
- Apply pending migrations without resetting: `npx supabase@latest db push`.

## Audited Migration Order
1. `202612160001_profiles_and_rls.sql` — `profiles` + triggers + RLS
2. `202612160002_financial_ledger_and_rls.sql` — `wallets`, `ledger_accounts`, `transactions`, `ledger_entries`, `payment_intents`, `funding_requests`, `transaction_events`, `reconciliation_records` + RLS
3. `202612160003_campus_network_foundation.sql` — `campus_packages`, `campus_subscriptions`, `campus_access_sessions` + RLS
4. `202612190001_financial_engine_v2.sql` — `ledger_transactions`, `wallet_balance_snapshots`, `financial_events`, chart of accounts, `provision_customer_wallet`, `execute_internal_transfer`
5. `202612190002_funding_and_reversals_rpc.sql` — `initiate_wallet_funding`, `confirm_wallet_funding`, `reverse_or_refund_transaction`
6. `202612190003_multi_gateway_payments.sql` — `payment_providers`, `provider_accounts`, `payment_attempts`, `provider_transactions`, `provider_webhook_events`, `settlement_records` + RLS
