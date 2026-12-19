import { NextResponse } from "next/server";
import { appConfig } from "@/config/env";
import { createSupabaseAdminClient, createSupabaseServerClient } from "@/lib/supabase/server";
import { registerSchema } from "@/schemas/auth";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = registerSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid registration data." },
      { status: 400 }
    );
  }

  if (appConfig.isDemoMode && !appConfig.supabase.isConfigured) {
    return NextResponse.json({
      mode: "demo",
      message: `Registration validated for ${parsed.data.firstName} ${parsed.data.lastName}.`,
    });
  }

  const email = parsed.data.email.trim().toLowerCase();
  const firstName = parsed.data.firstName.trim();
  const lastName = parsed.data.lastName.trim();
  const phone = parsed.data.phone.trim();

  const admin = createSupabaseAdminClient();
  if (admin) {
    const { data, error } = await admin.auth.admin.createUser({
      email,
      password: parsed.data.password,
      email_confirm: true,
      user_metadata: {
        first_name: firstName,
        last_name: lastName,
        phone_number: phone,
      },
    });

    if (error || !data.user) {
      return NextResponse.json(
        { error: error?.message ?? "Unable to create account." },
        { status: 400 }
      );
    }

    // Provision NGN wallet + ledger account + ₦0.00 snapshot immediately
    await (admin.rpc as unknown as (fn: string, args: Record<string, unknown>) => Promise<unknown>)(
      "provision_customer_wallet",
      { p_user_id: data.user.id, p_currency: "NGN" }
    );

    return NextResponse.json(
      {
        mode: "live",
        userId: data.user.id,
        message: "Account created successfully. You can now sign in to your dashboard.",
      },
      { status: 201 }
    );
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase environment variables are not configured on the server." },
      { status: 503 }
    );
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password: parsed.data.password,
    options: {
      emailRedirectTo: `${appConfig.appUrl}/auth/verify`,
      data: {
        first_name: firstName,
        last_name: lastName,
        phone_number: phone,
      },
    },
  });

  if (error || !data.user) {
    return NextResponse.json(
      { error: error?.message ?? "Unable to register user." },
      { status: 400 }
    );
  }

  return NextResponse.json(
    {
      mode: "live",
      userId: data.user.id,
      message: "Account created. Please check your email if confirmation is required.",
    },
    { status: 201 }
  );
}
