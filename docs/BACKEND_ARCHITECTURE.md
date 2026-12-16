# Backend Architecture (Target) — Kynova Pay

**Target Stack:** Node.js, NestJS, TypeScript, PostgreSQL, Prisma ORM, Redis, BullMQ, OpenAPI.

- **Modular Monolith:** Domain isolation across `Auth`, `Users`, `Ledger`, `Wallet`, `Payments`, `Services`, `Campus`, `Merchants`, `Admin`, and `Audit` modules.
- **Asynchronous Processing:** BullMQ queues for webhook ingestion, payment reconciliation, notifications, and campus provisioning.
- **API Contracts:** Versioned REST (`/api/v1/*`) with DTO validation and Swagger/OpenAPI generation.
