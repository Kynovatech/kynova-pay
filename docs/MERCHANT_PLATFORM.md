# Merchant Platform (Kynova Business) — Architecture

## 1. Purpose
Kynova Business empowers Nigerian merchants, SMEs, and institutions to collect payments, issue payment links and invoices, track settlements, and manage team permissions.

## 2. Route Structure
- `/business` & `/business/overview` — Merchant KPIs, settlement summary, and quick actions
- `/business/transactions` — Collection history and reconciliation status
- `/business/payment-links` — Create and manage shareable checkout links
- `/business/invoices` — Draft, issue, and track customer invoices
- `/business/reports` — Settlement and revenue exports
- `/business/settings` — Business profile, KYC tier, and payout configuration

## 3. Multi-Tenancy
All merchant queries are scoped server-side by `merchant_id` and verified against the authenticated user's `MERCHANT_OWNER` or `MERCHANT_STAFF` membership.
