# Payment Processing — Kynova Pay

- **Idempotency:** All payment and funding requests require a client-generated `Idempotency-Key` (UUIDv4) enforced via Redis + PostgreSQL unique constraints.
- **Webhook Verification:** Inbound PSP callbacks must pass cryptographic HMAC signature verification and timestamp checks before updating transaction state.
- **Milestone 1 Status:** No live PSP is connected; payment forms validate input via Zod and display explicit Demo Mode notices.
