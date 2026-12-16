# Payment Integration Architecture — Kynova Pay

## 1. Provider-Agnostic Gateway Abstraction
Kynova Pay will integrate with licensed Nigerian payment service providers (PSPs) via a backend `PaymentGatewayAdapter` interface:
- `createPaymentIntent()`
- `verifyTransaction(reference)`
- `verifyWebhookSignature(payload, signature)`
- `initiatePayout()` (only via authorized partner)

## 2. Current Milestone Status
- **No live payment provider or bank partnership is connected in Milestone 1.**
- Wallet funding and payment forms in the web UI operate in **DEMO MODE** (`NEXT_PUBLIC_DEMO_MODE=true`), validating user input and explaining that live settlement requires an authorized payment partner.

## 3. Reconciliation
Once live, a BullMQ scheduled worker will run periodic reconciliation comparing internal `ledger_transactions` against provider settlement reports and flagging discrepancies for operations review.
