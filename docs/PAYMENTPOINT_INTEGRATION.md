# PaymentPoint Integration (`paymentpoint.co`) — Kynova Pay

## Merchant KYC Status
- **Account**: Registered under **Kynova Technologies Enterprise**
- **KYC Status**: `PENDING_APPROVAL` (`PAYMENTPOINT_KYC_APPROVED="false"`)
- While `PAYMENTPOINT_KYC_APPROVED !== "true"`, `PaymentPointAdapter` blocks live API calls with `KYC_APPROVAL_PENDING` and never bypasses merchant KYC.

## Confirmed from Public PaymentPoint Docs
- **Base URL**: `https://api.paymentpoint.co`
- **Auth Headers**: `Authorization: Bearer <PAYMENTPOINT_BEARER_TOKEN>`, `api-key: <PAYMENTPOINT_API_KEY>`, plus `businessId` (`PAYMENTPOINT_BUSINESS_ID`).
- **Virtual Account Issuance**: `POST /api/v1/createVirtualAccount` with `{ email, name, phoneNumber, bankCode, businessId }`.
- **Webhooks**: `POST` JSON notifications on virtual account credit (`POST /api/v1/webhooks/paymentpoint`).

## Local Development Mock Separation
- `PaymentPointMockAdapter` (`src/lib/payments/adapters/paymentpoint-mock.adapter.ts`) is strictly for local non-production development (`NODE_ENV !== "production"` and `PAYMENTPOINT_USE_LOCAL_MOCK="true"`) and is completely separate from actual customer funds.

## Activation Checklist (Once PaymentPoint Approves KYC)
1. Set `PAYMENTPOINT_KYC_APPROVED="true"` and `PAYMENTPOINT_USE_LOCAL_MOCK="false"`.
2. Add `PAYMENTPOINT_API_KEY`, `PAYMENTPOINT_BEARER_TOKEN`, `PAYMENTPOINT_BUSINESS_ID`, and `PAYMENTPOINT_WEBHOOK_SECRET` in server environment secrets.
3. Configure the webhook URL (`/api/v1/webhooks/paymentpoint`) in the PaymentPoint Merchant Dashboard.
4. Confirm exact verify/refund/settlement endpoints from the authenticated PaymentPoint portal and run sandbox integration tests.
