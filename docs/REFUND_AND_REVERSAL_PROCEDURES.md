# Refund and Reversal Procedures — Kynova Pay

- **Append-Only Rule:** Posted ledger entries are never edited or deleted.
- **Reversals:** Failed or disputed transactions generate an offsetting `LedgerTransaction` referencing the original transaction ID.
- **Approvals:** Manual administrative refunds require dual-control approval (Maker/Checker) and an immutable `audit_logs` entry.
