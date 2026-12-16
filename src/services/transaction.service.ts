import { appConfig } from "@/config/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { TransactionRecord } from "@/types/domain";

export const transactionService = {
  async listCustomerTransactions(): Promise<{ items: TransactionRecord[]; isDemo: boolean }> {
    if (!appConfig.supabase.isConfigured) {
      return { items: [], isDemo: false };
    }

    const supabase = await createSupabaseServerClient();
    if (!supabase) {
      return { items: [], isDemo: false };
    }

    const { data, error } = await supabase
      .from("transactions")
      .select(
        "id, reference, type, direction, amount_minor, fee_minor, status, counterparty, description, created_at"
      )
      .order("created_at", { ascending: false })
      .limit(20);

    if (error || !data) {
      return { items: [], isDemo: false };
    }

    return {
      isDemo: false,
      items: data.map((row) => ({
        id: row.id,
        reference: row.reference,
        type:
          row.type === "PEER_TRANSFER" || row.type === "REVERSAL"
            ? row.direction === "CREDIT"
              ? "TRANSFER_IN"
              : "TRANSFER_OUT"
            : row.type,
        direction: row.direction,
        amountKobo: row.amount_minor,
        feeKobo: row.fee_minor,
        status: row.status,
        counterparty: row.counterparty,
        description: row.description,
        createdAt: row.created_at,
      })),
    };
  },
};
