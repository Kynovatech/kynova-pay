# Kynova K Particle Loader (`KynovaLoader` & `KynovaMark`)

## Component Files
- `src/components/brand/kynova-mark.tsx`
- `src/components/brand/kynova-loader.tsx`
- `public/brand/kynova-k-mark.svg` & `src/app/icon.svg`

## Animation Stages (`mode="loading"`)
1. The stylized Kynova **K** (left slanted stem, upper purple arm, lower faceted leg, golden orbital swoosh, and 4 floating golden pixels) renders centered inside a deep-indigo emblem container.
2. A subtle purple and gold radial aura develops.
3. The K's segments separate slightly while 10 kinetic purple/gold particles + the 4 top-right pixels disperse outward.
4. Particles hold briefly in a controlled kinetic cloud, then flow back and reconstruct the exact stylized **K** geometry.
5. Works in both Light and Dark modes and provides a static reduced-motion fallback.
