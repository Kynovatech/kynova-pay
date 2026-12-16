# Kynova Pay Platform

**Company:** Kynova Technologies Enterprise  
**Tagline:** *Beyond Payments. Powering Possibilities.*  
**Brand Slogan:** *Innovation Beyond Boundaries.*

A greenfield, Nigeria-first financial and digital services ecosystem web application built with Next.js App Router, TypeScript (strict mode), Tailwind CSS, shadcn/ui-compatible primitives, Lucide icons, React Hook Form, Zod, and TanStack Query.

---

## Quick Start

```bash
# 1. Copy environment template
cp .env.example .env.local

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

- `npm run dev` — Start Next.js development server
- `npm run build` — Create production build
- `npm run start` — Serve production build
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run TypeScript strict check (`tsc --noEmit`)
- `npm run test` — Run Vitest unit & component tests
- `npm run format:check` — Check Prettier formatting

## Demo Mode Notice

By default, `NEXT_PUBLIC_DEMO_MODE="true"` in `.env.example`. All balances, transactions, and service records displayed in the UI are clearly labeled **DEMO DATA** and isolated in `src/lib/demo-data.ts`. Live deposits, transfers, and settlements are disabled until the NestJS backend and licensed payment partners are integrated.

## Documentation

Full engineering, architecture, database, ledger, security, and regulatory specifications are located in [`/docs`](./docs).
