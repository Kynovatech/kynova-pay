# Responsive Design Guide — Kynova Pay

## Breakpoints & Layout Strategy
- **Mobile (`< 640px` / `375px–430px`)**: Single-column stacked cards, 2-column quick action grid, slide-over navigation drawer, and fixed 5-item mobile bottom navigation bar (`lg:hidden`) with bottom padding (`pb-24`) so content never hides behind the nav bar.
- **Tablet (`640px–1023px`)**: 2–3 column grids for quick actions and service cards, full-width responsive Recharts container.
- **Desktop (`>= 1024px`)**: Collapsible left sidebar (`w-64` expanded, `w-20` collapsed), 12-column wallet + 3D card split, 6-column quick action bar.
- **Touch & Overflow**: Minimum 40px touch targets on header controls and buttons; `min-w-0` and `overflow-x-auto` on tables to prevent horizontal overflow.
