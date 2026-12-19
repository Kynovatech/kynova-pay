# Multi-Gateway Testing — Kynova Pay

Automated Vitest suite in `src/__tests__/multi-gateway.test.ts` verifies:
- Default routing to `PAYMENTPOINT`, pending wallet state (`0` available), and disabled future gateway rejection
- Unsupported method rejection without auto-fallback
- HMAC-SHA256 webhook verification, ledger settlement, and duplicate webhook idempotency
- Invalid signature (`401`), failed payment, amount mismatch, currency mismatch, unknown reference, and delayed webhook handling
- Global double-entry balance (`DR === CR`) after settlement
