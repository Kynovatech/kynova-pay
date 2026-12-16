import { cache } from "react";
import { appConfig } from "@/config/env";
import { DEMO_USER } from "@/lib/demo-data";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { CustomerProfileRecord } from "@/types/auth.types";

const DEMO_PROFILE: CustomerProfileRecord = {
  id: DEMO_USER.id,
  firstName: "Ibrahim",
  lastName: "Musa",
  displayName: DEMO_USER.fullName,
  phoneNumber: DEMO_USER.phone,
  avatarUrl: null,
  kycTier: DEMO_USER.kycTier,
  onboardingCompleted: true,
  preferredTheme: "system",
  isDemo: true,
};

/**
 * Fetches the authenticated customer's profile on the server (deduplicated per request).
 * Falls back cleanly to DEMO_PROFILE when Supabase is not configured or in demo mode.
 */
export const getServerCustomerProfile = cache(async (): Promise<CustomerProfileRecord> => {
  if (appConfig.isDemoMode || !appConfig.supabase.isConfigured) {
    return DEMO_PROFILE;
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return DEMO_PROFILE;
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return DEMO_PROFILE;
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select(
      "id, first_name, last_name, display_name, phone_number, avatar_url, kyc_tier, onboarding_completed, preferred_theme"
    )
    .eq("id", user.id)
    .single();

  if (!profile) {
    const first = String(user.user_metadata?.first_name ?? "Customer");
    const last = String(user.user_metadata?.last_name ?? "");
    return {
      id: user.id,
      firstName: first,
      lastName: last,
      displayName: `${first} ${last}`.trim(),
      phoneNumber: user.phone ?? null,
      avatarUrl: null,
      kycTier: "TIER_1",
      onboardingCompleted: false,
      preferredTheme: "system",
      isDemo: false,
    };
  }

  return {
    id: profile.id,
    firstName: profile.first_name,
    lastName: profile.last_name,
    displayName: profile.display_name ?? `${profile.first_name} ${profile.last_name}`.trim(),
    phoneNumber: profile.phone_number,
    avatarUrl: profile.avatar_url,
    kycTier: profile.kyc_tier,
    onboardingCompleted: profile.onboarding_completed,
    preferredTheme: profile.preferred_theme,
    isDemo: false,
  };
});
