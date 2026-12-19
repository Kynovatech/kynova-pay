"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Loader2, ShieldCheck } from "lucide-react";
import { FadeIn } from "@/components/motion/primitives";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import { fundWalletSchema, type FundWalletFormValues } from "@/schemas/wallet";

export default function FundWalletPage() {
  const [notice, setNotice] = useState<{ reference: string; message: string } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FundWalletFormValues>({
    resolver: zodResolver(fundWalletSchema),
    defaultValues: { channel: "BANK_TRANSFER" },
  });

  async function onSubmit(values: FundWalletFormValues) {
    setErrorMsg(null);
    setNotice(null);
    try {
      const res = await fetch("/api/v1/wallet/fund", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-idempotency-key": `fnd-${crypto.randomUUID()}`,
        },
        body: JSON.stringify(values),
      });
      const data = (await res.json()) as {
        reference?: string;
        error?: string;
        provider?: { message?: string };
      };
      if (!res.ok) {
        setErrorMsg(data.error ?? "Unable to initiate wallet funding.");
        return;
      }
      setNotice({
        reference: data.reference ?? "PENDING",
        message:
          data.provider?.message ??
          "Funding request created in PENDING state. Wallet balance updates only after verified provider settlement.",
      });
    } catch {
      setErrorMsg("Network error while initiating funding.");
    }
  }

  return (
    <FadeIn className="space-y-6">
      <Link
        href="/dashboard/wallet"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-purple hover:underline dark:text-purple-300"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Wallet
      </Link>

      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <ShieldCheck className="h-5 w-5 text-brand-purple dark:text-purple-300" />
            Fund Wallet
          </CardTitle>
          <CardDescription>
            Initiate a pending funding reference. Authoritative settlement occurs only via verified
            server-side payment provider webhooks.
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
                className="flex h-11 w-full rounded-xl border border-border bg-surface px-3.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple"
                {...register("channel")}
              >
                <option value="BANK_TRANSFER">Bank Transfer</option>
                <option value="CARD">Debit Card</option>
                <option value="USSD">USSD</option>
              </select>
            </div>

            {errorMsg && (
              <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                {errorMsg}
              </p>
            )}

            {notice && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200">
                <p className="font-mono font-semibold">Pending Reference: {notice.reference}</p>
                <p className="mt-1">{notice.message}</p>
              </div>
            )}

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Initiating...
                </>
              ) : (
                "Initiate Funding"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </FadeIn>
  );
}
