# Reconciliation — Kynova Pay

- `reconciliation_records` tracks daily `expected_total_minor`, `settled_total_minor`, and `discrepancy_minor` per currency.
- Global ledger integrity is verified by asserting `SUM(DEBIT) === SUM(CREDIT)` across `ledger_entries` and comparing `wallet_balance_snapshots` against `ledger_entries`.
