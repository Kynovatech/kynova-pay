import type { FinancialLifecycleStatus } from "@/lib/financial/ledger-engine";

export type GatewayCode =
  | "PAYMENTPOINT"
  | "FUTURE_GATEWAY_02"
  | "FUTURE_GATEWAY_03"
  | "FUTURE_GATEWAY_04";

export type PaymentMethod = "VIRTUAL_ACCOUNT" | "BANK_TRANSFER" | "CARD" | "USSD";

export interface GatewayConfig {
  code: GatewayCode;
  displayName: string;
  enabled: boolean;
  isDefault: boolean;
  priority: number;
  kycStatus: "PENDING_APPROVAL" | "APPROVED";
  environment: "sandbox" | "production";
  supportedMethods: PaymentMethod[];
  supportedCurrencies: Array<"NGN">;
}

export interface InitializePaymentInput {
  reference: string;
  amountMinor: number;
  currency: "NGN";
  customerEmail: string;
  customerName: string;
  customerPhone: string;
  method: PaymentMethod;
  callbackUrl: string;
}

export interface VirtualAccountDetails {
  accountNumber: string;
  accountName: string;
  bankName: string;
  bankCode: string;
}

export interface InitializePaymentOutput {
  ok: boolean;
  gatewayCode: GatewayCode;
  reference: string;
  providerReference?: string;
  virtualAccount?: VirtualAccountDetails;
  authorizationUrl?: string;
  status: FinancialLifecycleStatus;
  errorCode?: string;
  message: string;
}

export interface VerifyPaymentOutput {
  ok: boolean;
  verified: boolean;
  gatewayCode: GatewayCode;
  reference: string;
  providerReference?: string;
  amountMinor?: number;
  currency?: "NGN";
  status: FinancialLifecycleStatus;
  errorCode?: string;
  message: string;
}

export interface TransactionStatusOutput {
  ok: boolean;
  gatewayCode: GatewayCode;
  reference: string;
  providerReference?: string;
  status: FinancialLifecycleStatus;
  errorCode?: string;
  message: string;
}

export interface RefundInput {
  originalReference: string;
  providerReference: string;
  amountMinor: number;
  currency: "NGN";
  reason: string;
}

export interface RefundOutput {
  ok: boolean;
  gatewayCode: GatewayCode;
  refundReference?: string;
  status: "PENDING" | "SUCCESSFUL" | "FAILED" | "UNSUPPORTED";
  errorCode?: string;
  message: string;
}

export interface SettlementInfoOutput {
  ok: boolean;
  gatewayCode: GatewayCode;
  settlementBatchRef?: string;
  grossMinor?: number;
  feeMinor?: number;
  netMinor?: number;
  errorCode?: string;
  message: string;
}

export interface NormalizedWebhookEvent {
  ok: boolean;
  gatewayCode: GatewayCode;
  eventId: string;
  eventType: "PAYMENT_SUCCESS" | "PAYMENT_FAILED" | "REFUND_PROCESSED" | "UNKNOWN";
  reference: string;
  providerReference: string;
  amountMinor: number;
  feeMinor: number;
  currency: string;
  status: FinancialLifecycleStatus;
  virtualAccountNumber?: string;
  errorCode?: string;
  message: string;
}

export interface PaymentGatewayAdapter {
  readonly code: GatewayCode;
  readonly isConfigured: boolean;
  initializePayment(input: InitializePaymentInput): Promise<InitializePaymentOutput>;
  verifyPayment(reference: string): Promise<VerifyPaymentOutput>;
  processWebhook(rawBody: string, headers: Headers): NormalizedWebhookEvent;
  getTransactionStatus(reference: string): Promise<TransactionStatusOutput>;
  requestRefund(input: RefundInput): Promise<RefundOutput>;
  getSettlementInformation(reference: string): Promise<SettlementInfoOutput>;
}
