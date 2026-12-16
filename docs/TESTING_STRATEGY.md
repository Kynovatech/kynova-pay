# Testing Strategy — Kynova Pay

## 1. Testing Pyramid
1. **Static Analysis:** TypeScript `tsc --noEmit` (strict mode) + ESLint (`eslint-config-next`).
2. **Unit & Component Tests (Vitest + React Testing Library):**
   - Currency formatting (`formatNairaFromKobo`)
   - Zod validation schemas (`auth`, `wallet`, `payments`)
   - Core UI primitives (`Button`, `Badge`, `DemoBanner`, `WalletBalanceCard`)
3. **End-to-End Tests (Playwright — Foundation Ready):**
   - Critical user journeys: Landing -> Login -> Dashboard -> Wallet / Services / Campus navigation.
4. **Future Backend Tests:**
   - Ledger invariant tests (`SUM(debits) === SUM(credits)`), concurrency/idempotency tests, and RBAC authorization tests.
