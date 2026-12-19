import type { GatewayCode, GatewayConfig } from "@/lib/payments/types";

export const GATEWAY_ROUTING_POLICY = {
  /** Never auto-route a pending transaction to a second gateway (prevents duplicate debits). */
  autoFallbackOnPending: false,
  defaultCurrency: "NGN" as const,
};

export const GATEWAY_REGISTRY: Record<GatewayCode, GatewayConfig> = {
  PAYMENTPOINT: {
    code: "PAYMENTPOINT",
    displayName: "PaymentPoint",
    enabled: true,
    isDefault: true,
    priority: 1,
    kycStatus:
      process.env.PAYMENTPOINT_KYC_APPROVED === "true" ? "APPROVED" : "PENDING_APPROVAL",
    environment:
      process.env.PAYMENTPOINT_ENV === "production" ? "production" : "sandbox",
    supportedMethods: ["VIRTUAL_ACCOUNT", "BANK_TRANSFER"],
    supportedCurrencies: ["NGN"],
  },
  FUTURE_GATEWAY_02: {
    code: "FUTURE_GATEWAY_02",
    displayName: "Reserved Gateway 02",
    enabled: false,
    isDefault: false,
    priority: 2,
    kycStatus: "PENDING_APPROVAL",
    environment: "sandbox",
    supportedMethods: ["CARD", "BANK_TRANSFER", "USSD"],
    supportedCurrencies: ["NGN"],
  },
  FUTURE_GATEWAY_03: {
    code: "FUTURE_GATEWAY_03",
    displayName: "Reserved Gateway 03",
    enabled: false,
    isDefault: false,
    priority: 3,
    kycStatus: "PENDING_APPROVAL",
    environment: "sandbox",
    supportedMethods: ["CARD", "BANK_TRANSFER"],
    supportedCurrencies: ["NGN"],
  },
  FUTURE_GATEWAY_04: {
    code: "FUTURE_GATEWAY_04",
    displayName: "Reserved Gateway 04",
    enabled: false,
    isDefault: false,
    priority: 4,
    kycStatus: "PENDING_APPROVAL",
    environment: "sandbox",
    supportedMethods: ["BANK_TRANSFER"],
    supportedCurrencies: ["NGN"],
  },
};

export function getActiveDefaultGatewayCode(): GatewayCode {
  const enabled = Object.values(GATEWAY_REGISTRY)
    .filter((g) => g.enabled)
    .sort((a, b) => a.priority - b.priority);
  const explicitDefault = enabled.find((g) => g.isDefault);
  return explicitDefault?.code ?? enabled[0]?.code ?? "PAYMENTPOINT";
}
