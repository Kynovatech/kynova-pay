# Data Protection — Kynova Pay

Kynova Pay is designed with **Nigeria Data Protection Act (NDPA, 2023)** alignment in mind:
- **Data Minimization:** Collect only PII required for KYC tiering and service delivery.
- **Consent & Transparency:** Explicit consent capture on registration (`/auth/register`) and clear `/privacy` disclosures.
- **Encryption:** TLS 1.2+ in transit; AES-256 / KMS-managed encryption at rest for sensitive database fields.
- *Requires qualified Nigerian legal and NDPC compliance review prior to production launch.*
