import crypto from "node:crypto";
import type {
  InitializePaymentInput,
  InitializePaymentOutput,
  NormalizedWebhookEvent,
  PaymentGatewayAdapter,
  RefundInput,
  RefundOutput,
  SettlementInfoOutput,
  TransactionStatusOutput,
  VerifyPaymentOutput,
} from "@/lib/payments/types";

interface PaymentPointVirtualAccountResponse {
  status?: string | boolean;
  message?: string;
  bankAccounts?: Array<{
    accountNumber?: string;
    accountName?: string;
    bankName?: string;
    bankCode?: string;
  }>;
  data?: {
    accountNumber?: string;
    accountName?: string;
    bankName?: string;
    bankCode?: string;
  };
}

/**
 * PaymentPoint (paymentpoint.co) Gateway Adapter.
 * Uses documented REST endpoints:
 * - Base URL: https://api.paymentpoint.co
 * - Auth Headers: Authorization: Bearer <token>, api-key: <api_key>
 * - Virtual Account: POST /api/v1/createVirtualAccount
 */
export class PaymentPointAdapter implements PaymentGatewayAdapter {
  readonly code = "PAYMENTPOINT" as const;

  private get baseUrl(): string {
    return process.env.PAYMENTPOINT_BASE_URL ?? "https://api.paymentpoint.co";
  }

  private get apiKey(): string {
    return process.env.PAYMENTPOINT_API_KEY ?? "";
  }

  private get bearerToken(): string {
    return process.env.PAYMENTPOINT_BEARER_TOKEN ?? "";
  }

  private get businessId(): string {
    return process.env.PAYMENTPOINT_BUSINESS_ID ?? "";
  }

  private get webhookSecret(): string {
    return process.env.PAYMENTPOINT_WEBHOOK_SECRET ?? "";
  }

  get isConfigured(): boolean {
    return Boolean(this.apiKey && this.bearerToken && this.businessId);
  }

