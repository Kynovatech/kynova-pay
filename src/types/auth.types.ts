export type AuthMode = "demo" | "live";

export interface AuthActionResult {
  mode: AuthMode;
  message: string;
}

export interface CustomerProfileRecord {
  id: string;
  firstName: string;
  lastName: string;
  displayName: string;
  phoneNumber: string | null;
  avatarUrl: string | null;
  kycTier: "TIER_1" | "TIER_2" | "TIER_3";
  onboardingCompleted: boolean;
  preferredTheme: "light" | "dark" | "system";
  isDemo: boolean;
}
