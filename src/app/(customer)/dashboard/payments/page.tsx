"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import { sendPaymentSchema, type SendPaymentFormValues } from "@/schemas/wallet";

export default function PaymentsPage() {
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SendPaymentFormValues>({
    resolver: zodResolver(sendPaymentSchema),
  });

  async function onSubmit(values: SendPaymentFormValues) {
    setNotice(null);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/v1/transfers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-idempotency-key": `trf-${crypto.randomUUID()}`,
        },
        body: JSON.stringify(values),
      });
      const data = (await res.json()) as { transactionId?: string; error?: string };
      if (!res.ok) {
        setErrorMsg(data.error ?? "Transfer could not be processed.");
        return;
      }
      setNotice(`Transfer settled atomically. Transaction ID: ${data.transactionId}`);
    } catch {
      setErrorMsg("Network error while processing transfer.");
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Send Transfer / Payment</CardTitle>
            <CardDescription>
              Atomic internal wallet transfer with idempotency protection and double-entry ledger
              recording.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
              <div className="space-y-1.5">
                <Label htmlFor="recipient">Recipient Wallet Reference</Label>
                <Input id="recipient" placeholder="KP-..." {...register("recipient")} />
                {errors.recipient && <p className="text-xs text-red-600">{errors.recipient.message}</p>}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="amountNaira">Amount (NGN)</Label>
                <Input
                  id="amountNaira"
                  type="number"
                  placeholder="2500"
                  {...register("amountNaira", { valueAsNumber: true })}
                />
                {errors.amountNaira && (
                  <p className="text-xs text-red-600">{errors.amountNaira.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="narration">Narration (Optional)</Label>
                <Input id="narration" placeholder="Payment reference note" {...register("narration")} />
                {errors.narration && <p className="text-xs text-red-600">{errors.narration.message}</p>}
              </div>

              {errorMsg && (
                <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                  {errorMsg}
                </p>
              )}

              {notice && (
                <p className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800">
                  {notice}
                </p>
              )}

              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  "Send Transfer"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <QrCode className="h-5 w-5 text-brand-purple dark:text-purple-300" />
              QR Payments
            </CardTitle>
            <CardDescription>Scan-to-pay merchant checkout.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-slate-600 dark:text-slate-300">
            QR camera scanning and dynamic merchant QR verification will activate when merchant
            collection endpoints are connected.
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
