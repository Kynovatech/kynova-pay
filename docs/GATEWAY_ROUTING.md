# Gateway Routing — Kynova Pay

Configured in `src/lib/payments/gateway-config.ts` (`GATEWAY_REGISTRY` and `GATEWAY_ROUTING_POLICY`) and mirrored in `public.payment_providers` (`202612190003_multi_gateway_payments.sql`).

- **Active Default**: `PAYMENTPOINT` (`enabled: true`, `priority: 1`).
- **Supported Methods on PaymentPoint**: `VIRTUAL_ACCOUNT`, `BANK_TRANSFER`.
- **Pending Safety Rule**: `autoFallbackOnPending: false` — Kynova Pay never opens a second payment attempt on another gateway while an initial attempt is `PENDING`, preventing duplicate customer debits.
