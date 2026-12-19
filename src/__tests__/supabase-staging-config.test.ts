// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import { getSupabaseServerSecretKey, validateSupabaseEnv } from "@/config/env";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

describe("Stage 06C Supabase Staging Env & Key Validation", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("reports missing required Supabase staging keys without exposing secret values", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "");
    vi.stubEnv("SUPABASE_SECRET_KEY", "");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "");

    const check = validateSupabaseEnv();
    expect(check.valid).toBe(false);
    expect(check.missing).toContain("NEXT_PUBLIC_SUPABASE_URL");
    expect(check.missing).toContain("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY");
  });

  it("supports new publishable and secret key format", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://staging-example.supabase.co");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "sb_publishable_test_key");
    vi.stubEnv("SUPABASE_SECRET_KEY", "sb_secret_test_key");

    const check = validateSupabaseEnv();
    expect(check.valid).toBe(true);
    expect(check.missing).toHaveLength(0);
    expect(getSupabaseServerSecretKey()).toBe("sb_secret_test_key");
  });

  it("blocks server secret key access in browser context", () => {
    vi.stubGlobal("window", {});
    expect(() => getSupabaseServerSecretKey()).toThrow(/SECURITY/);
    expect(() => createSupabaseAdminClient()).toThrow(/SECURITY/);
    vi.unstubAllGlobals();
  });
});
