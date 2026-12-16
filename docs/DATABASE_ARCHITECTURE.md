# Database Architecture — Kynova Pay

**Target Engine:** PostgreSQL 16+  
**ORM:** Prisma ORM (in target NestJS backend)

---

## 1. Design Principles

1. **Monetary Precision:** All amounts stored as `BIGINT` in minor currency units (kobo for NGN). Never `FLOAT` or `DOUBLE`.
2. **Immutable Ledger:** `ledger_entries` and `ledger_transactions` are append-only; reversals create offsetting entries.
3. **Referential Integrity:** Foreign keys enforced at the database level; soft deletes (`deleted_at`) used only for non-financial profile entities.
4. **Auditability:** Every sensitive mutation writes an immutable `audit_logs` record with actor, IP, user-agent, and before/after metadata.

## 2. Core Domain Schemas

- **Identity & Access:** `users`, `sessions`, `roles`, `user_roles`, `kyc_profiles`
- **Financial Ledger:** `ledger_accounts`, `ledger_transactions`, `ledger_entries`, `idempotency_keys`
- **Wallets & Payments:** `wallets`, `payment_intents`, `webhook_events`, `reconciliation_runs`
- **Digital Services:** `service_providers`, `service_orders`
- **Kynova Campus:** `institutions`, `campus_plans`, `campus_subscriptions`, `campus_access_tokens`
- **Merchant Platform:** `merchants`, `payment_links`, `invoices`, `settlement_batches`
- **Governance:** `audit_logs`, `notifications`
