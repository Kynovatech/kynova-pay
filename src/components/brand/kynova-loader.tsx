"use client";

import { motion, useReducedMotion } from "framer-motion";
import { KynovaMark, type KynovaMarkSize } from "@/components/brand/kynova-mark";
import { cn } from "@/lib/utils";

interface KynovaLoaderProps {
  label?: string;
  sublabel?: string;
  size?: KynovaMarkSize;
  fullScreen?: boolean;
  className?: string;
}

/**
 * Branded loading experience featuring the stylized Kynova "K"
 * breaking into kinetic purple/gold particles and reconstructing cleanly.
 */
export function KynovaLoader({
  label = "Powering Kynova Pay...",
  sublabel = "Securing your workspace",
  size = "lg",
  fullScreen = false,
  className,
}: KynovaLoaderProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label}
      className={cn(
        "flex flex-col items-center justify-center gap-4 text-center",
        fullScreen ? "min-h-[60vh] w-full py-16" : "py-10",
        className
      )}
    >
      <div className="relative flex items-center justify-center rounded-2xl border border-purple-500/25 bg-gradient-to-br from-[#1E103D] via-[#120A26] to-[#0B0719] p-5 shadow-xl shadow-purple-950/20 dark:border-purple-400/25 dark:shadow-purple-950/50">
        <KynovaMark mode="loading" size={size} />
      </div>

      <div className="space-y-1">
        <p className="text-sm font-semibold tracking-tight text-slate-900 dark:text-white">
          {label}
        </p>
        {sublabel && (
          <motion.p
            className="text-xs text-slate-500 dark:text-slate-400"
            animate={prefersReducedMotion ? undefined : { opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          >
            {sublabel}
          </motion.p>
        )}
      </div>
    </div>
  );
}
