# Transaction Lifecycle — Kynova Pay

Every financial transaction progresses through explicit, auditable states:

1. `INITIATED` — Validated client request received with `Idempotency-Key`.
2. `PENDING` — Hold or external partner request in flight; reflected in `pendingBalanceKobo` where applicable.
3. `SETTLED` — Verified confirmation received; immutable double-entry ledger entries posted.
4. `FAILED` — External partner or validation failure; any temporary hold is released.
5. `REVERSED` — Offset by a new `reverses_transaction_id` ledger transaction (never deleted).
