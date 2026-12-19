# Payment Provider Integration — Kynova Pay

- Defined in `src/lib/payments/provider.adapter.ts` (`PaymentGatewayAdapter`).
- Currently defaults to `unconfiguredPaymentAdapter` (`PROVIDER_NOT_CONFIGURED`) until an approved Nigerian payment provider is selected and credentials are configured.
- No payment provider (Paystack, etc.) is hardcoded, and no live deposits are simulated as settled.
