# Supabase Architecture — Kynova Pay

## Client Boundaries
- **Browser Client** (`src/lib/supabase/client.ts`): Singleton `createBrowserClient<Database>` using `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Returns `null` when unconfigured so demo mode remains operational.
- **Server SSR Client** (`src/lib/supabase/server.ts`): `createSupabaseServerClient()` using `cookies()` from `next/headers` for Server Components and Route Handlers.
- **Privileged Admin Client** (`createSupabaseAdminClient()` in `src/lib/supabase/server.ts`): Uses `SUPABASE_SERVICE_ROLE_KEY` and throws if ever invoked in a browser context.
- **Session Refresh & Route Protection** (`src/middleware.ts` + `src/lib/supabase/middleware.ts`): Refreshes auth cookies on every request and redirects unauthenticated requests to `/auth/login` when `NEXT_PUBLIC_DEMO_MODE=false`.

## Status
- Architecture, SSR clients, migrations, and typed services are implemented.
- **Externally Dependent**: Live Supabase project URL and anon/service keys in `.env.local` are required to activate live database and auth calls.
