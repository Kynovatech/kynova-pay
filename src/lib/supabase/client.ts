import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { appConfig } from "@/config/env";
import type { Database } from "@/types/database.types";

let browserClient: SupabaseClient<Database> | null = null;

/**
 * Returns a singleton Supabase browser client using public publishable credentials.
 * Returns null if Supabase environment variables are not configured yet.
 */
export function getSupabaseBrowserClient(): SupabaseClient<Database> | null {
  if (!appConfig.supabase.isConfigured) {
    return null;
  }

  if (!browserClient) {
    browserClient = createBrowserClient<Database>(
      appConfig.supabase.url,
      appConfig.supabase.publishableKey
    );
  }

  return browserClient;
}
