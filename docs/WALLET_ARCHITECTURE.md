# Wallet Architecture — Kynova Pay

- **Ledger-Backed:** Every user wallet maps 1:1 to a PostgreSQL `ledger_accounts` liability account.
- **Balance Separation:** `availableBalanceKobo` (cleared funds) and `pendingBalanceKobo` (in-flight holds/unsettled credits) are tracked and displayed separately.
- **Zero Client Computation:** The web frontend never calculates or mutates authoritative balances; it renders server-provided state (or clearly badged `DEMO DATA` in preview mode).
