# Provider Configuration — Kynova Pay

Server-only environment variables (never prefix with `NEXT_PUBLIC_`):
- `PAYMENTPOINT_KYC_APPROVED` (`false` while pending KYC approval; `true` only after PaymentPoint approves Kynova Technologies Enterprise)
- `PAYMENTPOINT_USE_LOCAL_MOCK` (`false` by default; `true` only for isolated local development)
- `PAYMENTPOINT_ENV` (`sandbox` | `production`)
- `PAYMENTPOINT_BASE_URL` (`https://api.paymentpoint.co`)
- `PAYMENTPOINT_API_KEY`
- `PAYMENTPOINT_BEARER_TOKEN`
- `PAYMENTPOINT_BUSINESS_ID`
- `PAYMENTPOINT_WEBHOOK_SECRET`
- `PAYMENTPOINT_BANK_CODES` (comma-separated bank codes, e.g., `20946`)
