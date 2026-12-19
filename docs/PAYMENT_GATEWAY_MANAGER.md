# PaymentGatewayManager — Kynova Pay

Located in `src/lib/payments/gateway-manager.ts`. Exposes a single provider-independent API:
- `initializePayment(input, preferredGateway?)`
- `verifyPayment(reference, gatewayCode?)`
- `processWebhook(gatewayCode, rawBody, headers)`
- `getTransactionStatus(reference, gatewayCode?)`
- `requestRefund(input, gatewayCode?)`
- `getSettlementInformation(reference, gatewayCode?)`
