import { appConfig } from "@/config/env";
import { paymentGatewayManager } from "@/lib/payments/gateway-manager";
import type {
  GatewayCode,
  InitializePaymentInput,
  InitializePaymentOutput,
  NormalizedWebhookEvent,
  VerifyPaymentOutput,
} from "@/lib/payments/types";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

/**
 * Payment initialization, verification, and webhook settlement service.
 * Bridges PaymentGatewayManager with the Stage 05 double-entry ledger
 * without coupling the ledger to any provider-specific payload.
 */
export const paymentService = {
  async initializeFundingPayment(
    input: InitializePaymentInput,
    preferredGateway?: GatewayCode
  ): Promise<InitializePaymentOutput> {
    return paymentGatewayManager.initializePayment(input, preferredGateway);
  },

  async verifyFundingPayment(
    reference: string,
    gatewayCode?: GatewayCode
  ): Promise<VerifyPaymentOutput> {
    return paymentGatewayManager.verifyPayment(reference, gatewayCode);
  },

  async processWebhookAndSettle(
    gatewayCode: GatewayCode,
    rawBody: string,
    headers: Headers
  ): Promise<{
    status: number;
    event: NormalizedWebhookEvent;
    settled: boolean;
    error?: string;
  }> {
    const event = paymentGatewayManager.processWebhook(gatewayCode, rawBody, headers);
    if (!event.ok) {
      const status = event.errorCode === "INVALID_WEBHOOK_SIGNATURE" ? 401 : 400;
      return { status, event, settled: false, error: event.message };
    }

    if (event.currency !== "NGN") {
      return {
        status: 400,
        event,
        settled: false,
        error: `Unsupported currency ${event.currency}; expected NGN.`,
      };
    }

    if (!appConfig.supabase.isConfigured) {
      return { status: 200, event, settled: false };
    }

    const admin = createSupabaseAdminClient();
    if (!admin) {
      return { status: 503, event, settled: false, error: "Server configuration missing." };
    }

    if (event.eventType === "PAYMENT_SUCCESS" && event.reference) {
      const rpc = admin.rpc as unknown as (
        fn: string,
        args: Record<string, unknown>
      ) => Promise<{ error: { message: string } | null }>;

      const { error } = await rpc("confirm_wallet_funding", {
        p_reference: event.reference,
        p_provider_reference: event.providerReference,
        p_amount_minor: event.amountMinor,
      });

      if (error) {
        return { status: 400, event, settled: false, error: error.message };
      }
      return { status: 200, event, settled: true };
    }

    return { status: 200, event, settled: false };
  },
};
