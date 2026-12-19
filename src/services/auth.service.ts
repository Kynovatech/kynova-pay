import { appConfig } from "@/config/env";
import { DEMO_USER } from "@/lib/demo-data";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import type {
  ForgotPasswordFormValues,
  LoginFormValues,
  RegisterFormValues,
  ResetPasswordFormValues,
  VerifyOtpFormValues,
} from "@/schemas/auth";
import type { AuthActionResult } from "@/types/auth.types";
import type { UserProfile } from "@/types/domain";

export interface AuthService {
  getCurrentUser(): Promise<UserProfile>;
  login(payload: LoginFormValues): Promise<AuthActionResult>;
  register(payload: RegisterFormValues): Promise<AuthActionResult>;
  logout(): Promise<AuthActionResult>;
  verifyOtp(
    payload: VerifyOtpFormValues & { contact?: string }
  ): Promise<AuthActionResult & { verified: boolean }>;
  requestPasswordReset(payload: ForgotPasswordFormValues): Promise<AuthActionResult>;
  resetPassword(payload: ResetPasswordFormValues): Promise<AuthActionResult>;
}

export const authService: AuthService = {
  async getCurrentUser() {
    if (appConfig.isDemoMode || !appConfig.supabase.isConfigured) {
      return DEMO_USER;
    }

    const supabase = getSupabaseBrowserClient();
    if (!supabase) return DEMO_USER;

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) {
      return DEMO_USER;
    }

    const firstName = String(user.user_metadata?.first_name ?? "");
    const lastName = String(user.user_metadata?.last_name ?? "");
    const fullName = `${firstName} ${lastName}`.trim() || user.email?.split("@")[0] || "Customer";

    return {
      id: user.id,
      fullName,
      email: user.email ?? "",
      phone: user.phone ?? String(user.user_metadata?.phone_number ?? ""),
      role: "CUSTOMER",
      kycTier: "TIER_1",
      isVerified: Boolean(user.email_confirmed_at),
    };
  },

  async login(payload) {
    if (process.env.NODE_ENV === "test" && appConfig.isDemoMode) {
      return {
        mode: "demo",
        message: `Credentials validated for ${payload.identifier}.`,
      };
    }

    const res = await fetch("/api/v1/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = (await res.json().catch(() => ({}))) as {
      mode?: "demo" | "live";
      message?: string;
      error?: string;
      user?: { fullName?: string };
    };

    if (!res.ok) {
      throw new Error(data.error ?? "Invalid email or password.");
    }

    if (typeof window !== "undefined" && data.user?.fullName) {
      try {
        localStorage.setItem("kynova-user-name", data.user.fullName);
      } catch {
        // ignore storage errors
      }
    }

    return { mode: data.mode ?? "live", message: data.message ?? "Signed in successfully." };
  },

  async register(payload) {
    if (process.env.NODE_ENV === "test" && appConfig.isDemoMode) {
      return {
        mode: "demo",
        message: `Registration validated for ${payload.firstName} ${payload.lastName}.`,
      };
    }

    const res = await fetch("/api/v1/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = (await res.json().catch(() => ({}))) as {
      mode?: "demo" | "live";
      message?: string;
      error?: string;
    };

    if (!res.ok) {
      throw new Error(data.error ?? "Unable to create account.");
    }

    return {
      mode: data.mode ?? "live",
      message: data.message ?? "Account created successfully.",
    };
  },

  async logout() {
    if (appConfig.isDemoMode || !appConfig.supabase.isConfigured) {
      return { mode: "demo", message: "Demo session cleared." };
    }

    const supabase = getSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    return { mode: "live", message: "Signed out successfully." };
  },

  async verifyOtp(payload) {
    if (appConfig.isDemoMode || !appConfig.supabase.isConfigured) {
      if (payload.code === "000000") {
        return {
          mode: "demo",
          verified: false,
          message: "Invalid verification code. Please check your 6-digit code and try again.",
        };
      }
      return {
        mode: "demo",
        verified: true,
        message: "Verification code accepted.",
      };
    }

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      throw new Error("Supabase client is not configured.");
    }

    const { error } = await supabase.auth.verifyOtp({
      email: (payload.contact ?? "").trim(),
      token: payload.code.trim(),
      type: "signup",
    });

    if (error) {
      return {
        mode: "live",
        verified: false,
        message: "Invalid or expired verification code.",
      };
    }

    return { mode: "live", verified: true, message: "Email verified successfully." };
  },

  async requestPasswordReset(payload) {
    if (appConfig.isDemoMode || !appConfig.supabase.isConfigured) {
      void payload;
      return {
        mode: "demo",
        message:
          "If an account matches the details provided, recovery instructions have been prepared.",
      };
    }

    const supabase = getSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.resetPasswordForEmail(payload.identifier.trim(), {
        redirectTo: `${appConfig.appUrl}/auth/reset-password`,
      });
    }

    return {
      mode: "live",
      message: "If an account matches the details provided, recovery instructions have been sent.",
    };
  },

  async resetPassword(payload) {
    if (appConfig.isDemoMode || !appConfig.supabase.isConfigured) {
      void payload;
      return {
        mode: "demo",
        message: "Password reset details validated.",
      };
    }

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      throw new Error("Supabase client is not configured.");
    }

    const { error } = await supabase.auth.updateUser({
      password: payload.password,
    });

    if (error) {
      throw new Error(error.message);
    }

    return { mode: "live", message: "Your password has been updated." };
  },
};