  async initializePayment(input: InitializePaymentInput): Promise<InitializePaymentOutput> {
    if (input.method !== "VIRTUAL_ACCOUNT" && input.method !== "BANK_TRANSFER") {
      return {
        ok: false,
        gatewayCode: this.code,
        reference: input.reference,
        status: "FAILED",
        errorCode: "UNSUPPORTED_METHOD",
        message: `PaymentPoint adapter supports VIRTUAL_ACCOUNT and BANK_TRANSFER; ${input.method} is not supported.`,
      };
    }

    if (process.env.PAYMENTPOINT_KYC_APPROVED !== "true") {
      return {
        ok: false,
        gatewayCode: this.code,
        reference: input.reference,
        status: "PENDING",
        errorCode: "KYC_APPROVAL_PENDING",
        message: `PaymentPoint merchant KYC for Kynova Technologies Enterprise is pending approval. Funding reference ${input.reference} remains PENDING.`,
      };
    }

    if (!this.isConfigured) {
      return {
        ok: false,
        gatewayCode: this.code,
        reference: input.reference,
        status: "PENDING",
        errorCode: "CREDENTIALS_NOT_CONFIGURED",
        message: `PaymentPoint credentials are not configured. Funding reference ${input.reference} remains PENDING.`,
      };
    }

    try {
      const bankCodes = (process.env.PAYMENTPOINT_BANK_CODES ?? "20946")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      const response = await fetch(`${this.baseUrl}/api/v1/createVirtualAccount`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.bearerToken}`,
          "api-key": this.apiKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: input.customerEmail,
          name: input.customerName,
          phoneNumber: input.customerPhone,
          bankCode: bankCodes,
          businessId: this.businessId,
        }),
      });

      const body = (await response.json().catch(() => ({}))) as PaymentPointVirtualAccountResponse;
      if (!response.ok) {
        return {
          ok: false,
          gatewayCode: this.code,
          reference: input.reference,
          status: "FAILED",
          errorCode: `HTTP_${response.status}`,
          message: body.message ?? "PaymentPoint virtual account request failed.",
        };
      }

      const acct = body.bankAccounts?.[0] ?? body.data;
      return {
        ok: true,
        gatewayCode: this.code,
        reference: input.reference,
        virtualAccount: acct?.accountNumber
          ? {
              accountNumber: acct.accountNumber,
              accountName: acct.accountName ?? input.customerName,
              bankName: acct.bankName ?? "PaymentPoint Partner Bank",
              bankCode: acct.bankCode ?? bankCodes[0] ?? "",
            }
          : undefined,
        status: "PENDING",
        message: body.message ?? "Virtual account ready for bank transfer.",
      };
    } catch {
      return {
        ok: false,
        gatewayCode: this.code,
        reference: input.reference,
        status: "FAILED",
        errorCode: "NETWORK_ERROR",
        message: "Unable to reach PaymentPoint API.",
      };
    }
  }

  async verifyPayment(reference: string): Promise<VerifyPaymentOutput> {
    return {
      ok: false,
      verified: false,
      gatewayCode: this.code,
      reference,
      status: "PENDING",
      errorCode: "ENDPOINT_CONFIRMATION_REQUIRED",
      message:
        "PaymentPoint server-to-server verification endpoint path must be confirmed from the authenticated PaymentPoint merchant dashboard before activation.",
    };
  }

  processWebhook(rawBody: string, headers: Headers): NormalizedWebhookEvent {
    const signature =
      headers.get("x-paymentpoint-signature") ??
      headers.get("x-webhook-signature") ??
      headers.get("signature");

    if (!this.webhookSecret || !signature) {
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
        errorCode: "INVALID_WEBHOOK_SIGNATURE",
        message: "Missing webhook secret or signature header.",
      };
    }

    const expected = crypto
      .createHmac("sha256", this.webhookSecret)
      .update(rawBody)
      .digest("hex");

    const sigBuf = Buffer.from(signature.trim(), "utf8");
    const expBuf = Buffer.from(expected, "utf8");
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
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
        errorCode: "INVALID_WEBHOOK_SIGNATURE",
        message: "Webhook HMAC signature verification failed.",
      };
    }

    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(rawBody) as Record<string, unknown>;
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
        message: "Invalid JSON webhook payload.",
      };
    }

    const data = (parsed.data ?? parsed) as Record<string, unknown>;
    const rawStatus = String(data.status ?? parsed.status ?? "").toLowerCase();
    const providerReference = String(data.transaction_id ?? data.transactionId ?? "");
    const reference = String(data.reference ?? "");
    const amountNaira = Number(data.amount ?? 0);
    const feeNaira = Number(data.fee ?? 0);
    const currency = String(data.currency ?? "NGN").toUpperCase();
    const virtualAccountNumber = data.virtual_account_number
      ? String(data.virtual_account_number)
      : undefined;

    if (!providerReference || !Number.isFinite(amountNaira) || amountNaira <= 0) {
      return {
        ok: false,
        gatewayCode: this.code,
        eventId: providerReference,
        eventType: "UNKNOWN",
        reference,
        providerReference,
        amountMinor: 0,
        feeMinor: 0,
        currency,
        status: "FAILED",
        errorCode: "INVALID_PAYLOAD_FIELDS",
        message: "Missing transaction_id or valid positive amount.",
      };
    }

    const isSuccess = rawStatus === "success" || rawStatus === "successful" || rawStatus === "completed";
    const isFailed = rawStatus === "failed" || rawStatus === "reversed";

    return {
      ok: true,
      gatewayCode: this.code,
      eventId: providerReference,
      eventType: isSuccess ? "PAYMENT_SUCCESS" : isFailed ? "PAYMENT_FAILED" : "UNKNOWN",
      reference,
      providerReference,
      amountMinor: Math.round(amountNaira * 100),
      feeMinor: Number.isFinite(feeNaira) && feeNaira > 0 ? Math.round(feeNaira * 100) : 0,
      currency,
      status: isSuccess ? "SUCCESSFUL" : isFailed ? "FAILED" : "PENDING",
      virtualAccountNumber,
      message: "PaymentPoint webhook verified and normalized.",
    };
  }

  async getTransactionStatus(reference: string): Promise<TransactionStatusOutput> {
    return {
      ok: false,
      gatewayCode: this.code,
      reference,
      status: "PENDING",
      errorCode: "ENDPOINT_CONFIRMATION_REQUIRED",
      message: "Confirm exact status query endpoint in PaymentPoint merchant portal.",
    };
  }

  async requestRefund(): Promise<RefundOutput> {
    return {
      ok: false,
      gatewayCode: this.code,
      status: "UNSUPPORTED",
      errorCode: "REFUND_API_NOT_DOCUMENTED",
      message:
        "PaymentPoint refund API is not publicly documented; manage refunds via compensating ledger reversals or merchant portal.",
    };
  }

  async getSettlementInformation(): Promise<SettlementInfoOutput> {
    return {
      ok: false,
      gatewayCode: this.code,
      errorCode: "SETTLEMENT_API_NOT_DOCUMENTED",
      message: "Settlement query endpoint requires confirmation from PaymentPoint developer portal.",
    };
  }
}
