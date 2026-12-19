import { NextResponse } from "next/server";
import { appConfig } from "@/config/env";
import { createSupabaseAdminClient, createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET() {
  if (!appConfig.supabase.isConfigured) {
    return NextResponse.json({ error: "Supabase is not configured." }, { status: 503 });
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

  const { data: snap } = await supabase
    .from("wallet_balance_snapshots")
    .select("available_minor, pending_minor, updated_at")
    .eq("wallet_id", wallet.id)
    .single();

  return NextResponse.json({
    mode: "live",
    wallet: {
      id: wallet.id,
      currency: wallet.currency,
      availableBalanceKobo: snap?.available_minor ?? 0,
      pendingBalanceKobo: snap?.pending_minor ?? 0,
      accountReference: wallet.account_reference,
      status: wallet.status,
      updatedAt: snap?.updated_at ?? wallet.updated_at,
    },
  });
}
