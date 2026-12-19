import { NextResponse } from "next/server";
import { appConfig } from "@/config/env";
import { DEMO_WALLET } from "@/lib/demo-data";
import { createSupabaseAdminClient, createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET() {
  if (!appConfig.supabase.isConfigured) {
    return NextResponse.json({
      mode: "demo",
      wallet: DEMO_WALLET,
    });
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: "Service unavailable" }, { status: 503 });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const admin = createSupabaseAdminClient();
  if (admin) {
    await (admin.rpc as unknown as (fn: string, args: Record<string, unknown>) => Promise<unknown>)(
      "provision_customer_wallet",
      { p_user_id: user.id, p_currency: "NGN" }
    );
  }

  const { data: wallet } = await supabase
    .from("wallets")
    .select("id, currency, account_reference, status, updated_at")
    .eq("user_id", user.id)
    .eq("currency", "NGN")
    .single();

  if (!wallet) {
    return NextResponse.json({ error: "Wallet not found" }, { status: 404 });
  }

  return NextResponse.json({
    mode: "live",
    wallet: {
      id: wallet.id,
      currency: wallet.currency,
      accountReference: wallet.account_reference,
      status: wallet.status,
      updatedAt: wallet.updated_at,
    },
  });
}
