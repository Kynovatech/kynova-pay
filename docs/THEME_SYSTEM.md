# Theme System — Kynova Pay

## Design Tokens (`src/app/globals.css`)
- Uses Tailwind v4 `@custom-variant dark (&:where(.dark, .dark *));`.
- Defines semantic CSS variables for `:root` (Light Mode) and `.dark` (Dark Mode): `--background`, `--foreground`, `--surface`, `--surface-elevated`, `--surface-muted`, `--border`, `--brand-purple`, `--brand-navy`, `--brand-gold`.

## Zero-Flash Persistence
- `src/components/providers/theme-provider.tsx` manages `"light" | "dark" | "system"` in `localStorage` (`kynova-theme`) and syncs with `prefers-color-scheme`.
- `src/app/layout.tsx` injects a tiny synchronous `<head>` script to apply `.dark` before first paint, preventing any theme flash.
- `src/components/ui/theme-switcher.tsx` provides both header icon toggles and segmented Light/Dark/System controls in `/dashboard/settings`.
