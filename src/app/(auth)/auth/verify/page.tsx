"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ClipboardEvent, type KeyboardEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";
import { FadeIn } from "@/components/motion/primitives";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { authService } from "@/services/auth.service";

const OTP_LENGTH = 6;

export default function VerifyPage() {
  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [countdown, setCountdown] = useState(60);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  function handleChange(index: number, value: string) {
    const clean = value.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[index] = clean;
    setDigits(next);
    setError(null);
    if (clean && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(index: number, e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  function handlePaste(e: ClipboardEvent<HTMLInputElement>) {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
    if (!pasted) return;
    const next = Array(OTP_LENGTH).fill("");
    pasted.split("").forEach((char, idx) => {
      next[idx] = char;
    });
    setDigits(next);
    setError(null);
    const focusIdx = Math.min(pasted.length, OTP_LENGTH - 1);
    inputRefs.current[focusIdx]?.focus();
  }

  async function handleVerify() {
    const code = digits.join("");
    if (code.length !== OTP_LENGTH) {
      setError("Please enter all 6 digits.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const res = await authService.verifyOtp({ code });
      if (!res.verified) {
        setError(res.message);
      } else {
        setSuccessMsg(res.message);
      }
    } finally {
      setSubmitting(false);
    }
  }

  function handleResend() {
    setCountdown(60);
    setError(null);
  }

  return (
    <FadeIn className="w-full max-w-md">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Verify your contact</CardTitle>
          <CardDescription>
            Enter the 6-digit verification code sent to your email or phone number.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {successMsg ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center"
            >
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
              <p className="text-sm font-medium text-emerald-950">{successMsg}</p>
              <div className="flex flex-col gap-2 pt-1">
                <Link href="/auth/success">
                  <Button className="w-full">Continue</Button>
                </Link>
              </div>
            </motion.div>
          ) : (
            <>
              <div className="flex justify-between gap-2" role="group" aria-label="6-digit OTP input">
                {digits.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => {
                      inputRefs.current[idx] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    aria-label={`Digit ${idx + 1}`}
                    value={digit}
                    onChange={(e) => handleChange(idx, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(idx, e)}
                    onPaste={handlePaste}
                    className="h-12 w-11 rounded-xl border border-slate-300 bg-white text-center font-mono text-lg font-bold text-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple sm:h-13 sm:w-12"
                  />
                ))}
              </div>

              {error && (
                <p role="alert" className="text-center text-xs text-red-600">
                  {error}
                </p>
              )}

              <Button
                type="button"
                onClick={handleVerify}
                className="w-full"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  "Verify Code"
                )}
              </Button>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                <button
                  type="button"
                  disabled={countdown > 0}
                  onClick={handleResend}
                  className="font-semibold text-brand-purple disabled:text-slate-400 cursor-pointer disabled:cursor-not-allowed"
                >
                  {countdown > 0 ? `Resend available in ${countdown}s` : "Resend code"}
                </button>
                <Link href="/auth/register" className="hover:underline">
                  Change email or phone
                </Link>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </FadeIn>
  );
}
