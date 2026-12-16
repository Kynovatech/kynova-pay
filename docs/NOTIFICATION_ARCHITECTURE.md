# Notification Architecture — Kynova Pay

- **Channels:** In-app notification center (`/dashboard/notifications`), transactional email, SMS/OTP, and future push notifications.
- **Delivery:** Dispatched asynchronously via BullMQ workers triggered by ledger/security domain events.
- **Security Alerts:** Sign-in, password reset, and high-value transfer alerts are non-optional.
