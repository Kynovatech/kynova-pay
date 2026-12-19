import { NextResponse } from "next/server";
import { appConfig } from "@/config/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { loginSchema } from "@/schemas/auth";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = loginSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid login credentials." },
      { status: 400 }
    );
  }

  if (appConfig.isDemoMode && !appConfig.supabase.isConfigured) {
    return NextResponse.json({
      mode: "demo",
      message: `Credentials validated for ${parsed.data.identifier}.`,
    });
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase environment variables are not configured on the server." },
      { status: 503 }
    );
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.identifier.trim().toLowerCase(),
    password: parsed.data.password,
  });

  if (error || !data.user) {
    return NextResponse.json(
      { error: error?.message ?? "Invalid email or password." },
      { status: 401 }
    );
  }

  const first = String(data.user.user_metadata?.first_name ?? "");
  const last = String(data.user.user_metadata?.last_name ?? "");
  const fullName = `${first} ${last}`.trim() || data.user.email?.split("@")[0] || "Customer";

  return NextResponse.json({
    mode: "live",
    user: {
      id: data.user.id,
      email: data.user.email,
      fullName,
    },
    message: "Signed in successfully.",
  });
}
