"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useId, useMemo } from "react";
import { buildKParticlePoints } from "@/components/brand/k-geometry";
import { cn } from "@/lib/utils";

export type KynovaMarkMode = "idle" | "live" | "loading";
export type KynovaMarkSize = "xs" | "sm" | "md" | "lg" | "xl";

const SIZE_MAP: Record<KynovaMarkSize, number> = {
  xs: 24,
  sm: 32,
  md: 40,
  lg: 64,
  xl: 88,
};

interface KynovaMarkProps {
  mode?: KynovaMarkMode;
  size?: KynovaMarkSize;
  pixelSize?: number;
  className?: string;
}

const TOP_RIGHT_PIXELS = [
  { id: "tr1", x: 92, y: 20, size: 6.5, r: 1.2, baseRot: 6, dx: 5, dy: -6, color: "#FDE047" },
  { id: "tr2", x: 103, y: 15, size: 5, r: 1, baseRot: -8, dx: 8, dy: -8, color: "#FBBF24" },
  { id: "tr3", x: 103.5, y: 25, size: 6, r: 1.1, baseRot: 10, dx: 9, dy: -2, color: "#F59E0B" },
  { id: "tr4", x: 95, y: 30, size: 4.5, r: 0.9, baseRot: -6, dx: 4, dy: -3, color: "#FDE047" },
];

/**
 * Stylized Kynova "K" mark.
 * In "loading" mode, runs the 7-stage disintegration & reconstruction sequence:
 * Formation -> Glow -> Disintegration into K-sampled particles -> Dispersion ->
 * Reassembly -> Exact K reconstruction -> Transition glow.
 */
