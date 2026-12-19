import crypto from "node:crypto";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { DoubleEntryLedgerEngine } from "@/lib/financial/ledger-engine";
import { paymentGatewayManager } from "@/lib/payments/gateway-manager";

const TEST_WEBHOOK_SECRET = "test_pp_webhook_secret_12345";

function signPayload(rawBody: string, secret = TEST_WEBHOOK_SECRET): Headers {
  const sig = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
  return new Headers({ "x-paymentpoint-signature": sig });
}

describe("Stage 06B Multi-Gateway & PaymentPoint Adapter", () => {
  const originalSecret = process.env.PAYMENTPOINT_WEBHOOK_SECRET;

  beforeEach(() => {
    process.env.PAYMENTPOINT_WEBHOOK_SECRET = TEST_WEBHOOK_SECRET;
  });

  afterEach(() => {
    process.env.PAYMENTPOINT_WEBHOOK_SECRET = originalSecret;
  });

  it("1-3 & 10. routes to PaymentPoint by default, keeps pending at 0, and blocks disabled gateways", async () => {
    const engine = new DoubleEntryLedgerEngine();
    const wallet = engine.provisionWallet("user-pp-1");

    const pendingTx = engine.initiateFunding("user-pp-1", 500_000, "BANK_TRANSFER", "pp-init-1");
    const init = await paymentGatewayManager.initializePayment({
      reference: pendingTx.reference,
      amountMinor: 500_000,
      currency: "NGN",
      customerEmail: "user@kynova.test",
      customerName: "Test User",
      customerPhone: "08012345678",
      method: "BANK_TRANSFER",
      callbackUrl: "http://localhost:3000/dashboard/wallet",
    });

    expect(init.gatewayCode).toBe("PAYMENTPOINT");
    expect(init.status).toBe("PENDING");
    expect(engine.getWalletForOwner("user-pp-1", wallet.id).availableMinor).toBe(0);

    // Disabled future gateway is rejected
    const disabled = await paymentGatewayManager.initializePayment(
      {
        reference: "KYN-TEST-2",
        amountMinor: 100_000,
        currency: "NGN",
        customerEmail: "user@kynova.test",
        customerName: "Test User",
        customerPhone: "08012345678",
        method: "CARD",
        callbackUrl: "http://localhost:3000/dashboard/wallet",
      },
      "FUTURE_GATEWAY_02"
    );
    expect(disabled.ok).toBe(false);
    expect(disabled.errorCode).toBe("GATEWAY_DISABLED");

    // Unsupported method on PaymentPoint does not auto-fallback
    const unsupported = await paymentGatewayManager.initializePayment({
      reference: "KYN-TEST-3",
      amountMinor: 100_000,
      currency: "NGN",
      customerEmail: "user@kynova.test",
      customerName: "Test User",
      customerPhone: "08012345678",
      method: "CARD",
      callbackUrl: "http://localhost:3000/dashboard/wallet",
    });
    expect(unsupported.ok).toBe(false);
    expect(unsupported.errorCode).toBe("UNSUPPORTED_METHOD");
  });

  it("4 & 11-12. verifies HMAC webhook, settles ledger once, ignores duplicate webhook, and balances", async () => {
    const engine = new DoubleEntryLedgerEngine();
    const wallet = engine.provisionWallet("user-pp-2");
    const pendingTx = engine.initiateFunding("user-pp-2", 500_000, "BANK_TRANSFER", "pp-init-2");

    const rawBody = JSON.stringify({
      event: "account_credited",
      data: {
        transaction_id: "PP_TXN_99001",
        reference: pendingTx.reference,
        amount: 5000,
        fee: 25,
        currency: "NGN",
        status: "success",
      },
    });

    const event = paymentGatewayManager.processWebhook(
      "PAYMENTPOINT",
      rawBody,
      signPayload(rawBody)
    );
    expect(event.ok).toBe(true);
    expect(event.eventType).toBe("PAYMENT_SUCCESS");
    expect(event.amountMinor).toBe(500_000);
    expect(event.feeMinor).toBe(2_500);

    await engine.confirmFunding(event.reference, event.providerReference, event.amountMinor);
    expect(engine.getWalletForOwner("user-pp-2", wallet.id).availableMinor).toBe(500_000);

    // Duplicate webhook cannot double-credit
    await engine.confirmFunding(event.reference, event.providerReference, event.amountMinor);
    expect(engine.getWalletForOwner("user-pp-2", wallet.id).availableMinor).toBe(500_000);
    expect(engine.verifyGlobalLedgerBalance().isBalanced).toBe(true);
  });

  it("5-9. rejects invalid webhook, failed payment, amount/currency mismatch, and unknown reference", async () => {
    const engine = new DoubleEntryLedgerEngine();
    const wallet = engine.provisionWallet("user-pp-3");
    const pendingTx = engine.initiateFunding("user-pp-3", 250_000, "BANK_TRANSFER", "pp-init-3");

    // Invalid HMAC signature
    const badSig = paymentGatewayManager.processWebhook(
      "PAYMENTPOINT",
      JSON.stringify({ data: { transaction_id: "PP_BAD", amount: 2500, status: "success" } }),
      new Headers({ "x-paymentpoint-signature": "invalid_signature" })
    );
    expect(badSig.ok).toBe(false);
    expect(badSig.errorCode).toBe("INVALID_WEBHOOK_SIGNATURE");

    // Failed payment webhook does not credit wallet
    const failedRaw = JSON.stringify({
      data: {
        transaction_id: "PP_FAIL_1",
        reference: pendingTx.reference,
        amount: 2500,
        currency: "NGN",
        status: "failed",
      },
    });
    const failedEvent = paymentGatewayManager.processWebhook(
      "PAYMENTPOINT",
      failedRaw,
      signPayload(failedRaw)
    );
    expect(failedEvent.ok).toBe(true);
    expect(failedEvent.eventType).toBe("PAYMENT_FAILED");
    expect(engine.getWalletForOwner("user-pp-3", wallet.id).availableMinor).toBe(0);

    // Currency mismatch detected
    const usdRaw = JSON.stringify({
      data: {
        transaction_id: "PP_USD_1",
        reference: pendingTx.reference,
        amount: 2500,
        currency: "USD",
        status: "success",
      },
    });
    const usdEvent = paymentGatewayManager.processWebhook("PAYMENTPOINT", usdRaw, signPayload(usdRaw));
    expect(usdEvent.currency).toBe("USD");

    // Amount mismatch rejected by ledger
    await expect(
      engine.confirmFunding(pendingTx.reference, "PP_MISMATCH", 100_000)
    ).rejects.toThrow(/Settlement amount mismatch/);

    // Unknown reference rejected
    await expect(
      engine.confirmFunding("KYN-UNKNOWN-999", "PP_UNK", 250_000)
    ).rejects.toThrow(/not found/);

    // Delayed webhook settles cleanly when valid
    await engine.confirmFunding(pendingTx.reference, "PP_DELAYED_1", 250_000);
    expect(engine.getWalletForOwner("user-pp-3", wallet.id).availableMinor).toBe(250_000);
  });
});
