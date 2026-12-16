# Component Library — Kynova Pay

## Brand & Motion
- `KynovaMark` (`src/components/brand/kynova-mark.tsx`): Stylized K SVG with `idle`, `live`, and `loading` particle modes.
- `KynovaLoader` (`src/components/brand/kynova-loader.tsx`): Branded loading state with accessible status role.
- `BrandLogo` (`src/components/layout/brand-logo.tsx`): Official stylized K + Kynova Pay wordmark.
- `FadeIn`, `SlideUp`, `StaggerContainer`, `StaggerItem`, `AnimatedCard`, `AnimatedButton` (`src/components/motion/primitives.tsx`).

## Dashboard & Financial
- `WalletBalanceCard` (`src/components/dashboard/wallet-balance-card.tsx`): Available/pending NGN balances, hide/show toggle, copyable account ref.
- `InteractiveKynovaCard` (`src/components/dashboard/interactive-kynova-card.tsx`): 3D tilt virtual card preview with cursor sheen.
- `QuickActionGrid` (`src/components/dashboard/quick-action-grid.tsx`): 6 primary financial & service shortcuts.
- `IncomeSpendingChart` (`src/components/charts/income-spending-chart.tsx`): Theme-aware cashflow AreaChart with timeframe pills & category breakdown.
- `TransactionList` (`src/components/dashboard/transaction-list.tsx`): Responsive ledger table with status badges.
- `ServicePurchaseView` (`src/components/dashboard/service-purchase-view.tsx`): Reusable Airtime/Data/Bills purchase flow.

## Shell & Theme
- `AppShell` (`src/components/layout/app-shell.tsx`): Collapsible sidebar, header notifications & profile menus, mobile bottom nav.
- `ThemeSwitcher` (`src/components/ui/theme-switcher.tsx`): Icon toggle and segmented Light/Dark/System control.
