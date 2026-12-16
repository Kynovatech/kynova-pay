"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { KynovaMark } from "@/components/brand/kynova-mark";
import { FadeIn } from "@/components/motion/primitives";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { KYNOVA_SPRING } from "@/config/motion";
import { registerSchema, type RegisterFormValues } from "@/schemas/auth";
import { authService } from "@/services/auth.service";

export default function RegisterPage() {
  const router = useRouter();
  const [registeredUser, setRegisteredUser] = useState<{ fullName: string; email: string } | null>(
    null
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
    defaultValues: { acceptTerms: false },
  });

  const passwordValue = watch("password", "");

  useEffect(() => {
    if (!registeredUser) return;
    const timer = setTimeout(() => {
      router.push("/auth/login?registered=1");
    }, 1800);
    return () => clearTimeout(timer);
  }, [registeredUser, router]);

  async function onSubmit(values: RegisterFormValues) {
    setErrorMsg(null);
    const fullName = `${values.firstName.trim()} ${values.lastName.trim()}`.trim();

    try {
      await authService.register(values);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Could not complete registration. Please try again."
      );
      return;
    }

    try {
      localStorage.setItem("kynova-user-name", fullName);
      localStorage.setItem("kynova-user-email", values.email.trim());
    } catch {
      // ignore storage errors
    }

    setRegisteredUser({ fullName, email: values.email.trim() });
  }

  return (
    <FadeIn className="w-full max-w-md">
      <AnimatePresence mode="wait">
        {registeredUser ? (
          <motion.div
            key="register-success"
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={KYNOVA_SPRING.gentle}
          >
            <Card className="overflow-hidden border-purple-500/25 shadow-xl">
              <CardContent className="flex flex-col items-center p-8 text-center">
                <motion.div
                  initial={{ scale: 0.5, rotate: -12 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={KYNOVA_SPRING.snappy}
                  className="relative mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1E103D] via-[#120A26] to-[#0B0719] shadow-lg ring-1 ring-brand-gold/40"
                >
                  <KynovaMark mode="live" size="md" />
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, ...KYNOVA_SPRING.snappy }}
                    className="absolute -right-2 -bottom-2 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-white shadow-md ring-2 ring-white dark:ring-surface"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                  </motion.span>
                </motion.div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Registration Successful
                </span>

                <h2 className="mt-4 text-2xl font-bold tracking-tight text-brand-navy dark:text-white">
                  Welcome, {registeredUser.fullName}!
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Your Kynova Pay account has been created successfully. Redirecting you to sign in
                  and open your dashboard...
                </p>

                <Link href="/auth/login?registered=1" className="mt-6 w-full">
                  <Button className="w-full gap-2">
                    Continue to Login
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div key="register-form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Create your Kynova Pay account</CardTitle>
                <CardDescription>
                  Register with your details to sign in and access your Kynova Pay dashboard.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="firstName">First name</Label>
                      <Input id="firstName" placeholder="Ibrahim" {...register("firstName")} />
                      {errors.firstName && (
                        <p className="text-xs text-red-600">{errors.firstName.message}</p>
                      )}
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="lastName">Last name</Label>
                      <Input id="lastName" placeholder="Musa" {...register("lastName")} />
                      {errors.lastName && (
                        <p className="text-xs text-red-600">{errors.lastName.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="email">Email address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="kynova@gmail.com"
                      {...register("email")}
                    />
                    {errors.email && <p className="text-xs text-red-600">{errors.email.message}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="phone">Phone number (Nigeria or International)</Label>
                    <Input
                      id="phone"
                      placeholder="08012345678 or +2348012345678"
                      {...register("phone")}
                    />
                    {errors.phone && <p className="text-xs text-red-600">{errors.phone.message}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="password">Password</Label>
                    <PasswordInput
                      id="password"
                      placeholder="Create a strong password"
                      showStrength
                      valueForStrength={passwordValue}
                      {...register("password")}
                    />
                    {errors.password && (
                      <p className="text-xs text-red-600">{errors.password.message}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="confirmPassword">Confirm password</Label>
                    <PasswordInput
                      id="confirmPassword"
                      placeholder="Re-enter password"
                      {...register("confirmPassword")}
                    />
                    {errors.confirmPassword && (
                      <p className="text-xs text-red-600">{errors.confirmPassword.message}</p>
                    )}
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300">
                    <input
                      type="checkbox"
                      className="mt-0.5 rounded border-slate-300"
                      {...register("acceptTerms")}
                    />
                    <span>
                      I agree to the{" "}
                      <Link href="/terms" className="font-medium text-brand-purple underline dark:text-purple-300">
                        Terms of Service
                      </Link>{" "}
                      and{" "}
                      <Link href="/privacy" className="font-medium text-brand-purple underline dark:text-purple-300">
                        Privacy Policy
                      </Link>
                      .
                    </span>
                  </label>
                  {errors.acceptTerms && (
                    <p className="text-xs text-red-600">{errors.acceptTerms.message}</p>
                  )}

                  {errorMsg && (
                    <p
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Creating Account...
                      </>
                    ) : (
                      "Create Account"
                    )}
                  </Button>
                </form>

                <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
                  Already have an account?{" "}
                  <Link
                    href="/auth/login"
                    className="font-semibold text-brand-purple hover:underline dark:text-purple-300"
                  >
                    Sign in
                  </Link>
                </p>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </FadeIn>
  );
}
