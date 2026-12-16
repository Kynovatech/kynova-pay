# Kynova Particle Animation & Landing Page Refinement

## Hero Particle Experience (`src/components/motion/kynova-hero-particles.tsx`)
- Replaces the removed virtual card mockup on `/` with an HTML5 Canvas particle composition using `KynovaHeroParticles` and `buildKParticlePoints` (`src/components/brand/k-geometry.ts`).
- Cycles smoothly through: flowing purple/gold sparks -> gathering into the approved stylized **K** -> illuminating -> breaking into particles with light trails -> reconstructing the **K**.
- Respects `prefers-reduced-motion` with a static stylized **K** fallback and pauses via `IntersectionObserver` when offscreen.

## Signature K Loader (`src/components/brand/kynova-mark.tsx` & `kynova-loader.tsx`)
- `KynovaMark mode="loading"` runs a 7-stage disintegration & reconstruction sequence using deterministic coordinates sampled from the actual stylized **K** geometry.

## Landing Page Header (`src/components/layout/marketing-header.tsx`)
- Removed `Products`, `Wallet`, `Campus`, `Business`, and `Dashboard` from the public header.
- Retains `Home`, `About`, `Contact`, `Sign In`, `Get Started`, and `ThemeSwitcher`.
