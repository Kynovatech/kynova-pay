const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabasePublishableKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  "";

const resolvedAppUrl =
  process.env.NEXT_PUBLIC_APP_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const appConfig = {
  appName: process.env.NEXT_PUBLIC_APP_NAME ?? "Kynova Pay",
  appUrl: resolvedAppUrl,
  appEnv: process.env.NEXT_PUBLIC_APP_ENV ?? "production",
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL ?? "/api/v1",
  isDemoMode: process.env.NEXT_PUBLIC_DEMO_MODE === "true",
  supabase: {
    url: supabaseUrl,
    publishableKey: supabasePublishableKey,
    anonKey: supabasePublishableKey,
    isConfigured: Boolean(supabaseUrl && supabasePublishableKey),
  },
  features: {
    campusModule: (process.env.NEXT_PUBLIC_ENABLE_CAMPUS_MODULE ?? "true") === "true",
    merchantModule: (process.env.NEXT_PUBLIC_ENABLE_MERCHANT_MODULE ?? "true") === "true",
  },
} as const;

/**
 * Server-only helper to read SUPABASE_SECRET_KEY (with legacy fallback).
 * Throws if invoked in a browser environment.
 */
export function getSupabaseServerSecretKey(): string {
  if (typeof window !== "undefined") {
    throw new Error("SECURITY: SUPABASE_SECRET_KEY cannot be accessed in browser code.");
  }
  return process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
}

/**
 * Validates required Supabase environment variables without logging secret values.
 */
export function validateSupabaseEnv(): {
  valid: boolean;
  missing: string[];
} {
  const missing: string[] = [];
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    missing.push("NEXT_PUBLIC_SUPABASE_URL");
  }
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY &&
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    missing.push("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY");
  }
  if (typeof window === "undefined") {
    if (!process.env.SUPABASE_SECRET_KEY && !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      missing.push("SUPABASE_SECRET_KEY");
    }
  }
  return { valid: missing.length === 0, missing };
}
