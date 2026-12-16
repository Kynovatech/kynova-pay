"use client";

import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, QrCode, Smartphone, Sparkles, Wallet, Wifi } from "lucide-react";
import { useState } from "react";
import { BrandLogo } from "@/components/layout/brand-logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const onboardingScreens = [
  {
    id: "welcome",
    step: 1,
    title: "Welcome to Kynova Pay",
    subtitle: "Beyond Payments. Powering Possibilities.",
    description:
      "Kynova Pay is your unified financial and digital services ecosystem—connecting personal wallets, everyday payments, campus connectivity, and merchant tools in one place.",
    icon: Sparkles,
  },
  {
    id: "wallet",
    step: 2,
    title: "Your Wallet",
    subtitle: "Clear balances. Zero guesswork.",
    description:
      "Track your Available Balance and Pending Balance separately in Nigerian Naira, with every transaction backed by an auditable double-entry ledger.",
    icon: Wallet,
  },
  {
    id: "payments",
    step: 3,
    title: "Payments",
    subtitle: "Fast, idempotent digital payments.",
    description:
      "Pay merchants, scan QR codes, and settle bills with transparent fee breakdowns and clear transaction statuses.",
    icon: QrCode,
  },
  {
    id: "campus",
    step: 4,
    title: "Kynova Campus",
    subtitle: "Built for students and institutions.",
    description:
      "Subscribe to campus Wi-Fi plans, manage active access tokens, and enjoy seamless student digital services.",
    icon: Wifi,
  },
  {
    id: "services",
    step: 5,
    title: "Digital Services",
    subtitle: "Everyday essentials in seconds.",
    description:
      "Top up airtime, purchase mobile data bundles, and pay electricity or utility bills whenever you need them.",
    icon: Smartphone,
  },
] as const;

export function OnboardingFlow() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const current = onboardingScreens[index];
  const Icon = current.icon;
  const isLast = index === onboardingScreens.length - 1;

  function finishOnboarding() {
    if (typeof window !== "undefined") {
      window.localStorage.setItem("kynova_onboarding_completed", "true");
    }
    router.push("/dashboard");
  }

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-brand-navy via-[#1E103D] to-brand-purple px-4 py-8 text-white sm:px-6">
      <div className="mx-auto flex w-full max-w-2xl items-center justify-between">
        <BrandLogo variant="light" />
        <button
          type="button"
          onClick={finishOnboarding}
          className="text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
        >
          Skip
        </button>
      </div>

      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center py-10">
        <Card className="overflow-hidden border-white/15 bg-white text-slate-900 shadow-2xl">
          <CardContent className="p-6 sm:p-10">
            {/* Step Progress Dots */}
            <div className="mb-8 flex items-center justify-between">
              <div className="flex gap-2" aria-label="Onboarding progress">
                {onboardingScreens.map((screen, idx) => (
                  <span
                    key={screen.id}
                    className={
                      idx === index
                        ? "h-2 w-8 rounded-full bg-brand-purple transition-all"
                        : idx < index
                          ? "h-2 w-2 rounded-full bg-brand-gold"
                          : "h-2 w-2 rounded-full bg-slate-200"
                    }
                  />
                ))}
              </div>
              <span className="text-xs font-semibold text-slate-500">
                Step {current.step} of {onboardingScreens.length}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-purple-soft text-brand-purple">
                  <Icon className="h-7 w-7" />
                </div>
                <p className="text-xs font-bold tracking-wider text-brand-purple uppercase">
                  {current.subtitle}
                </p>
                <h1 className="text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl">
                  {current.title}
                </h1>
                <p className="text-base leading-relaxed text-slate-600">{current.description}</p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex items-center justify-between border-t border-slate-100 pt-6">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setIndex((i) => Math.max(0, i - 1))}
                disabled={index === 0}
                className="gap-1.5"
              >
                <ArrowLeft className="h-4 w-4" />
                Previous
              </Button>

              {isLast ? (
                <Button type="button" onClick={finishOnboarding} className="gap-1.5">
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={() => setIndex((i) => Math.min(onboardingScreens.length - 1, i + 1))}
                  className="gap-1.5"
                >
                  Next
                  <ArrowRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
