# Financial Engine Architecture — Kynova Pay (Stage 05)

## Core Principles
- **Zero Client-Side Balance Authority**: The browser never mutates `wallets`, `wallet_balance_snapshots`, or `ledger_entries`.
- **Integer Minor Units**: All NGN monetary values are stored and calculated in integer kobo (`BIGINT`).
- **Atomic PostgreSQL RPCs**: `provision_customer_wallet`, `execute_internal_transfer`, `initiate_wallet_funding`, `confirm_wallet_funding`, and `reverse_or_refund_transaction` run inside ACID transactions with `SECURITY DEFINER` and `SET search_path = public`.
- **Trusted API Layer**: Next.js Route Handlers under `/api/v1/*` validate payloads with Zod, verify Supabase Auth sessions, enforce rate limits, and invoke `service_role` RPCs on the server only.
