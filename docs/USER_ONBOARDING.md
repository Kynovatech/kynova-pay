# User Onboarding Specification — Kynova Pay

## 1. Purpose
Introduce first-time users to Kynova Pay's unified ecosystem after registration/verification without blocking access.

## 2. Screens (`/onboarding`)
1. **Welcome to Kynova Pay** — Unified financial and digital services ecosystem.
2. **Your Wallet** — Available vs. pending balances and ledger-backed transparency.
3. **Payments** — Secure QR, transfer, and merchant payments.
4. **Kynova Campus** — Institutional Wi-Fi subscriptions, access codes, and student connectivity.
5. **Digital Services** — Airtime, data, electricity, and utility bill payments.

## 3. Controls & Persistence
- Supports **Next**, **Previous**, **Skip**, and **Get Started**.
- In Demo Mode, completion is stored in browser `localStorage`; in production, it persists to the backend user profile (`onboardingCompletedAt`).
