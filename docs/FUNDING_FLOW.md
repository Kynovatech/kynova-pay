# Wallet Funding Flow — Kynova Pay

1. Customer submits amount and channel (`BANK_TRANSFER`, `CARD`, `USSD`) on `/dashboard/wallet/fund` (`POST /api/v1/wallet/fund`).
2. `initiate_wallet_funding` creates a `PENDING` `funding_requests` row, a `PENDING` `ledger_transactions` row, and increments `pending_minor`.
3. `getPaymentGatewayAdapter().initializeFunding(...)` prepares the provider checkout (currently `UNCONFIGURED` until an approved Nigerian provider is selected).
4. **No wallet credit occurs on browser redirect.**
5. Only a signature-verified server webhook (`POST /api/v1/webhooks/payment-provider`) calling `confirm_wallet_funding` posts `DR SYS-FUNDING-CLEARING-NGN` / `CR CUST-WALLET-...` and moves `pending_minor` to `available_minor`.
