# PaymentPoint Webhooks — Kynova Pay

- **Endpoint**: `POST /api/v1/webhooks/paymentpoint` (`src/app/api/v1/webhooks/paymentpoint/route.ts`).
- **Signature Verification**: Timing-safe HMAC-SHA256 verification against `PAYMENTPOINT_WEBHOOK_SECRET` (`x-paymentpoint-signature` / `x-webhook-signature` / `signature`).
- **Validation**: Enforces `currency === "NGN"`, valid `transaction_id`, and positive amount.
- **Idempotency**: `provider_webhook_events` enforces `UNIQUE (provider_code, provider_event_id)` and `confirm_wallet_funding` returns idempotently if already `CONFIRMED`.
