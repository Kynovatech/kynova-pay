# Staging Test Report — `kynova-pay` (`evtuehcutdjonkfkhyud`)

## Live Connectivity & Schema Verification
- `GET /auth/v1/settings`: **HTTP 200 OK**
- `supabase.from("profiles").select("*")`: HTTP `200`, `0` rows (RLS active)
- `supabase.from("wallets").select("*")`: HTTP `200`, `0` rows (RLS active)
- `supabase.from("transactions").select("*")`: HTTP `200`, `0` rows (RLS active)
- `supabase.from("ledger_entries").select("*")`: HTTP `200`, `0` rows (RLS active)
- `supabase.from("ledger_transactions").select("*")`: HTTP `200`, `0` rows (RLS active)
- `supabase.from("payment_providers").select("*")`: HTTP `200`, `1` enabled provider (`PAYMENTPOINT`)

## Automated Local Verification
- **TypeScript (`tsc --noEmit`)**: Passed
- **Vitest (`npm run test`)**: Passed (7 test files, 26 tests)
- **ESLint (`npm run lint`)**: Passed
- **Next.js Production Build (`npm run build`)**: Passed

## Outstanding
- Add server-only `SUPABASE_SECRET_KEY` to `.env.local` to enable server-side RPC execution (`provision_customer_wallet`, `execute_internal_transfer`, `initiate_wallet_funding`, `confirm_wallet_funding`).
- Set `NEXT_PUBLIC_DEMO_MODE="false"` when ready to switch auth & dashboard from demo mode to live Supabase Auth.
