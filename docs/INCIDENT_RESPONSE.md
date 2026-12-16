# Incident Response — Kynova Pay

1. **Detection & Triage:** Automated alerts on failed webhooks, ledger imbalances, or anomalous auth spikes.
2. **Containment:** Ability to freeze compromised accounts (`wallet.status = FROZEN`), revoke Redis sessions, and pause affected external adapters.
3. **Audit & Recovery:** Preserve immutable `audit_logs`, perform root-cause analysis, and execute NDPA breach notification procedures if personal data is affected.
