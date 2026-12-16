# Performance Optimisation — Kynova Pay (Stage 04)

## Diagnosed Issues
1. **Heavy Workspace Loading Screens**: `(customer)/loading.tsx`, `(merchant)/loading.tsx`, and `(admin)/loading.tsx` rendered `<KynovaLoader />` on every intra-workspace navigation, creating perceived delay.
2. **Eager Recharts Bundle on Dashboard**: `IncomeSpendingChart` (`recharts`) was imported synchronously into `/dashboard`, increasing client JS parse/hydration cost.
3. **Duplicate Profile Queries**: Server Components needed request-level deduplication for profile lookups.

## Fixes Implemented
- Switched intra-workspace `loading.tsx` files to instant, lightweight skeleton layouts (reserving `KynovaLoader` for root and auth transitions).
- Created `LazyIncomeSpendingChart` (`src/components/charts/lazy-income-spending-chart.tsx`) using `next/dynamic` (`ssr: false`) with a `Skeleton` placeholder.
- Wrapped `getServerCustomerProfile` in React `cache()` (`src/services/profile.service.ts`) to deduplicate server requests.
- Used `IntersectionObserver` in `KynovaHeroParticles` to pause canvas rendering when scrolled offscreen.
