import { cache } from "react";
import { appConfig } from "@/config/env";
import { DEMO_WALLET } from "@/lib/demo-data";
import { createSupabaseAdminClient, createSupabaseServerClient } from "@/lib/supabase/server";
import type { WalletAccount } from "@/types/domain";

/**
 * Retrieves (and provisions if missing) the authenticated customer's NGN wallet
 * and authoritative balance snapshot from Supabase SSR.
 */
export const getServerCustomerWallet = cache(async (): Promise<WalletAccount> => {
  if (appConfig.isDemoMode || !appConfig.supabase.isConfigured) {
    return DEMO_WALLET;
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return DEMO_WALLET;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return DEMO_WALLET;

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

  if (!wallet) return DEMO_WALLET;

  const { data: snap } = await supabase
    .from("wallet_balance_snapshots")
    .select("available_minor, pending_minor, updated_at")
    .eq("wallet_id", wallet.id)
    .single();

  return {
    id: wallet.id,
    currency: "NGN",
    availableBalanceKobo: snap?.available_minor ?? 0,
    pendingBalanceKobo: snap?.pending_minor ?? 0,
    accountReference: wallet.account_reference,
    status: wallet.status === "ACTIVE" ? "ACTIVE" : "FROZEN",
    updatedAt: snap?.updated_at ?? wallet.updated_at,
  };
});
