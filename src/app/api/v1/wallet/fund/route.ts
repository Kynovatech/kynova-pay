import { NextResponse } from "next/server";
import { appConfig } from "@/config/env";
import { getPaymentGatewayAdapter } from "@/lib/payments/provider.adapter";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { createSupabaseAdminClient, createSupabaseServerClient } from "@/lib/supabase/server";
import { fundWalletSchema } from "@/schemas/wallet";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = fundWalletSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid funding request." },
      { status: 400 }
    );
  }

  const idempotencyKey =
    request.headers.get("x-idempotency-key") ?? `fnd-${crypto.randomUUID()}`;
  const amountMinor = Math.round(parsed.data.amountNaira * 100);

  if (!appConfig.supabase.isConfigured) {
    const adapter = getPaymentGatewayAdapter();
    const pendingRef = `KYN-FND-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    const init = await adapter.initializeFunding({
      reference: pendingRef,
      amountMinor,
      currency: "NGN",
      customerEmail: "customer@kynovapay.local",
      channel: parsed.data.channel,
      callbackUrl: `${appConfig.appUrl}/dashboard/wallet`,
    });
    return NextResponse.json(
      {
        mode: "pending_provider",
        reference: pendingRef,
        status: "PENDING",
        provider: init,
      },
      { status: 202 }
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

  if (!checkRateLimit(`fund:${user.id}`, 10, 60_000)) {
    return NextResponse.json({ error: "Too many funding requests. Please wait." }, { status: 429 });
  }

  const rpc = admin.rpc as unknown as (
    fn: string,
    args: Record<string, unknown>
  ) => Promise<{ data: string | null; error: { message: string } | null }>;

  const { data: reference, error } = await rpc("initiate_wallet_funding", {
    p_user_id: user.id,
    p_amount_minor: amountMinor,
    p_channel: parsed.data.channel,
    p_idempotency_key: idempotencyKey,
  });

  if (error || !reference) {
    return NextResponse.json(
      { error: error?.message ?? "Unable to initiate funding." },
      { status: 400 }
    );
  }

  const adapter = getPaymentGatewayAdapter();
  const init = await adapter.initializeFunding({
    reference,
    amountMinor,
    currency: "NGN",
    customerEmail: user.email ?? "",
    channel: parsed.data.channel,
    callbackUrl: `${appConfig.appUrl}/dashboard/wallet`,
  });

  return NextResponse.json(
    { mode: "live", reference, status: "PENDING", provider: init },
    { status: 202 }
  );
}
