# Financial Ledger Specification — Kynova Pay

## 1. Double-Entry Accounting Model

Every financial movement in Kynova Pay is recorded as a balanced `LedgerTransaction` containing two or more `LedgerEntries`:

$$\sum \text{Debits} = \sum \text{Credits}$$

- **Asset Accounts:** Platform clearing/settlement accounts (e.g., licensed PSP settlement pool).
- **Liability Accounts:** Customer wallets (`wallet_available`, `wallet_pending`), merchant payable balances.
- **Revenue Accounts:** Platform transaction fees, service commissions.

## 2. Balance Separation
- **Available Balance:** Cleared funds immediately usable for payments and transfers.
- **Pending Balance:** Unsettled incoming funds, held authorizations, or in-flight payouts.

## 3. Immutability & Reversals
- Posted `ledger_entries` MUST NEVER be `UPDATE`d or `DELETE`d.
- Corrections, refunds, or chargebacks MUST be recorded as a new `LedgerTransaction` with `reverses_transaction_id` referencing the original transaction.

## 4. Idempotency & Concurrency
- All mutating financial endpoints require an `Idempotency-Key` header (UUIDv4).
- PostgreSQL serializable/row-level locking (`SELECT ... FOR UPDATE` ordered by `account_id`) prevents double-spending and deadlocks.
- The web frontend NEVER calculates or mutates authoritative balances.
