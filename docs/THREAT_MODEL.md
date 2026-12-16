# Threat Model — Kynova Pay

| Threat Vector | Mitigation |
| :--- | :--- |
| Double-spending / Race conditions | `Idempotency-Key` + PostgreSQL row-level locking (`SELECT ... FOR UPDATE`) |
| Spoofed payment webhooks | HMAC-SHA256/512 signature verification + replay window check |
| Client-side balance tampering | Authoritative balances computed strictly on backend ledger |
| Credential / secret leakage | Zero secrets in frontend or `NEXT_PUBLIC_*` env vars |
| Unauthorized admin/merchant access | Server-side RBAC + tenant scoping + MFA step-up |
