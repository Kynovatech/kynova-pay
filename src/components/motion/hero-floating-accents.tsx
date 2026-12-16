"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Sparkles } from "lucide-react";

/**
 * Subtle floating ambient badges for the hero showcase,
 * respecting MotionConfig reducedMotion="user".
 */
export function HeroFloatingAccents() {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-1">
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs text-slate-200 backdrop-blur-sm"
      >
        <ShieldCheck className="h-3.5 w-3.5 text-brand-gold" />
        <span>Double-Entry Ledger Design</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 4, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs text-slate-200 backdrop-blur-sm"
      >
        <Sparkles className="h-3.5 w-3.5 text-brand-gold" />
        <span>Nigeria-First • Africa-Ready</span>
      </motion.div>
    </div>
  );
}
