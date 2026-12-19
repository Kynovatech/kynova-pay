# Financial Testing — Kynova Pay

Automated Vitest suite in `src/__tests__/financial-engine.test.ts` verifies all 15 Stage 05 requirements:
- Wallet provisioning & owner-only balance retrieval
- Funding initiation (`PENDING` only) & idempotent settlement
- Duplicate webhook event protection
- Atomic internal transfers with fee revenue & `DR === CR` balance check
- Insufficient balance & suspended wallet rejection
- Concurrent `Promise.allSettled` transfer double-spend prevention
- Duplicate idempotency key deduplication
- Compensating refunds & reversals without mutating historical entries
- Unauthorized non-ADMIN reversal/suspension rejection
