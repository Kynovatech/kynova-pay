import { PaymentPointAdapter } from "@/lib/payments/adapters/paymentpoint.adapter";
import {
  GATEWAY_REGISTRY,
  GATEWAY_ROUTING_POLICY,
  getActiveDefaultGatewayCode,
} from "@/lib/payments/gateway-config";
import type {
  GatewayCode,
  InitializePaymentInput,
  InitializePaymentOutput,
  NormalizedWebhookEvent,
  PaymentGatewayAdapter,
  PaymentMethod,
  RefundInput,
  RefundOutput,
  SettlementInfoOutput,
  TransactionStatusOutput,
  VerifyPaymentOutput,
} from "@/lib/payments/types";

/**
 * Central provider-independent PaymentGatewayManager.
 * Routes payment operations to enabled adapters without exposing gateway
 * internals to the financial ledger or customer UI.
 */
export class PaymentGatewayManager {
  private adapters = new Map<GatewayCode, PaymentGatewayAdapter>();

  constructor() {
    this.registerAdapter(new PaymentPointAdapter());
  }

  registerAdapter(adapter: PaymentGatewayAdapter): void {
    this.adapters.set(adapter.code, adapter);
  }

  getAdapter(code?: GatewayCode): PaymentGatewayAdapter {
    const targetCode = code ?? getActiveDefaultGatewayCode();
    const config = GATEWAY_REGISTRY[targetCode];
    if (!config || !config.enabled) {
      throw new Error(`Payment gateway ${targetCode} is disabled or not approved.`);
    }
    const adapter = this.adapters.get(targetCode);
    if (!adapter) {
      throw new Error(`No adapter registered for gateway ${targetCode}.`);
    }
    return adapter;
  }

  getSupportedMethods(code?: GatewayCode): PaymentMethod[] {
    const targetCode = code ?? getActiveDefaultGatewayCode();
    return GATEWAY_REGISTRY[targetCode]?.supportedMethods ?? [];
  }

  async initializePayment(
    input: InitializePaymentInput,
    preferredGateway?: GatewayCode
  ): Promise<InitializePaymentOutput> {
    const targetCode = preferredGateway ?? getActiveDefaultGatewayCode();
    const config = GATEWAY_REGISTRY[targetCode];

    if (!config || !config.enabled) {
      return {
        ok: false,
        gatewayCode: targetCode,
        reference: input.reference,
        status: "FAILED",
        errorCode: "GATEWAY_DISABLED",
        message: `Gateway ${targetCode} is currently disabled.`,
      };
    }

    if (!config.supportedMethods.includes(input.method)) {
      return {
        ok: false,
        gatewayCode: targetCode,
        reference: input.reference,
        status: "FAILED",
        errorCode: "UNSUPPORTED_METHOD",
        message: `Method ${input.method} is not enabled on ${config.displayName}.`,
      };
    }

    // Explicitly do not auto-fallback while a transaction is pending (prevents duplicate debits)
    void GATEWAY_ROUTING_POLICY.autoFallbackOnPending;
    return this.getAdapter(targetCode).initializePayment(input);
  }

  verifyPayment(reference: string, gatewayCode?: GatewayCode): Promise<VerifyPaymentOutput> {
    return this.getAdapter(gatewayCode).verifyPayment(reference);
  }

  processWebhook(
    gatewayCode: GatewayCode,
    rawBody: string,
    headers: Headers
  ): NormalizedWebhookEvent {
    return this.getAdapter(gatewayCode).processWebhook(rawBody, headers);
  }

  getTransactionStatus(
    reference: string,
    gatewayCode?: GatewayCode
  ): Promise<TransactionStatusOutput> {
    return this.getAdapter(gatewayCode).getTransactionStatus(reference);
  }

  requestRefund(input: RefundInput, gatewayCode?: GatewayCode): Promise<RefundOutput> {
    return this.getAdapter(gatewayCode).requestRefund(input);
  }

  getSettlementInformation(
    reference: string,
    gatewayCode?: GatewayCode
  ): Promise<SettlementInfoOutput> {
    return this.getAdapter(gatewayCode).getSettlementInformation(reference);
  }
}

export const paymentGatewayManager = new PaymentGatewayManager();
