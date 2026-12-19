# Wallet System — Kynova Pay

## Wallet Provisioning & Statuses
- `provision_customer_wallet(p_user_id, p_currency)` provisions `wallets`, `ledger_accounts`, and `wallet_balance_snapshots` (`0` available, `0` pending) idempotently.
- Supported statuses: `ACTIVE`, `SUSPENDED`, `RESTRICTED`, `CLOSED`.
- Non-`ACTIVE` wallets are rejected by `execute_internal_transfer` and `initiate_wallet_funding`.
- `wallet_balance_snapshots` is updated atomically inside ledger-posting transactions and protected by owner-only `SELECT` RLS.
