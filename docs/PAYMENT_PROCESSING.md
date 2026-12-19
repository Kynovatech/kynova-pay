# Payment Processing & Transaction Lifecycle — Kynova Pay

## Validated Lifecycle States
`INITIATED` → `PENDING` → `PROCESSING` → `SUCCESSFUL` | `FAILED` | `CANCELLED`
`SUCCESSFUL` → `REVERSED` | `REFUNDED`

State transitions are validated server-side (`assertValidTransition` in TypeScript and status guards in PostgreSQL RPCs) and recorded in `financial_events`.
