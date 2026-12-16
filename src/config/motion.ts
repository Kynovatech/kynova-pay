/**
 * Central Kynova Pay motion configuration.
 * All UI animations reference these shared curves and spring presets
 * to maintain consistent, restrained fintech motion.
 */
export const KYNOVA_EASE = [0.16, 1, 0.3, 1] as const;

export const KYNOVA_SPRING = {
  snappy: { type: "spring" as const, stiffness: 380, damping: 28 },
  gentle: { type: "spring" as const, stiffness: 260, damping: 24 },
  tilt: { stiffness: 220, damping: 22, mass: 0.6 },
} as const;

export const KYNOVA_TRANSITION = {
  fast: { duration: 0.2, ease: KYNOVA_EASE },
  base: { duration: 0.35, ease: KYNOVA_EASE },
  page: { duration: 0.4, ease: KYNOVA_EASE },
  staggerChildren: 0.06,
} as const;
