import Link from "next/link";
import { KynovaMark } from "@/components/brand/kynova-mark";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  href?: string;
  variant?: "light" | "dark";
  showTagline?: boolean;
  animated?: boolean;
  className?: string;
}

/**
 * Official Kynova Pay brand lockup featuring the stylized "K" mark
 * with golden orbital swoosh and floating pixel particles.
 */
export function BrandLogo({
  href = "/",
  variant = "dark",
  showTagline = false,
  animated = false,
  className,
}: BrandLogoProps) {
  const isLightText = variant === "light";

  return (
    <Link href={href} className={cn("inline-flex items-center gap-2.5 group", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-[1.04]",
          isLightText
            ? "bg-white/10 ring-1 ring-white/15"
            : "bg-gradient-to-br from-[#1E103D] to-[#0B0719] shadow-sm ring-1 ring-purple-500/25"
        )}
      >
        <KynovaMark mode={animated ? "live" : "idle"} pixelSize={30} />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-base font-bold tracking-tight",
            isLightText ? "text-white" : "text-brand-navy"
          )}
        >
          Kynova <span className="text-brand-gold">Pay</span>
        </span>
        {showTagline && (
          <span
            className={cn(
              "mt-0.5 text-[10px] font-medium tracking-wide uppercase",
              isLightText ? "text-slate-300" : "text-slate-500"
            )}
          >
            Beyond Payments
          </span>
        )}
      </span>
    </Link>
  );
}
