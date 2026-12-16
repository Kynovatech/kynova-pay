# Authentication Integration — Kynova Pay

## Implementation (`src/services/auth.service.ts`)
- Connects `login`, `register`, `logout`, `verifyOtp`, `requestPasswordReset`, `resetPassword`, and `getCurrentUser` to Supabase Auth (`@supabase/ssr` + `@supabase/supabase-js`) when `NEXT_PUBLIC_DEMO_MODE=false` and Supabase keys are configured.
- Signup passes `first_name`, `last_name`, and `phone_number` in `user_metadata`, which `handle_new_user()` uses to provision the `public.profiles` row automatically.
- `src/middleware.ts` refreshes SSR session cookies and enforces server-side protection on `/dashboard`, `/business`, `/admin`, and `/onboarding` in live mode.
