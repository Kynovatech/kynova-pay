"use client";

import Link from "next/link";
import { ArrowLeft, CheckCircle2, ShieldCheck } from "lucide-react";
import { useState, type FormEvent } from "react";
import { FadeIn } from "@/components/motion/primitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBanner } from "@/components/ui/demo-banner";
import { Input, Label } from "@/components/ui/input";

interface ServicePurchaseViewProps {
  title: string;
  description: string;
  targetLabel: string;
  targetPlaceholder: string;
  providers: string[];
  presets: Array<{ label: string; amountNaira: number }>;
}

export function ServicePurchaseView({
  title,
  description,
  targetLabel,
  targetPlaceholder,
  providers,
  presets,
}: ServicePurchaseViewProps) {
  const [provider, setProvider] = useState(providers[0] ?? "");
  const [target, setTarget] = useState("");
  const [amount, setAmount] = useState(String(presets[1]?.amountNaira ?? 1000));
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!target.trim()) return;
    setSubmittedNotice(
      `Demo Mode: ${title} order for ₦${Number(amount || 0).toLocaleString()} (${provider} • ${target}) validated. Live fulfillment requires backend settlement.`
    );
  }

  return (
    <FadeIn className="space-y-6">
      <DemoBanner />
      <Link
        href="/dashboard/services"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-purple hover:underline dark:text-purple-300"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Digital Services
      </Link>

      <Card className="max-w-2xl">
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle className="text-2xl">{title}</CardTitle>
            <Badge variant="demo">Demo Service Flow</Badge>
          </div>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label>Select Provider</Label>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {providers.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setProvider(item)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                      provider === item
                        ? "border-brand-purple bg-brand-purple-soft text-brand-purple dark:border-purple-400 dark:text-purple-200"
                        : "border-border bg-surface text-slate-700 hover:bg-surface-muted dark:text-slate-200"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="service-target">{targetLabel}</Label>
              <Input
                id="service-target"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                placeholder={targetPlaceholder}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="service-amount">Amount (NGN)</Label>
              <div className="flex flex-wrap gap-2">
                {presets.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setAmount(String(preset.amountNaira))}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      amount === String(preset.amountNaira)
                        ? "border-brand-purple bg-brand-purple text-white"
                        : "border-border bg-surface-muted text-slate-700 hover:border-brand-purple/40 dark:text-slate-200"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <Input
                id="service-amount"
                type="number"
                min={100}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>

            <div className="flex items-center justify-between rounded-xl border border-border bg-surface-muted/70 px-4 py-3 text-xs">
              <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <ShieldCheck className="h-4 w-4 text-brand-purple dark:text-purple-300" />
                Platform Service Fee
              </span>
              <span className="font-mono font-semibold text-slate-900 dark:text-white">₦0.00</span>
            </div>

            {submittedNotice && (
              <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{submittedNotice}</span>
              </div>
            )}

            <Button type="submit" className="w-full sm:w-auto">
              Preview {title}
            </Button>
          </form>
        </CardContent>
      </Card>
    </FadeIn>
  );
}
