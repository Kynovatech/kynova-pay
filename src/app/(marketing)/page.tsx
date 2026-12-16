import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Cpu,
  Lock,
  QrCode,
  ShieldCheck,
  Smartphone,
  Wallet,
  Wifi,
} from "lucide-react";
import { HeroFloatingAccents } from "@/components/motion/hero-floating-accents";
import { KynovaHeroParticles } from "@/components/motion/kynova-hero-particles";
import { FadeIn, SlideUp, StaggerContainer, StaggerItem } from "@/components/motion/primitives";
import { AnimatedTabs } from "@/components/ui/animated-tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const ecosystemPillars = [
  {
    title: "Kynova Wallet",
    description:
      "Clear financial accounts with separated available and pending balances, full ledger traceability, and transparent fees.",
    href: "/products/wallet",
    icon: Wallet,
  },
  {
    title: "Kynova Payments",
    description:
      "QR payments, merchant checkout, and idempotent payment collection engineered for reliability.",
    href: "/products/payments",
    icon: QrCode,
  },
  {
    title: "Kynova Campus",
    description:
      "Institutional subscriptions, campus Wi-Fi access plans, and digital student services built for universities.",
    href: "/products/campus",
    icon: Wifi,
  },
  {
    title: "Kynova Services",
    description:
      "Everyday airtime, mobile data, electricity, and approved utility bill payments in one clean flow.",
    href: "/products/services",
    icon: Smartphone,
  },
  {
    title: "Kynova Business",
    description:
      "Merchant payment links, invoicing, settlement visibility, and multi-user business controls.",
    href: "/products/business",
    icon: Building2,
  },
  {
    title: "Kynova Intelligence",
    description:
      "Operational analytics, anomaly monitoring, and AI-assisted reconciliation designed for scale.",
    href: "/products",
    icon: Cpu,
  },
] as const;

export default function LandingPage() {
  const showcaseTabs = [
    {
      id: "individuals",
      label: "Individuals & Students",
      content: (
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <Badge className="w-fit">Kynova Wallet</Badge>
              <CardTitle className="mt-2">Transparent Balance Architecture</CardTitle>
              <CardDescription>
                Every kobo is tracked in an immutable double-entry ledger with explicit separation
                between cleared available funds and pending settlements.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2.5 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Available vs. pending balance clarity</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Instant airtime, data & utility bills</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Badge variant="gold" className="w-fit">
                Kynova Campus
              </Badge>
              <CardTitle className="mt-2">Institutional Wi-Fi & Student Services</CardTitle>
              <CardDescription>
                Manage campus Wi-Fi plans, bandwidth tiers, and student digital access from one
                unified portal.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/dashboard/campus">
                <Button variant="outline" size="sm">
                  Preview Campus Network
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      ),
    },
    {
      id: "merchants",
      label: "Merchants & Institutions",
      content: (
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <Badge className="w-fit">Kynova Payments</Badge>
              <CardTitle className="mt-2">Reliable QR & Checkout Collection</CardTitle>
              <CardDescription>
                Accept payments with cryptographic webhook verification, idempotent processing, and
                automated reconciliation.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/products/payments">
                <Button variant="outline" size="sm">
                  Explore Payments
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Badge variant="secondary" className="w-fit">
                Kynova Business
              </Badge>
              <CardTitle className="mt-2">Payment Links, Invoices & Reports</CardTitle>
              <CardDescription>
                Issue customer invoices, share payment links, and track settlements from a
                role-aware merchant workspace.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/business">
                <Button variant="navy" size="sm">
                  Preview Merchant Portal
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Rich Purple & Navy Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-navy via-[#1E103D] to-brand-purple text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(200,155,60,0.18),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(109,40,217,0.35),transparent_55%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <FadeIn className="lg:col-span-7">
              <Badge variant="gold" className="mb-6 px-3 py-1 text-xs">
                Kynova Technologies Enterprise • Nigeria-First Ecosystem
              </Badge>
              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Beyond Payments.{" "}
                <span className="text-brand-gold">Powering Possibilities.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-200">
                Kynova Pay unites personal wallets, merchant collection, campus digital
                infrastructure, and everyday services in one secure, Nigeria-first financial
                ecosystem—engineered for reliability and pan-African scale.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link href="/auth/register">
                  <Button size="lg" variant="gold" className="gap-2">
                    Get Started
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                  >
                    Explore Platform
                  </Button>
                </Link>
              </div>
              <div className="mt-6">
                <HeroFloatingAccents />
              </div>
            </FadeIn>

            <FadeIn delay={0.15} className="flex justify-center lg:col-span-5">
              <KynovaHeroParticles />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Six-Pillar Ecosystem */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SlideUp className="max-w-2xl">
          <p className="text-xs font-bold tracking-widest text-brand-purple uppercase">
            One Unified Ecosystem
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            Not just a wallet—six connected pillars.
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Designed so individuals, students, merchants, and institutions operate on a single
            trustworthy foundation.
          </p>
        </SlideUp>

        <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ecosystemPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <StaggerItem key={pillar.title}>
                <Card className="flex h-full flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
                  <CardHeader>
                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-purple-soft text-brand-purple">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle>{pillar.title}</CardTitle>
                    <CardDescription className="pt-1 leading-relaxed">
                      {pillar.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link
                      href={pillar.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-purple hover:underline"
                    >
                      Learn more <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </CardContent>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </section>

      {/* Interactive Product Showcase Tabs */}
      <section className="border-y border-slate-200 bg-slate-50/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SlideUp className="mb-8 max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-brand-navy">
              Built for every participant in the ecosystem
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Switch views to explore consumer, student, and merchant capabilities.
            </p>
          </SlideUp>
          <AnimatedTabs tabs={showcaseTabs} />
        </div>
      </section>

      {/* Security & Final CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <SlideUp className="rounded-3xl bg-brand-navy p-8 text-white sm:p-10">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-purple text-brand-gold">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-2xl font-bold">Security & Trust by Design</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Financial software demands engineering discipline. Kynova Pay is architected around
              double-entry accounting, immutable audit logs, role-based access control, and
              compliance-first data protection aligned with the Nigeria Data Protection Act (NDPA).
            </p>
            <div className="mt-6 flex items-center gap-2 text-xs text-brand-gold">
              <Lock className="h-4 w-4" />
              <span>Zero client-side secrets • Authoritative backend ledger</span>
            </div>
          </SlideUp>

          <SlideUp delay={0.1} className="flex flex-col justify-center">
            <p className="text-xs font-bold tracking-widest text-brand-purple uppercase">
              Why Kynova Pay
            </p>
            <h3 className="mt-2 text-3xl font-bold text-brand-navy">
              Innovation Beyond Boundaries.
            </h3>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Whether you are a student renewing campus Wi-Fi, an individual paying utility bills,
              or a merchant reconciling daily sales, Kynova Pay delivers enterprise-grade reliability
              without unnecessary complexity.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/auth/register">
                <Button size="lg">Create Free Account</Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline">
                  Partner With Us
                </Button>
              </Link>
            </div>
          </SlideUp>
        </div>
      </section>
    </div>
  );
}
