# Double-Entry Ledger — Kynova Pay

## Chart of Accounts (`ledger_accounts`)
- `CUST-WALLET-<ref>` (`LIABILITY`) — Customer wallet liability account
- `SYS-SETTLEMENT-NGN` (`ASSET`) — Platform settlement account
- `SYS-FUNDING-CLEARING-NGN` (`ASSET`) — Funding clearing account
- `SYS-PAYMENT-CLEARING-NGN` (`LIABILITY`) — Payment clearing account
- `SYS-FEE-REVENUE-NGN` (`REVENUE`) — Platform fee revenue account
- `SYS-REFUND-REVERSAL-NGN` (`EXPENSE`) — Refund & reversal account

## Invariants
- Every `ledger_transactions` posting must satisfy `SUM(DEBIT) === SUM(CREDIT)`.
- `ledger_entries` and `financial_events` are immutable (enforced by database `BEFORE UPDATE OR DELETE` triggers).
- Historical entries are never edited; corrections use compensating `REVERSAL` transactions.
