# Security Architecture — Kynova Pay

## 1. Threat Model & Controls
- **Input Validation:** Strict Zod schemas on frontend forms and NestJS DTO validation (`class-validator` / `zod`) on backend endpoints.
- **Transport Security:** TLS 1.2+ enforced in production, HSTS, strict CSP, and secure headers.
- **Secret Management:** Zero secrets in frontend code or `NEXT_PUBLIC_*` variables. Payment provider keys, webhook secrets, and signing keys live strictly server-side.
- **Webhook Integrity:** All inbound payment/service provider webhooks must verify cryptographic signatures (HMAC-SHA256/512) and replay timestamps before ledger mutation.
- **Rate Limiting & Abuse Prevention:** Redis-backed sliding window rate limits on auth, OTP, and payment endpoints.

## 2. Nigeria Data Protection Act (NDPA) Alignment
- Data minimization for KYC/PII fields.
- Explicit user consent capture and privacy/terms transparency (`/privacy`, `/terms`).
- *Requires qualified legal review prior to production launch.*
