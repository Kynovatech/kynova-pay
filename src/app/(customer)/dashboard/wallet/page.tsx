"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { WalletBalanceCard } from "@/components/dashboard/wallet-balance-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBanner } from "@/components/ui/demo-banner";
import { Input, Label } from "@/components/ui/input";
import { DEMO_WALLET } from "@/lib/demo-data";
import { fundWalletSchema, type FundWalletFormValues } from "@/schemas/wallet";

export default function WalletPage() {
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
      `Demo Mode: Funding intent for ₦${values.amountNaira.toLocaleString()} via ${values.channel} validated. Live deposits require an authorized payment partner.`
    );
  }

  return (
    <div className="space-y-6">
      <DemoBanner />
      <WalletBalanceCard wallet={DEMO_WALLET} />

      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle>Fund Wallet</CardTitle>
          <CardDescription>
            Initiate a wallet funding intent. Live deposits are disabled until partner integration.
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

            <Button type="submit">Preview Funding Intent</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
