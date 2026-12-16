# Development Roadmap — Kynova Pay

## Milestone 1: Engineering Foundation & Web Application (Current)
- Greenfield Next.js App Router + TypeScript + Tailwind CSS + shadcn/ui foundation
- Complete `/docs` engineering specifications
- Design system tokens & reusable UI primitives
- Public marketing website & ecosystem showcase
- Authentication UI flows (login, register, forgot password, verify)
- Customer Dashboard (`/dashboard/*`), Merchant (`/business/*`), and Admin (`/admin/*`) foundations with explicit Demo Mode isolation

## Milestone 2: NestJS Backend & Database Foundation
- NestJS modular monolith, PostgreSQL + Prisma schema, Redis, BullMQ
- Double-entry ledger engine & idempotency middleware
- Argon2id auth, JWT + HttpOnly refresh cookies, RBAC, and audit logging

## Milestone 3: Licensed Payment & Service Integrations
- Authorized Nigerian PSP integration & webhook verification
- Live airtime/data/utilities aggregator integration
- Automated reconciliation workers

## Milestone 4: Kynova Campus & Merchant Expansion
- Institutional RADIUS/Wi-Fi provisioning integration
- Merchant payment links, invoicing, and settlement payouts
- Kynova Intelligence analytics & risk monitoring
