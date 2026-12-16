# Coding Standards — Kynova Pay

- TypeScript `strict: true`; avoid `any`.
- Server Components by default; `"use client"` only for interactive islands (forms, motion, charts, navigation state).
- Validate all form inputs with Zod + React Hook Form.
- Keep business logic and API calls in `src/services/` and `src/lib/`, never inside UI primitives.
- Format with Prettier and pass `npm run lint` + `npm run typecheck` before committing.
