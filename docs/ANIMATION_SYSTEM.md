# Animation System — Kynova Pay

## Central Configuration
All motion presets live in `src/config/motion.ts`:
- `KYNOVA_EASE`: `[0.16, 1, 0.3, 1]`
- `KYNOVA_SPRING`: `snappy`, `gentle`, and `tilt`
- `KYNOVA_TRANSITION`: `fast`, `base`, `page`, `staggerChildren`

## Motion Primitives (`src/components/motion/primitives.tsx`)
- `FadeIn` & `SlideUp`: Entrance transitions respecting `useReducedMotion()`.
- `StaggerContainer` & `StaggerItem`: Sequential card/grid entrance.
- `AnimatedCard` & `AnimatedButton`: Tactile hover lift and press feedback.

## Performance & Accessibility
- Animations target GPU-composited `transform` and `opacity` properties.
- Every motion component checks `useReducedMotion()` and disables or simplifies motion when requested by the OS.
