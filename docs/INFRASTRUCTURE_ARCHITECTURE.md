# Infrastructure Architecture — Kynova Pay

- **Containerization:** Docker multi-stage builds for Next.js web and NestJS API services.
- **Environments:** `development`, `staging`, `production` separated with environment-based configuration.
- **CI/CD:** Automated lint (`eslint`), strict typecheck (`tsc --noEmit`), unit/component tests (`vitest`), E2E smoke checks, and production build gates.
- **Observability:** Structured JSON logging with `requestId` correlation, health checks, and queue depth monitoring.
