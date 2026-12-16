# Authentication & Authorization — Kynova Pay

## 1. Authentication Model
- **Primary:** Short-lived JWT Access Tokens paired with `HttpOnly`, `Secure`, `SameSite=Lax` Refresh Token cookies (rotated on every refresh and revocable via Redis).
- **MFA / Step-Up Verification:** OTP/PIN or WebAuthn step-up required for high-risk actions (transfers, payout destination changes, security settings).
- **Password Hashing:** Argon2id on the backend; passwords are never logged or stored in plaintext.

## 2. Role-Based Access Control (RBAC)
Roles enforced server-side on every endpoint:
- `CUSTOMER`: Access to `/dashboard/*` personal wallet, services, and campus subscriptions.
- `MERCHANT_OWNER` / `MERCHANT_STAFF`: Scoped access to `/business/*` for a specific merchant tenant.
- `ADMIN` / `COMPLIANCE` / `SUPPORT`: Scoped access to `/admin/*` with mandatory audit logging.

> **Security Rule:** Frontend route guards and navigation hiding are UX conveniences only; all authorization is enforced by the backend API.
