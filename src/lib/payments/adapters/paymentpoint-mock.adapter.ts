import type {
  InitializePaymentInput,
  InitializePaymentOutput,
  NormalizedWebhookEvent,
  PaymentGatewayAdapter,
  RefundOutput,
  SettlementInfoOutput,
  TransactionStatusOutput,
  VerifyPaymentOutput,
} from "@/lib/payments/types";

/**
 * Clearly identified local-development-only mock adapter for PaymentPoint.
 * NEVER active in production and NEVER touches actual customer funds.
 */
export class PaymentPointMockAdapter implements PaymentGatewayAdapter {
  readonly code = "PAYMENTPOINT" as const;
  readonly isMock = true;

  get isConfigured(): boolean {
    return (
      process.env.NODE_ENV !== "production" &&
      process.env.PAYMENTPOINT_USE_LOCAL_MOCK === "true"
    );
  }

  async initializePayment(input: InitializePaymentInput): Promise<InitializePaymentOutput> {
    if (!this.isConfigured) {
      return {
        ok: false,
        gatewayCode: this.code,
        reference: input.reference,
        status: "FAILED",
        errorCode: "MOCK_DISABLED",
        message: "Local PaymentPoint mock adapter is disabled.",
      };
    }

    return {
      ok: true,
      gatewayCode: this.code,
      reference: input.reference,
      providerReference: `MOCK-PP-${input.reference}`,
      virtualAccount: {
        accountNumber: "9900112233",
        accountName: `MOCK / ${input.customerName}`,
        bankName: "Kynova Local Mock Bank (Simulated)",
        bankCode: "00000",
      },
      status: "PENDING",
      message: "SIMULATED LOCAL DEV ONLY: Mock virtual account issued. No real funds involved.",
    };
  }

  async verifyPayment(reference: string): Promise<VerifyPaymentOutput> {
    if (!this.isConfigured) {
      return {
        ok: false,
        verified: false,
        gatewayCode: this.code,
        reference,
        status: "FAILED",
        errorCode: "MOCK_DISABLED",
        message: "Local PaymentPoint mock adapter is disabled.",
      };
    }
    return {
      ok: true,
      verified: false,
      gatewayCode: this.code,
      reference,
      status: "PENDING",
      message: "SIMULATED LOCAL DEV ONLY: Payment remains pending until mock webhook.",
    };
  }

  processWebhook(rawBody: string): NormalizedWebhookEvent {
    if (!this.isConfigured) {
      return {
        ok: false,
        gatewayCode: this.code,
        eventId: "",
        eventType: "UNKNOWN",
        reference: "",
        providerReference: "",
        amountMinor: 0,
        feeMinor: 0,
        currency: "NGN",
        status: "FAILED",
        errorCode: "MOCK_DISABLED",
        message: "Local PaymentPoint mock adapter is disabled.",
      };
    }

    try {
      const parsed = JSON.parse(rawBody) as { reference?: string; amountMinor?: number };
      const ref = String(parsed.reference ?? "");
      const amt = Number(parsed.amountMinor ?? 0);
      return {
        ok: Boolean(ref && amt > 0),
        gatewayCode: this.code,
        eventId: `MOCK-EVT-${ref}`,
        eventType: "PAYMENT_SUCCESS",
        reference: ref,
        providerReference: `MOCK-PP-${ref}`,
        amountMinor: amt,
        feeMinor: 0,
        currency: "NGN",
        status: "SUCCESSFUL",
        message: "SIMULATED LOCAL DEV ONLY: Mock webhook processed.",
      };
    } catch {
      return {
        ok: false,
        gatewayCode: this.code,
        eventId: "",
        eventType: "UNKNOWN",
        reference: "",
        providerReference: "",
        amountMinor: 0,
        feeMinor: 0,
        currency: "NGN",
        status: "FAILED",
        errorCode: "MALFORMED_JSON",
        message: "Invalid mock JSON payload.",
      };
    }
  }

  async getTransactionStatus(reference: string): Promise<TransactionStatusOutput> {
    return {
      ok: this.isConfigured,
      gatewayCode: this.code,
      reference,
      status: "PENDING",
      message: "SIMULATED LOCAL DEV ONLY",
    };
  }

  async requestRefund(): Promise<RefundOutput> {
    return {
      ok: false,
      gatewayCode: this.code,
      status: "UNSUPPORTED",
      errorCode: "MOCK_UNSUPPORTED",
      message: "SIMULATED LOCAL DEV ONLY: Refund not enabled in mock adapter.",
    };
  }

  async getSettlementInformation(): Promise<SettlementInfoOutput> {
    return {
      ok: false,
      gatewayCode: this.code,
      errorCode: "MOCK_UNSUPPORTED",
      message: "SIMULATED LOCAL DEV ONLY: Settlement info not enabled in mock adapter.",
    };
  }
}
