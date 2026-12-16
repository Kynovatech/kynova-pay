# Digital Services Architecture — Kynova Pay

Kynova Services aggregates airtime, mobile data, prepaid/postpaid electricity, and cable TV renewals.
- **Catalog:** Driven by backend `service_providers` configuration (previewed in `DEMO_DIGITAL_SERVICES`).
- **Execution:** Asynchronous BullMQ fulfillment with idempotent debit-first / auto-reversal semantics if the external biller fails.
