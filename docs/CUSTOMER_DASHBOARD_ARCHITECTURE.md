# Customer Dashboard Architecture — Kynova Pay (Stage 03)

## Overview
The Customer Dashboard (`/dashboard`) is the primary authenticated workspace for Kynova Pay users. It unifies wallet balances, 3D-inspired virtual card previews, quick financial actions, cashflow analytics, digital services, Campus Network access, and ledger activity into a responsive, theme-aware Next.js App Router experience.

## Route Structure
- `/dashboard` — Main customer overview
- `/dashboard/wallet` & `/dashboard/wallet/fund` & `/dashboard/fund-wallet` — Wallet & funding intent flows
- `/dashboard/transactions` — Ledger transaction history
- `/dashboard/payments` — Merchant & peer payment flow
- `/dashboard/services`, `/dashboard/services/airtime`, `/dashboard/services/data`, `/dashboard/services/bills` — Digital services
- `/dashboard/campus` & `/dashboard/campus/subscriptions` — Campus Network Wi-Fi management
- `/dashboard/notifications`, `/dashboard/profile`, `/dashboard/security`, `/dashboard/settings`, `/dashboard/support` — Account & support

## Architectural Boundaries
- **UI & Presentation**: `src/components/dashboard/*`, `src/components/charts/*`, `src/components/brand/*`
- **Navigation & Shell**: `src/components/layout/app-shell.tsx`, `src/config/navigation.ts`
- **Data & Services**: `src/services/*` backed by clearly labeled demonstration data in `src/lib/demo-data.ts`
- **Theme & Motion**: `src/components/providers/theme-provider.tsx`, `src/config/motion.ts`
