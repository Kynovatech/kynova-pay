# Frontend Architecture — Kynova Pay

- **Framework:** Next.js App Router with React 19 and TypeScript (`strict: true`).
- **Route Groups:** `(marketing)`, `(auth)`, `(customer)`, `(merchant)`, `(admin)` for clean layout isolation.
- **UI & Motion:** Tailwind CSS v4 design tokens, shadcn/ui-compatible primitives (`src/components/ui/`), Framer Motion (`src/components/motion/`) respecting `prefers-reduced-motion`, and Recharts (`src/components/charts/`) for financial visualizations.
- **Data & Service Boundary:** UI components consume typed services (`src/services/*`) backed by `src/lib/api-client.ts` or the isolated `src/lib/demo-data.ts` provider.