export function KynovaMark({
  mode = "idle",
  size = "md",
  pixelSize,
  className,
}: KynovaMarkProps) {
  const uid = useId().replace(/:/g, "");
  const prefersReducedMotion = useReducedMotion();
  const dimension = pixelSize ?? SIZE_MAP[size];
  const sampledParticles = useMemo(() => buildKParticlePoints(11), []);

  const stemId = `k-stem-${uid}`;
  const armId = `k-arm-${uid}`;
  const legId = `k-leg-${uid}`;
  const goldId = `k-gold-${uid}`;

  const isLoading = mode === "loading" && !prefersReducedMotion;
  const isLive = mode === "live" && !prefersReducedMotion;

  return (
    <motion.span
      className={cn("relative inline-flex shrink-0 items-center justify-center select-none", className)}
      style={{ width: dimension, height: dimension }}
      whileHover={!isLoading && !prefersReducedMotion ? "hover" : undefined}
      initial="rest"
    >
      {/* Stage 2 & 7: Purple & gold glow */}
      {(isLoading || isLive) && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-tr from-purple-600/35 via-fuchsia-500/25 to-amber-400/30 blur-md"
          animate={
            isLoading
              ? {
                  scale: [0.85, 1.15, 1.32, 1.05, 0.92, 1.15, 0.9],
                  opacity: [0.3, 0.85, 0.45, 0.4, 0.75, 0.9, 0.3],
                }
              : { scale: [0.92, 1.06, 0.92], opacity: [0.3, 0.55, 0.3] }
          }
          transition={
            isLoading
              ? { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
              : { duration: 3.8, repeat: Infinity, ease: "easeInOut" }
          }
        />
      )}

      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={stemId} x1="30" y1="22" x2="54" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="45%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#4C1D95" />
          </linearGradient>
          <linearGradient id={armId} x1="30" y1="26" x2="96" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9333EA" />
            <stop offset="55%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#6D28D9" />
          </linearGradient>
          <linearGradient id={legId} x1="44" y1="62" x2="94" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7E22CE" />
            <stop offset="50%" stopColor="#9333EA" />
            <stop offset="100%" stopColor="#581C87" />
          </linearGradient>
          <linearGradient id={goldId} x1="16" y1="96" x2="96" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D97706" />
            <stop offset="45%" stopColor="#FBBF24" />
            <stop offset="75%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>

        {/* Solid Stylized K (visible during Formation, Glow, Reconstruction & Transition) */}
        <motion.g
          animate={
            isLoading
              ? {
                  opacity: [1, 1, 0.08, 0.05, 0.35, 1, 1],
                  scale: [1, 1.03, 0.94, 0.94, 0.98, 1.03, 1],
                }
              : isLive
                ? { scale: [1, 1.015, 1] }
                : undefined
          }
          style={{ transformOrigin: "58px 60px" }}
          transition={
            isLoading
              ? {
                  duration: 3.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  times: [0, 0.16, 0.34, 0.56, 0.74, 0.88, 1],
                }
              : isLive
                ? { duration: 3.6, repeat: Infinity, ease: "easeInOut" }
                : undefined
          }
        >
          {/* Left slanted stem */}
          <path
            d="M32 24C32 22.9 32.9 22 34 22H49.5C50.9 22 51.8 23.4 51.3 24.7L39.8 95.5C39.5 97.2 38 98.5 36.2 98.5H23.5C22 98.5 21 97.1 21.4 95.6L32 24Z"
            fill={`url(#${stemId})`}
          />
          {/* Lower faceted leg */}
          <path
            d="M42 64L59 56L92.5 96.2C93.4 97.3 92.6 99 91.2 99H70.8C69.5 99 68.3 98.4 67.5 97.4L42 64Z"
            fill={`url(#${legId})`}
          />
          <path d="M51 59.5L59 56L92.5 96.2L77 84.5L51 59.5Z" fill="#C084FC" fillOpacity="0.35" />
          {/* Upper sweeping purple arm */}
          <path
            d="M30.5 74.5C34.5 52.5 52.5 29.5 73.5 24.5C85.2 21.6 94.8 30.8 93.5 43.5C93.2 46.3 92.3 48.6 91.5 50C91.8 40.2 83.2 35.2 72.5 38.2C57.5 42.4 41.5 57.5 30.5 74.5Z"
            fill={`url(#${armId})`}
          />
          {/* Golden orbital swoosh */}
          <path
            d="M42.5 92.5C27.2 100.8 16.5 96.5 19.2 84.5C22.5 69.8 46.5 46.5 72.2 41.2C86.5 38.2 95.5 45.2 90.5 57.5C89.2 60.7 87.2 62.8 85.8 63.8C88.5 55.2 83.5 49.8 71.5 52.2C52.5 56.4 30.8 74.2 29.5 84.5C28.8 90.2 35.2 92.8 42.5 92.5Z"
            fill={`url(#${goldId})`}
          />
        </motion.g>

        {/* Disintegration & Reassembly Particles sampled from K geometry */}
        {isLoading &&
          sampledParticles.map((p) => (
            <motion.rect
              key={p.id}
              x={p.x - p.size / 2}
              y={p.y - p.size / 2}
              width={p.size}
              height={p.size}
              rx={p.size * 0.28}
              fill={p.color}
              style={{ transformOrigin: `${p.x}px ${p.y}px` }}
              animate={{
                x: [0, 0, p.dx * 0.72, p.dx, p.dx * 0.25, 0, 0],
                y: [0, 0, p.dy * 0.72, p.dy, p.dy * 0.25, 0, 0],
                scale: [0, 0.9, 1.15, 0.95, 1.05, 0.6, 0],
                rotate: [0, 0, p.rot * 0.6, p.rot, p.rot * 0.3, 0, 0],
                opacity: [0, 0.2, 0.95, 0.85, 0.95, 0.3, 0],
              }}
              transition={{
                duration: 3.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: p.delay,
                times: [0, 0.16, 0.34, 0.56, 0.74, 0.88, 1],
              }}
            />
          ))}

        {/* Official 4 top-right golden floating pixels (for idle & live modes) */}
        {!isLoading &&
          TOP_RIGHT_PIXELS.map((px, idx) => (
            <motion.rect
              key={px.id}
              x={px.x}
              y={px.y}
              width={px.size}
              height={px.size}
              rx={px.r}
              fill={px.color}
              style={{ transformOrigin: `${px.x + px.size / 2}px ${px.y + px.size / 2}px` }}
              variants={{
                rest: { x: 0, y: 0, rotate: px.baseRot, scale: 1 },
                hover: {
                  x: px.dx * 0.45,
                  y: px.dy * 0.45,
                  rotate: px.baseRot + 18,
                  scale: 1.12,
                  transition: { type: "spring", stiffness: 320, damping: 18 },
                },
              }}
              animate={
                isLive
                  ? {
                      y: [0, -2.2 - idx * 0.4, 0],
                      x: [0, 1.2, 0],
                      opacity: [0.85, 1, 0.85],
                    }
                  : prefersReducedMotion
                    ? { rotate: px.baseRot }
                    : { y: [0, -1.2, 0], rotate: px.baseRot }
              }
              transition={
                isLive
                  ? { duration: 2.6 + idx * 0.35, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 3 + idx * 0.4, repeat: Infinity, ease: "easeInOut" }
              }
            />
          ))}
      </svg>
    </motion.span>
  );
}
