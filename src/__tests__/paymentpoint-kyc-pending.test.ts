import { afterEach, describe, expect, it, vi } from "vitest";
import { PaymentPointAdapter } from "@/lib/payments/adapters/paymentpoint.adapter";
import { PaymentPointMockAdapter } from "@/lib/payments/adapters/paymentpoint-mock.adapter";

describe("PaymentPoint KYC Pending & Local Mock Isolation", () => {
  const originalKyc = process.env.PAYMENTPOINT_KYC_APPROVED;
  const originalMock = process.env.PAYMENTPOINT_USE_LOCAL_MOCK;

  afterEach(() => {
    process.env.PAYMENTPOINT_KYC_APPROVED = originalKyc;
    process.env.PAYMENTPOINT_USE_LOCAL_MOCK = originalMock;
    vi.unstubAllEnvs();
  });

  it("blocks live PaymentPoint API calls while merchant KYC is pending approval", async () => {
    process.env.PAYMENTPOINT_KYC_APPROVED = "false";
    const adapter = new PaymentPointAdapter();

    const res = await adapter.initializePayment({
      reference: "KYN-FND-KYC1",
      amountMinor: 100_000,
      currency: "NGN",
      customerEmail: "user@kynova.test",
      customerName: "Test User",
      customerPhone: "08012345678",
      method: "BANK_TRANSFER",
      callbackUrl: "http://localhost:3000/dashboard/wallet",
    });

    expect(res.ok).toBe(false);
    expect(res.errorCode).toBe("KYC_APPROVAL_PENDING");
    expect(res.status).toBe("PENDING");
  });

  it("runs PaymentPointMockAdapter only in non-production when explicitly enabled", async () => {
    process.env.PAYMENTPOINT_USE_LOCAL_MOCK = "true";
    const mockAdapter = new PaymentPointMockAdapter();
    expect(mockAdapter.isMock).toBe(true);
    expect(mockAdapter.isConfigured).toBe(true);

    const res = await mockAdapter.initializePayment({
      reference: "KYN-FND-MOCK1",
      amountMinor: 200_000,
      currency: "NGN",
      customerEmail: "user@kynova.test",
      customerName: "Ibrahim Musa",
      customerPhone: "08012345678",
      method: "VIRTUAL_ACCOUNT",
      callbackUrl: "http://localhost:3000/dashboard/wallet",
    });

    expect(res.ok).toBe(true);
    expect(res.virtualAccount?.bankName).toContain("Mock");
    expect(res.message).toContain("SIMULATED LOCAL DEV ONLY");

    // Disabled in production even if flag is set
    vi.stubEnv("NODE_ENV", "production");
    expect(mockAdapter.isConfigured).toBe(false);
    const prodRes = await mockAdapter.initializePayment({
      reference: "KYN-FND-MOCK2",
      amountMinor: 200_000,
      currency: "NGN",
      customerEmail: "user@kynova.test",
      customerName: "Ibrahim Musa",
      customerPhone: "08012345678",
      method: "VIRTUAL_ACCOUNT",
      callbackUrl: "http://localhost:3000/dashboard/wallet",
    });
    expect(prodRes.ok).toBe(false);
    expect(prodRes.errorCode).toBe("MOCK_DISABLED");
  });
});
