# Financial Security — Kynova Pay

- **RLS**: Customers can only `SELECT` their own `wallets`, `wallet_balance_snapshots`, `transactions`, `ledger_transactions`, `funding_requests`, and `payment_intents`.
- **Privilege Separation**: `SECURITY DEFINER` RPCs use `SET search_path = public`, `REVOKE ALL FROM PUBLIC`, and `GRANT EXECUTE ... TO service_role`.
- **Rate Limiting**: `checkRateLimit` guards `/api/v1/wallet/fund` and `/api/v1/transfers`.
- **Webhook Verification**: `/api/v1/webhooks/payment-provider` rejects requests when no provider is configured or when signature verification fails.
