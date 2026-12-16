# Deployment Guide — Kynova Pay

## 1. Local Development
```bash
cp .env.example .env.local
npm install
npm run dev
```

## 2. Production Build Verification
```bash
npm run lint
npx tsc --noEmit
npm run build
npm test
```

## 3. Containerization Target (Docker)
- Multi-stage `Dockerfile` (deps -> builder -> runner using Next.js `output: "standalone"`).
- Environment variables injected at runtime via orchestrator secrets manager (never baked into client bundles).
- Reverse proxy / CDN configured with strict CSP, HSTS, and TLS 1.2+.
