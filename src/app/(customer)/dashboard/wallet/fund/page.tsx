"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { FadeIn } from "@/components/motion/primitives";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBanner } from "@/components/ui/demo-banner";
import { Input, Label } from "@/components/ui/input";
import { fundWalletSchema, type FundWalletFormValues } from "@/schemas/wallet";

export default function FundWalletPage() {
  const [notice, setNotice] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FundWalletFormValues>({
    resolver: zodResolver(fundWalletSchema),
    defaultValues: { channel: "BANK_TRANSFER" },
  });

  function onSubmit(values: FundWalletFormValues) {
    setNotice(
      `Demo Mode: Funding intent for ₦${values.amountNaira.toLocaleString()} via ${values.channel} validated. Live deposits require an authorized Nigerian payment partner.`
    );
  }

  return (
    <FadeIn className="space-y-6">
      <DemoBanner />
      <Link
        href="/dashboard/wallet"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-purple hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Wallet
      </Link>

      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <ShieldCheck className="h-5 w-5 text-brand-purple" />
            Fund Wallet
          </CardTitle>
          <CardDescription>
            Prepare a wallet funding intent. Authoritative settlement occurs only via verified
            backend payment webhooks.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div className="space-y-1.5">
              <Label htmlFor="amountNaira">Amount (NGN)</Label>
              <Input
                id="amountNaira"
                type="number"
                placeholder="5000"
                {...register("amountNaira", { valueAsNumber: true })}
              />
              {errors.amountNaira && (
                <p className="text-xs text-red-600">{errors.amountNaira.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="channel">Funding Channel</Label>
              <select
                id="channel"
                className="flex h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple"
                {...register("channel")}
              >
                <option value="BANK_TRANSFER">Bank Transfer</option>
                <option value="CARD">Debit Card</option>
                <option value="USSD">USSD</option>
              </select>
            </div>

            {notice && (
              <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                {notice}
              </p>
            )}

            <Button type="submit" className="w-full sm:w-auto">
              Preview Funding Intent
            </Button>
          </form>
        </CardContent>
      </Card>
    </FadeIn>
  );
}
