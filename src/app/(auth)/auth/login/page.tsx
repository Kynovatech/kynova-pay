"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { KynovaLoader } from "@/components/brand/kynova-loader";
import { FadeIn } from "@/components/motion/primitives";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { KYNOVA_SPRING } from "@/config/motion";
import { loginSchema, type LoginFormValues } from "@/schemas/auth";
import { authService } from "@/services/auth.service";

export default function LoginPage() {
  const router = useRouter();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [transitioning, setTransitioning] = useState(false);

  const justRegistered = useSyncExternalStore(
    () => () => undefined,
    () => new URLSearchParams(window.location.search).get("registered") === "1",
    () => false
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { rememberDevice: false },
  });

  async function onSubmit(values: LoginFormValues) {
    setErrorMsg(null);
    try {
      await authService.login(values);

      try {
        const existingName = localStorage.getItem("kynova-user-name");
        if (!existingName) {
          const derived = values.identifier.includes("@")
            ? values.identifier.split("@")[0]
            : values.identifier;
          localStorage.setItem("kynova-user-name", derived);
        }
      } catch {
        // ignore storage errors
      }

      setTransitioning(true);
      setTimeout(() => {
        router.push("/dashboard");
      }, 1500);
    } catch {
      setErrorMsg("We could not sign you in with those credentials. Please check and try again.");
    }
  }

  return (
    <FadeIn className="w-full max-w-md">
      <AnimatePresence mode="wait">
        {transitioning ? (
          <motion.div
            key="login-k-loader"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={KYNOVA_SPRING.gentle}
          >
            <Card className="border-purple-500/25 shadow-xl">
              <CardContent className="p-6">
                <KynovaLoader
                  label="Signing you in..."
                  sublabel="Opening your Kynova Pay dashboard"
                  size="xl"
                />
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div key="login-form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Sign in to Kynova Pay</CardTitle>
                <CardDescription>
                  Use your registered email address or phone number to continue.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {justRegistered && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-4 flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-medium text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>
                      Registration successful! Sign in below to access your dashboard.
                    </span>
                  </motion.div>
                )}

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

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="password">Password</Label>
                      <Link
                        href="/auth/forgot-password"
                        className="text-xs font-medium text-brand-purple hover:underline dark:text-purple-300"
                      >
                        Forgot password?
                      </Link>
                    </div>
                    <PasswordInput id="password" placeholder="••••••••" {...register("password")} />
                    {errors.password && (
                      <p className="text-xs text-red-600">{errors.password.message}</p>
                    )}
                  </div>

                  <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                    <input
                      type="checkbox"
                      className="rounded border-slate-300"
                      {...register("rememberDevice")}
                    />
                    <span>Remember this trusted device</span>
                  </label>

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
                        Signing in...
                      </>
                    ) : (
                      "Sign In"
                    )}
                  </Button>
                </form>

                <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
                  New to Kynova Pay?{" "}
                  <Link
                    href="/auth/register"
                    className="font-semibold text-brand-purple hover:underline dark:text-purple-300"
                  >
                    Create an account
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
