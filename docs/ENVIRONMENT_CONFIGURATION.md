# Environment Configuration — Kynova Pay

See `.env.example` for all supported public variables:
- `NEXT_PUBLIC_APP_NAME`: Display name (`Kynova Pay`)
- `NEXT_PUBLIC_APP_URL`: Web origin
- `NEXT_PUBLIC_APP_ENV`: `development` | `staging` | `production`
- `NEXT_PUBLIC_API_BASE_URL`: NestJS REST API base URL
- `NEXT_PUBLIC_DEMO_MODE`: `"true"` enables isolated `DEMO_DATA` preview mode
- `NEXT_PUBLIC_ENABLE_CAMPUS_MODULE` / `NEXT_PUBLIC_ENABLE_MERCHANT_MODULE`: Feature flags

> **Security Rule:** Never store API secrets, private keys, or router credentials in `NEXT_PUBLIC_*` variables.
