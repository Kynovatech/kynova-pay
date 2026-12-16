# Architectural Decisions Log — Kynova Pay

This document records key engineering decisions made during Milestone 1.

---

## ADR-001: Greenfield Next.js App Router with Route Groups
- **Decision:** Use Next.js App Router with route groups `(marketing)`, `(auth)`, `(customer)`, `(merchant)`, and `(admin)`.
- **Rationale:** Separates layout shells (public header/footer, auth card layout, customer sidebar, merchant sidebar, admin sidebar) cleanly without polluting URL paths.

## ADR-002: Strict Separation of Demo Data from Service Contracts
- **Decision:** Define typed service interfaces in `src/services/` and isolate all demonstration records in `src/lib/demo-data.ts`, gated by `NEXT_PUBLIC_DEMO_MODE`.
- **Rationale:** Prevents mock financial data from leaking into production API logic and ensures every demo view displays an explicit `DEMO DATA` badge.

## ADR-003: Tailwind CSS v4 + shadcn/ui-Compatible Primitives
- **Decision:** Implement design tokens using CSS custom properties in `src/app/globals.css` paired with `class-variance-authority` and `tailwind-merge` in `src/components/ui/`.
- **Rationale:** Provides full control over Kynova Pay's Deep Purple, Dark Navy, and Premium Gold palette while remaining compatible with shadcn/ui conventions.

## ADR-004: Currency Formatting in Minor Units (Kobo)
- **Decision:** Represent NGN monetary amounts in integer minor units (kobo, `100 kobo = ₦1`) in domain types and format via `formatNairaFromKobo()`.
- **Rationale:** Eliminates IEEE-754 floating-point rounding errors in financial display and aligns with the backend double-entry ledger specification.

## ADR-005: No Simulated Successful Financial Transactions
- **Decision:** Fund Wallet, Send Payment, and Service Purchase flows validate inputs with React Hook Form + Zod and display clear demo-mode notices rather than faking a settled bank/wallet transfer.
- **Rationale:** Upholds financial honesty and avoids misleading users or reviewers before licensed payment partners are integrated.
