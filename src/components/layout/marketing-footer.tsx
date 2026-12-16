import Link from "next/link";
import { BrandLogo } from "@/components/layout/brand-logo";

export function MarketingFooter() {
  return (
    <footer className="border-t border-slate-800 bg-brand-navy text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <BrandLogo variant="light" showTagline />
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Beyond Payments. Powering Possibilities. A Nigerian-first financial and digital
              services ecosystem by Kynova Technologies Enterprise.
            </p>
            <p className="mt-4 text-xs font-semibold tracking-wider text-brand-gold uppercase">
              Innovation Beyond Boundaries
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Ecosystem</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/products/wallet" className="hover:text-white transition-colors">
                  Kynova Wallet
                </Link>
              </li>
              <li>
                <Link href="/products/payments" className="hover:text-white transition-colors">
                  Kynova Payments
                </Link>
              </li>
              <li>
                <Link href="/products/campus" className="hover:text-white transition-colors">
                  Kynova Campus
                </Link>
              </li>
              <li>
                <Link href="/products/services" className="hover:text-white transition-colors">
                  Kynova Services
                </Link>
              </li>
              <li>
                <Link href="/products/business" className="hover:text-white transition-colors">
                  Kynova Business
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Platform</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Kynova
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-white transition-colors">
                  Customer Demo
                </Link>
              </li>
              <li>
                <Link href="/business" className="hover:text-white transition-colors">
                  Merchant Portal
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Legal & Trust</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/auth/login" className="hover:text-white transition-colors">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/auth/register" className="hover:text-white transition-colors">
                  Create Account
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© 2026 Kynova Technologies Enterprise. All rights reserved.</p>
          <p>
            Platform preview build — live financial services require authorized partner integration.
          </p>
        </div>
      </div>
    </footer>
  );
}
