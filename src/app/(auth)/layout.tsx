import Link from "next/link";
import type { ReactNode } from "react";
import { Lock, ShieldCheck, Sparkles } from "lucide-react";
import { KynovaMark } from "@/components/brand/kynova-mark";
import { BrandLogo } from "@/components/layout/brand-logo";
import { ThemeSwitcher } from "@/components/ui/theme-switcher";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-screen bg-background text-foreground lg:grid-cols-12">
      {/* Branded Split-Screen Left Panel (Desktop) */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0B0719] via-[#1E103D] to-brand-purple p-10 text-white lg:col-span-5 lg:flex">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-brand-gold/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl"
        />

        <div className="relative flex items-center justify-between">
          <BrandLogo variant="light" showTagline animated />
          <div className="hidden xl:flex items-center justify-center rounded-2xl bg-white/5 p-2 ring-1 ring-white/10">
            <KynovaMark mode="live" size="sm" />
          </div>
        </div>

        <div className="relative space-y-6">
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight">
            Beyond Payments. <span className="text-brand-gold">Powering Possibilities.</span>
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">
            One secure ecosystem for your Kynova Wallet, merchant payments, Campus Wi-Fi, and
            everyday digital services across Nigeria.
          </p>

          <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-xs">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#0B0719]/80 ring-1 ring-purple-400/30">
              <KynovaMark mode="loading" size="md" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Kynova Pay Ecosystem</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                Atomic double-entry ledger, instant digital services, and Campus Network access.
              </p>
            </div>
          </div>

          <div className="space-y-2.5 pt-1 text-xs text-slate-200">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 text-brand-gold" />
              <span>Double-entry ledger & immutable audit trails</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Lock className="h-4 w-4 text-brand-gold" />
              <span>Server-side session & role-based access control</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 text-brand-gold" />
              <span>Simple, transparent NGN financial experience</span>
            </div>
          </div>
        </div>

        <p className="relative text-xs text-slate-400">
          Kynova Technologies Enterprise • Innovate • Build • Grow
        </p>
      </aside>

      {/* Focused Form Panel */}
      <div className="flex flex-col lg:col-span-7">
        <header className="flex h-16 items-center justify-between border-b border-border bg-white/85 px-4 backdrop-blur-md dark:bg-surface/85 sm:px-8 lg:justify-end">
          <div className="lg:hidden">
            <BrandLogo />
          </div>
          <div className="flex items-center gap-3">
            <ThemeSwitcher variant="icon" />
            <Link
              href="/"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              Back to Home
            </Link>
          </div>
        </header>
        <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
