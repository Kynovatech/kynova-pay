# Reconciliation — Kynova Pay

Once live payment partners are integrated:
- A scheduled BullMQ reconciliation job will compare internal `ledger_transactions` against external PSP settlement reports.
- Any variance (missing webhook, amount mismatch, duplicate reference) is flagged in `reconciliation_runs` for operations resolution before settlement release.
