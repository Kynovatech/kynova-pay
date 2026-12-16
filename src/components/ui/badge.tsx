import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-brand-purple-soft text-brand-purple dark:text-purple-200",
        secondary: "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200",
        success:
          "bg-emerald-50 text-emerald-700 border border-emerald-200/70 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30",
        warning:
          "bg-amber-50 text-amber-800 border border-amber-200/70 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30",
        destructive:
          "bg-red-50 text-red-700 border border-red-200/70 dark:bg-red-500/15 dark:text-red-300 dark:border-red-500/30",
        gold: "bg-amber-100/80 text-amber-900 border border-amber-300/70 dark:bg-amber-400/15 dark:text-amber-200 dark:border-amber-400/30",
        demo: "bg-brand-navy text-brand-gold border border-brand-gold/40",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
