# Refunds & Reversals — Kynova Pay

- Implemented via `reverse_or_refund_transaction` RPC and `POST /api/v1/admin/reversals` (strictly gated by server-side `ADMIN` role check in `profiles`).
- Posts exact opposite `DEBIT`/`CREDIT` `ledger_entries` referencing `parent_transaction_id`, leaving original entries untouched.
- Prevents duplicate reversals by checking `lifecycle_status IN ('REVERSED', 'REFUNDED')` and enforcing `idempotency_key`.
