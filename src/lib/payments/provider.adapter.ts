import { paymentGatewayManager } from "@/lib/payments/gateway-manager";
import type { PaymentChannel } from "@/lib/payments/provider.adapter.types";

export type { PaymentChannel } from "@/lib/payments/provider.adapter.types";

/**
 * Compatibility bridge for Stage 05 routes using PaymentGatewayManager (PaymentPoint first).
 */
export function getPaymentGatewayAdapter() {
  const adapter = paymentGatewayManager.getAdapter("PAYMENTPOINT");
  return {
    providerCode: adapter.code,
    isConfigured: adapter.isConfigured,
    async initializeFunding(input: {
      reference: string;
      amountMinor: number;
      currency: "NGN";
      customerEmail: string;
      channel: PaymentChannel;
      callbackUrl: string;
    }) {
      return paymentGatewayManager.initializePayment({
        reference: input.reference,
        amountMinor: input.amountMinor,
        currency: input.currency,
        customerEmail: input.customerEmail,
        customerName: input.customerEmail.split("@")[0] || "Kynova Customer",
        customerPhone: "",
        method: input.channel === "BANK_TRANSFER" ? "BANK_TRANSFER" : input.channel,
        callbackUrl: input.callbackUrl,
      });
    },
  };
}
