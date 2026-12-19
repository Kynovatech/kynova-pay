# Multi-Gateway Architecture — Kynova Pay (Stage 06B)

## Overview
Kynova Pay decouples its double-entry financial ledger from external payment processors through `PaymentGatewayManager` (`src/lib/payments/gateway-manager.ts`) and the `PaymentGatewayAdapter` contract (`src/lib/payments/types.ts`).

## Structure
- `PaymentGatewayManager` → routes requests to enabled `PaymentGatewayAdapter` implementations.
- `PaymentPointAdapter` (`PAYMENTPOINT`) → **only enabled provider** (`priority: 1`, `isDefault: true`).
- `FUTURE_GATEWAY_02..04` → disabled placeholders in `GATEWAY_REGISTRY`.

Adding a new gateway requires implementing `PaymentGatewayAdapter`, registering it in `GATEWAY_REGISTRY` + `PaymentGatewayManager`, configuring server-only env secrets, adding a webhook route, and writing unit tests — zero changes to wallet or ledger code.
