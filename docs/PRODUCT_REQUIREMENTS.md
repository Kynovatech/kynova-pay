# Product Requirements Document (PRD) — Kynova Pay

## 1. Scope of Milestone 1 (Web Application Foundation)

Milestone 1 establishes the greenfield Next.js web application, design system, engineering documentation, typed service boundaries, and initial UI for:
- Public marketing website (`/`, `/about`, `/products/*`, `/contact`, `/privacy`, `/terms`)
- Authentication flows (`/auth/login`, `/auth/register`, `/auth/forgot-password`, `/auth/verify`)
- Customer application (`/dashboard/*`)
- Merchant application foundation (`/business/*`)
- Administration foundation (`/admin/*`)

## 2. Functional Requirements

### 2.1 Public Website
- Communicate the 6-pillar Kynova Pay ecosystem clearly.
- Provide clear navigation to products, security/trust overview, and authentication entry points.
- Avoid fabricated user counts, transaction volumes, or unverified regulatory claims.

### 2.2 Customer Dashboard (`/dashboard`)
- Display welcome header with current user context and clear **DEMO DATA** indicator when running in demo mode.
- Wallet balance card showing **Available Balance** and **Pending Balance** separately.
- Quick actions for **Fund Wallet** and **Send / Pay** (explicitly guarded in demo mode; no fake live transfers).
- Recent transactions table/list with status badges, timestamps, and references.
- Quick access to **Digital Services** (airtime, data, utilities) and **Campus Network** (Wi-Fi subscriptions & institutional passes).
- Notifications drawer/page, Profile, and Security settings.

### 2.3 Merchant & Admin Foundations
- Route-complete foundations for `/business/*` and `/admin/*` with role-aware navigation placeholders and explicit notes that backend RBAC enforcement is required before production use.

## 3. Non-Functional Requirements
- **Type Safety:** TypeScript `strict: true`, zero unapproved `any`.
- **Responsiveness:** Mobile-first (`375px`+) through desktop (`1280px`+).
- **Accessibility:** Semantic landmarks, keyboard navigation, visible focus rings, ARIA labels.
- **Performance:** Server Components by default; Client Components only where interactivity is needed.

## 4. Nigeria-First Regulatory & Data Protection Considerations
> *Note: The following require qualified Nigerian legal and compliance confirmation prior to production launch:*
- **CBN (Central Bank of Nigeria) Licensing:** Wallet issuance, payment aggregation, and switching require appropriate CBN licensing or licensed partner arrangements (PSP / MMO / PSSP).
- **NDPA (Nigeria Data Protection Act, 2023):** Lawful basis for processing, explicit consent for marketing/KYC data, data minimization, breach notification procedures, and NDPC compliance.
- **KYC / AML / CFT:** Tiered KYC limits, BVN/NIN verification via authorized providers, and NFIU suspicious transaction reporting workflows.
