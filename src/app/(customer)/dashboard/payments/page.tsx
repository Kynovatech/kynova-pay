"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBanner } from "@/components/ui/demo-banner";
import { Input, Label } from "@/components/ui/input";
import { sendPaymentSchema, type SendPaymentFormValues } from "@/schemas/wallet";

export default function PaymentsPage() {
  const [notice, setNotice] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SendPaymentFormValues>({
    resolver: zodResolver(sendPaymentSchema),
  });

  function onSubmit(values: SendPaymentFormValues) {
    setNotice(
      `Payment of ₦${values.amountNaira.toLocaleString()} to "${values.recipient}" validated. Connect the backend ledger to complete live settlement.`
    );
  }

  return (
    <div className="space-y-6">
      <DemoBanner />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Send Payment</CardTitle>
            <CardDescription>
              Pay a Kynova user, merchant reference, or QR tag with idempotent protection.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
              <div className="space-y-1.5">
                <Label htmlFor="recipient">Recipient Reference / Tag</Label>
                <Input id="recipient" placeholder="@merchant or KP-..." {...register("recipient")} />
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

              {notice && (
                <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                  {notice}
                </p>
              )}

              <Button type="submit">Review Payment</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <QrCode className="h-5 w-5 text-brand-purple" />
              QR Payments
            </CardTitle>
            <CardDescription>Scan-to-pay merchant checkout.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-slate-600">
            QR camera scanning and dynamic merchant QR verification will activate when Kynova
            Payments backend endpoints are connected.
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
