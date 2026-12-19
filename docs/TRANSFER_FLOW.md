# Internal Transfer Flow — Kynova Pay

1. Customer submits recipient wallet reference (`KP-...`), amount, and narration on `/dashboard/payments` (`POST /api/v1/transfers`).
2. Server validates payload with Zod, checks rate limit, and invokes `execute_internal_transfer`.
3. PostgreSQL locks sender and recipient `wallet_balance_snapshots` in deterministic UUID order (`FOR UPDATE`) to prevent deadlocks and concurrent double-spending.
4. Verifies `ACTIVE` status on both wallets and `available_minor >= amount_minor + fee_minor`.
5. Posts balanced `DEBIT`/`CREDIT` `ledger_entries`, updates snapshots, mirrors into `transactions`, and logs `financial_events`.
