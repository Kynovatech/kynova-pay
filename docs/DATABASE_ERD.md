# Database Entity-Relationship Diagram (ERD) — Kynova Pay

```mermaid
erDiagram
    USERS ||--o{ WALLETS : owns
    USERS ||--o{ SESSIONS : has
    USERS ||--o{ CAMPUS_SUBSCRIPTIONS : subscribes
    USERS ||--o{ MERCHANTS : manages
    WALLETS ||--|| LEDGER_ACCOUNTS : backed_by
    LEDGER_TRANSACTIONS ||--|{ LEDGER_ENTRIES : contains
    LEDGER_ACCOUNTS ||--o{ LEDGER_ENTRIES : records
    MERCHANTS ||--o{ PAYMENT_LINKS : creates
    MERCHANTS ||--o{ INVOICES : issues
    INSTITUTIONS ||--o{ CAMPUS_PLANS : offers
    CAMPUS_PLANS ||--o{ CAMPUS_SUBSCRIPTIONS : instantiated_as
    USERS ||--o{ AUDIT_LOGS : triggers
```

## Key Relationships
- Every `Wallet` maps 1:1 to a `LedgerAccount` (liability account from platform perspective) and optional `pending_ledger_account`.
- Every `LedgerTransaction` has `SUM(debit) == SUM(credit)` across its `LedgerEntries`.
- `PaymentLinks` and `Invoices` belong to a `Merchant` and settle via `LedgerTransactions` upon verified provider webhook confirmation.
