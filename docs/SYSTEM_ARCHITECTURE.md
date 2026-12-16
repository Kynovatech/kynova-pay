# System Architecture — Kynova Pay

## 1. High-Level Architecture

Kynova Pay follows a decoupled client-server architecture:

1. **Web Client (Next.js App Router, React 19, TypeScript):**
   - Renders public marketing pages (SSR/SSG) and authenticated workspaces (Customer, Merchant, Admin).
   - Communicates exclusively through typed service interfaces (`src/services/*`) backed by a central API client (`src/lib/api-client.ts`).
   - Uses a clearly isolated Demo Data Provider (`src/lib/demo-data.ts`) when `NEXT_PUBLIC_DEMO_MODE=true`.

2. **Target Backend (NestJS + TypeScript):**
   - Modular monolith with domain modules: `AuthModule`, `UsersModule`, `LedgerModule`, `WalletModule`, `PaymentsModule`, `ServicesModule`, `CampusModule`, `MerchantsModule`, `AdminModule`, `AuditModule`.
   - Exposes versioned REST APIs (`/api/v1/*`) documented via OpenAPI/Swagger.

3. **Data & Async Infrastructure:**
   - **PostgreSQL + Prisma ORM:** Authoritative relational store for users, accounts, double-entry ledger, transactions, merchants, and campus subscriptions.
   - **Redis:** Session/token revocation cache, rate limiting, and distributed idempotency locks.
   - **BullMQ:** Asynchronous job queues for webhook delivery, payment reconciliation, email/SMS notifications, and campus provisioning.

## 2. Frontend Module Boundaries

```
src/
├── app/            # Next.js App Router route groups ((marketing), (auth), (customer), (merchant), (admin))
├── components/     # Reusable UI primitives (ui/), layout shells, and domain widgets
├── features/       # Feature-specific hooks, forms, and orchestration
├── services/       # Typed service interfaces & API/demo adapters
├── schemas/        # Zod validation schemas shared across forms & API responses
├── types/          # Domain TypeScript contracts
├── config/         # Navigation, environment, and feature flags
├── lib/            # API client, formatting utilities, demo data provider
└── styles/         # Global CSS and design tokens
```

## 3. Core Architectural Invariants
- Frontend never computes or persists authoritative wallet balances.
- Frontend never embeds API secrets, payment provider secret keys, or router credentials.
- All state-changing financial requests require idempotency keys (enforced server-side).
