import { NextResponse } from "next/server";
import { z } from "zod";
import { appConfig } from "@/config/env";
import { createSupabaseAdminClient, createSupabaseServerClient } from "@/lib/supabase/server";

const reversalSchema = z.object({
  originalReference: z.string().min(6),
  reason: z.string().min(5).max(240),
  isRefund: z.boolean().default(false),
});

export async function POST(request: Request) {
  if (!appConfig.supabase.isConfigured) {
    return NextResponse.json({ error: "Supabase backend not configured." }, { status: 503 });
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

  // Server-side ADMIN authorization check (never trust browser-supplied roles)
  const { data: profile } = await admin
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!profile || profile.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden: ADMIN role required." }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  const parsed = reversalSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid reversal payload." },
      { status: 400 }
    );
  }

  const idempotencyKey =
    request.headers.get("x-idempotency-key") ?? `rev-${parsed.data.originalReference}`;

  const rpc = admin.rpc as unknown as (
    fn: string,
    args: Record<string, unknown>
  ) => Promise<{ data: string | null; error: { message: string } | null }>;

  const { data: reversalId, error } = await rpc("reverse_or_refund_transaction", {
    p_original_reference: parsed.data.originalReference,
    p_reason: parsed.data.reason,
    p_actor_user_id: user.id,
    p_is_refund: parsed.data.isRefund,
    p_idempotency_key: idempotencyKey,
  });

  if (error || !reversalId) {
    return NextResponse.json(
      { error: error?.message ?? "Reversal failed." },
      { status: 400 }
    );
  }

  return NextResponse.json({ status: "SUCCESSFUL", reversalId }, { status: 201 });
}
