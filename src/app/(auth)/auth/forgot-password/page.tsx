"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { FadeIn } from "@/components/motion/primitives";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import { forgotPasswordSchema, type ForgotPasswordFormValues } from "@/schemas/auth";
import { authService } from "@/services/auth.service";

export default function ForgotPasswordPage() {
  const [notice, setNotice] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  async function onSubmit(values: ForgotPasswordFormValues) {
    const res = await authService.requestPasswordReset(values);
    setNotice(res.message);
  }

  return (
    <FadeIn className="w-full max-w-md">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Reset your password</CardTitle>
          <CardDescription>
            Enter your registered email address or phone number to begin account recovery.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div className="space-y-1.5">
              <Label htmlFor="identifier">Email or phone number</Label>
              <Input
                id="identifier"
                placeholder="kynova@gmail.com or 08012345678"
                {...register("identifier")}
              />
              {errors.identifier && (
                <p className="text-xs text-red-600">{errors.identifier.message}</p>
              )}
            </div>

            {notice && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                <p>{notice}</p>
                <Link
                  href="/auth/reset-password"
                  className="mt-2 inline-block font-semibold text-brand-purple underline"
                >
                  Continue to Set New Password →
                </Link>
              </div>
            )}

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                "Continue Recovery"
              )}
            </Button>
          </form>
          <p className="mt-6 text-center text-sm">
            <Link href="/auth/login" className="font-semibold text-brand-purple hover:underline">
              Back to Sign In
            </Link>
          </p>
        </CardContent>
      </Card>
    </FadeIn>
  );
}
