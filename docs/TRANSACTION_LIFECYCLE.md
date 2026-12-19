# Transaction Lifecycle — Kynova Pay

- **INITIATED**: Request validated and idempotency key registered.
- **PENDING**: Awaiting external payment provider settlement (e.g., funding request).
- **PROCESSING**: In-flight settlement.
- **SUCCESSFUL**: Balanced ledger entries posted and snapshots updated.
- **FAILED / CANCELLED**: Terminal non-settled states; no wallet credit applied.
- **REVERSED / REFUNDED**: Compensating `REVERSAL` transaction posted with opposite `ledger_entries`.
