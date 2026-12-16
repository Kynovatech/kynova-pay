# Landing Page Refinement — Kynova Pay (Stage 04)

- **Header Cleanup**: Removed `Products`, `Wallet`, `Campus`, `Business`, and `Dashboard` from `marketingNavLinks` (`src/config/navigation.ts`) and `MarketingHeader`. Retained `Home`, `About`, `Contact`, `Sign In`, `Get Started`, and `ThemeSwitcher`.
- **Virtual Card Removal**: Removed `InteractiveKynovaCard` from the landing page hero, customer dashboard, and auth split panel, and deleted `src/components/dashboard/interactive-kynova-card.tsx`.
- **Hero Particle Visual**: Replaced the hero card with `KynovaHeroParticles` (`src/components/motion/kynova-hero-particles.tsx`), preserving the "Beyond Payments. Powering Possibilities." messaging and responsive layout.
