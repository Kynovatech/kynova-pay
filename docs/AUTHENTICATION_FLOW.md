# Authentication Flow Specification — Kynova Pay

## 1. Routes
- `/auth/register` — Account creation (First name, Last name, Email, Phone, Password, Confirm Password, Terms/Privacy). No BVN/NIN collected during basic registration.
- `/auth/login` — Email or phone number + password login with Remember Device option and generic non-enumerating errors.
- `/auth/verify` — 6-digit OTP verification with auto-focus, paste support, backspace navigation, and resend countdown.
- `/auth/forgot-password` — Non-enumerating recovery initiation by email or phone.
- `/auth/reset-password` — Recovery verification + new password creation.
- `/auth/success` — Animated confirmation screen linking to `/onboarding` or `/dashboard`.

## 2. Backend Integration Boundary
All authentication actions call `src/services/auth.service.ts`. When `NEXT_PUBLIC_DEMO_MODE=true`, validation and UI transitions run locally without claiming real SMS/email OTP delivery or live session issuance.
