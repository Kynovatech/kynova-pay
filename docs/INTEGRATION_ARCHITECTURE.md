# Integration Architecture — Kynova Pay

All external integrations live strictly behind backend adapter interfaces:
- **Payment Service Providers (PSPs):** `PaymentGatewayAdapter` with signature verification and idempotent webhook handling.
- **Digital Services Aggregators:** `BillersAdapter` for airtime, data, and electricity vending.
- **Campus Network Gateways:** `CampusProvisioningAdapter` for RADIUS / MikroTik / captive portal access (router credentials never leave the backend).
- **KYC/Identity Verification:** Authorized BVN/NIN verification adapters.
