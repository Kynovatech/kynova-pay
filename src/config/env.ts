const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const appConfig = {
  appName: process.env.NEXT_PUBLIC_APP_NAME ?? "Kynova Pay",
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  appEnv: process.env.NEXT_PUBLIC_APP_ENV ?? "development",
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api/v1",
  isDemoMode: (process.env.NEXT_PUBLIC_DEMO_MODE ?? "true") === "true",
  supabase: {
    url: supabaseUrl,
    anonKey: supabaseAnonKey,
    isConfigured: Boolean(supabaseUrl && supabaseAnonKey),
  },
  features: {
    campusModule: (process.env.NEXT_PUBLIC_ENABLE_CAMPUS_MODULE ?? "true") === "true",
    merchantModule: (process.env.NEXT_PUBLIC_ENABLE_MERCHANT_MODULE ?? "true") === "true",
  },
} as const;
