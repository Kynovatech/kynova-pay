"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Globe, Phone, PlusCircle, Wifi } from "lucide-react";
import { KYNOVA_SPRING } from "@/config/motion";

const QUICK_ACTIONS = [
  {
    label: "Data",
    href: "/dashboard/services/data",
    icon: Globe,
  },
  {
    label: "Airtime",
    href: "/dashboard/services/airtime",
    icon: Phone,
  },
  {
    label: "Campus Net",
    href: "/dashboard/campus",
    icon: Wifi,
  },
  {
    label: "Top up",
    href: "/dashboard/fund-wallet",
    icon: PlusCircle,
  },
] as const;

export function QuickActionGrid() {
  const reduced = useReducedMotion();

  return (
    <section
      aria-label="Quick actions"
      className="mx-auto grid max-w-xl grid-cols-4 gap-3 py-1 sm:gap-6"
    >
      {QUICK_ACTIONS.map((action) => {
        const Icon = action.icon;
        return (
          <Link
            key={action.href}
            href={action.href}
            className="group flex flex-col items-center gap-2 text-center"
          >
            <motion.div
              whileHover={reduced ? undefined : { y: -3, scale: 1.04 }}
              whileTap={reduced ? undefined : { scale: 0.95 }}
              transition={KYNOVA_SPRING.snappy}
              className="flex h-14 w-14 items-center justify-center rounded-full border border-slate-100 bg-white text-brand-navy shadow-[0_6px_20px_rgba(15,23,42,0.06)] transition-colors group-hover:border-brand-purple/30 group-hover:text-brand-purple dark:border-white/10 dark:bg-surface dark:text-white dark:group-hover:border-purple-400/40 sm:h-16 sm:w-16"
            >
              <Icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.8} />
            </motion.div>
            <span className="text-xs font-medium text-brand-purple dark:text-purple-300 sm:text-sm">
              {action.label}
            </span>
          </Link>
        );
      })}
    </section>
  );
}
