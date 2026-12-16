# Row Level Security (RLS) — Kynova Pay

- **`profiles`**: Customers can `SELECT` and `UPDATE` only where `auth.uid() = id`; `protect_profile_privileged_fields()` blocks client updates to `role` and `kyc_tier`.
- **`wallets`, `transactions`, `payment_intents`, `funding_requests`**: Customers can `SELECT` only where `auth.uid() = user_id`. Direct client `INSERT`/`UPDATE`/`DELETE` is denied.
- **`ledger_accounts`, `ledger_entries`, `transaction_events`, `reconciliation_records`**: Zero browser policies; accessible only via trusted server-side `service_role` operations.
- **`campus_packages`**: Authenticated read for active packages (`is_active = TRUE`).
- **`campus_subscriptions`, `campus_access_sessions`**: Students can `SELECT` only their own rows (`auth.uid() = user_id`).
