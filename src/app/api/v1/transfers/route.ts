import { NextResponse } from "next/server";
import { appConfig } from "@/config/env";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { createSupabaseAdminClient, createSupabaseServerClient } from "@/lib/supabase/server";
import { sendPaymentSchema } from "@/schemas/wallet";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = sendPaymentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid transfer request." },
      { status: 400 }
    );
  }

  if (!appConfig.supabase.isConfigured) {
    return NextResponse.json(
      {
        error:
          "Live transfers require configured Supabase credentials and an active authenticated wallet.",
      },
      { status: 503 }
    );
  }

  const supabase = await createSupabaseServerClient();
  const admin = createSupabaseAdminClient();
  if (!supabase || !admin) {
    return NextResponse.json({ error: "Service unavailable" }, { status: 503 });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!checkRateLimit(`trf:${user.id}`, 15, 60_000)) {
    return NextResponse.json({ error: "Rate limit exceeded. Try again shortly." }, { status: 429 });
  }

  const idempotencyKey =
    request.headers.get("x-idempotency-key") ?? `trf-${crypto.randomUUID()}`;
  const amountMinor = Math.round(parsed.data.amountNaira * 100);

  const rpc = admin.rpc as unknown as (
    fn: string,
    args: Record<string, unknown>
  ) => Promise<{ data: string | null; error: { message: string } | null }>;

  const { data: transactionId, error } = await rpc("execute_internal_transfer", {
    p_sender_user_id: user.id,
    p_recipient_account_ref: parsed.data.recipient,
    p_amount_minor: amountMinor,
    p_fee_minor: 0,
    p_narration: parsed.data.narration ?? "Kynova internal transfer",
    p_idempotency_key: idempotencyKey,
  });

  if (error || !transactionId) {
    return NextResponse.json(
      { error: error?.message ?? "Transfer could not be completed." },
      { status: 400 }
    );
  }

  return NextResponse.json({ status: "SUCCESSFUL", transactionId }, { status: 201 });
}
