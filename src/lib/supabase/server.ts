import { createServerClient } from "@supabase/ssr";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { appConfig, getSupabaseServerSecretKey } from "@/config/env";
import type { Database } from "@/types/database.types";

/**
 * Creates a request-scoped Supabase SSR client using Next.js cookies.
 * Returns null if Supabase is not configured.
 */
export async function createSupabaseServerClient(): Promise<SupabaseClient<Database> | null> {
  if (!appConfig.supabase.isConfigured) {
    return null;
  }

  const cookieStore = await cookies();

  return createServerClient<Database>(
    appConfig.supabase.url,
    appConfig.supabase.publishableKey,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
            });
          } catch {
            // Called from a Server Component where cookie mutation is handled by middleware.
          }
        },
      },
    }
  );
}

/**
 * Server-only privileged Supabase client using SUPABASE_SECRET_KEY.
 * NEVER import or call from browser/client components.
 */
export function createSupabaseAdminClient(): SupabaseClient<Database> | null {
  if (typeof window !== "undefined") {
    throw new Error("SECURITY: createSupabaseAdminClient cannot be called in the browser.");
  }

  const secretKey = getSupabaseServerSecretKey();
  if (!appConfig.supabase.url || !secretKey) {
    return null;
  }

  return createClient<Database>(appConfig.supabase.url, secretKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
