# Gateway Security & Compliance — Kynova Pay

- **Collection vs. Stored-Value Wallet**: A payment gateway merchant account (such as PaymentPoint) facilitates payment collection and virtual account transfers; it does **not** automatically authorize Kynova Technologies to operate a regulated stored-value wallet. Licensed financial institution / CBN-regulated partner arrangements must be confirmed before holding live customer funds.
- **No Browser Trust**: Browser redirects never credit wallets; only verified server-side webhook/verification events enter `confirm_wallet_funding`.
- **RLS**: `provider_transactions`, `provider_webhook_events`, and `settlement_records` have zero browser policies.
