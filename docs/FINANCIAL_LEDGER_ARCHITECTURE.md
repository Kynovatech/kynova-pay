# Financial Ledger Architecture — Kynova Pay

## Double-Entry Principles
- Wallets do **not** store an editable balance column; balances are derived from immutable `ledger_entries` linked to `transactions` and `ledger_accounts`.
- Every transaction requires a unique `reference` and `idempotency_key`.
- `trg_ledger_entries_immutable` rejects any `UPDATE` or `DELETE` on `ledger_entries`; corrections must be posted as explicit `REVERSAL` transactions.
- **Pending Integration**: Live wallet funding and payouts remain disabled until an authorized Nigerian payment partner webhook and Edge Function / RPC settlement pipeline are connected and tested.
