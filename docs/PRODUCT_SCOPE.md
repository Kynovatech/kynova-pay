# Product Scope — Kynova Pay

## 1. In Scope (Milestone 1 — Web Application Foundation)
- Greenfield Next.js App Router web application (`kynova-pay-platform`)
- Design system (Deep Premium Purple, Dark Navy, White/Soft Grey, Restrained Gold) + Framer Motion animations
- Public marketing website (`/`, `/about`, `/products/*`, `/contact`, `/privacy`, `/terms`)
- Authentication UI (`/auth/login`, `/auth/register`, `/auth/forgot-password`, `/auth/verify`)
- Customer Portal (`/dashboard`, `/dashboard/wallet`, `/dashboard/wallet/fund`, `/dashboard/transactions`, `/dashboard/payments`, `/dashboard/services`, `/dashboard/campus/*`, `/dashboard/notifications`, `/dashboard/profile`, `/dashboard/security`)
- Merchant Portal foundation (`/business/*`) and Admin Console foundation (`/admin/*`)
- Clearly isolated **DEMO DATA** provider (`NEXT_PUBLIC_DEMO_MODE=true`)

## 2. Out of Scope for Milestone 1 (Planned Future Phases)
- Live NestJS backend, PostgreSQL/Prisma, Redis, and BullMQ deployment
- Live CBN-licensed payment processor or bank transfer settlement
- Live telecom/utility aggregator vending
- Live institutional RADIUS / MikroTik router provisioning
