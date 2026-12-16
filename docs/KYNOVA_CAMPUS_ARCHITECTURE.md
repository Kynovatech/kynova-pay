# Kynova Campus Architecture

## 1. Overview
Kynova Campus connects universities, polytechnics, and colleges with digital student services—starting with institutional Wi-Fi subscriptions, campus access passes, and student fee/service workflows.

## 2. Architecture Boundaries
- **Frontend (`/dashboard/campus`, `/dashboard/campus/subscriptions`):** Displays institution catalog, bandwidth/duration plans, active subscription status, and demo/live mode indicators.
- **Backend Provisioning:** Asynchronous BullMQ workers communicate with institutional RADIUS / MikroTik / captive-portal gateways **only from secure backend services**.
- **Security Rule:** Router credentials, RADIUS shared secrets, and NAS keys are NEVER exposed to or stored in the web frontend.
