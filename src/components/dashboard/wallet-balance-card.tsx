"use client";

import Link from "next/link";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ChevronRight, Eye, EyeOff } from "lucide-react";
import { useState, type MouseEvent } from "react";
import { KYNOVA_SPRING } from "@/config/motion";
import { formatNairaFromKobo } from "@/lib/utils";
import type { WalletAccount } from "@/types/domain";

interface WalletBalanceCardProps {
  wallet: WalletAccount;
}

/**
 * Clean, minimal 3D-perspective Kynova Wallet Card matching the reference layout:
 * Left: Balance (live NGN); Right: Kynova Pay account label.
 */
export function WalletBalanceCard({ wallet }: WalletBalanceCardProps) {
  const [hideBalance, setHideBalance] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(35);

  const rotateX = useSpring(rawRotateX, KYNOVA_SPRING.tilt);
  const rotateY = useSpring(rawRotateY, KYNOVA_SPRING.tilt);
  const sheen = useMotionTemplate`radial-gradient(circle at ${glowX}% ${glowY}%, rgba(255, 255, 255, 0.14), rgba(168, 85, 247, 0.12) 40%, transparent 70%)`;

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawRotateX.set((0.5 - py) * 7);
    rawRotateY.set((px - 0.5) * 8);
    glowX.set(px * 100);
    glowY.set(py * 100);
  }

  function handleMouseLeave() {
    rawRotateX.set(0);
    rawRotateY.set(0);
    glowX.set(50);
    glowY.set(35);
  }

  return (
    <div className="perspective-1000">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={prefersReducedMotion ? undefined : { rotateX, rotateY }}
        whileHover={prefersReducedMotion ? undefined : { y: -3 }}
        transition={KYNOVA_SPRING.gentle}
        className="preserve-3d relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#5B21B6] via-[#4C1D95] to-[#3B0764] px-7 py-8 text-white shadow-[0_20px_48px_-12px_rgba(76,29,149,0.5)] sm:px-9 sm:py-10"
      >
        {/* Subtle cursor-reactive sheen */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: sheen }}
          />
        )}

        {/* Top-left soft purple circle accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -left-8 h-28 w-28 rounded-full bg-purple-400/25"
        />

        {/* Bottom-right thin circular ring accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -bottom-12 h-36 w-36 rounded-full border-2 border-purple-400/35"
        />

        {/* Top-right Transaction History link with indicator */}
        <div className="relative mb-4 flex justify-end">
          <Link
            href="/dashboard/transactions"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-purple-100 backdrop-blur-xs transition-colors hover:bg-white/20 hover:text-white"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" aria-hidden="true" />
            <span>Transaction History</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="relative flex items-center justify-between gap-6">
          {/* Left: Balance */}
          <div>
            <div className="flex items-center gap-2">
              <p className="text-xs font-medium text-purple-200/90 sm:text-sm">Balance</p>
              <button
                type="button"
                onClick={() => setHideBalance((prev) => !prev)}
                aria-label={hideBalance ? "Show wallet balance" : "Hide wallet balance"}
                className="inline-flex h-5 w-5 items-center justify-center rounded text-purple-200/80 transition-colors hover:text-white cursor-pointer"
              >
                {hideBalance ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              </button>
            </div>
            <p className="mt-1.5 font-mono text-2xl font-bold tracking-tight text-white tabular-nums sm:text-4xl">
              {hideBalance ? "₦ •••••" : formatNairaFromKobo(wallet.availableBalanceKobo)}
            </p>
          </div>

          {/* Right: Kynova Pay */}
          <div className="text-right">
            <p className="text-xs font-medium text-purple-200/90 sm:text-sm">Wallet</p>
            <p className="mt-1.5 text-xl font-semibold tracking-tight text-white sm:text-3xl">
              Kynova Pay
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
