import { describe, expect, it } from "vitest";
import { DoubleEntryLedgerEngine } from "@/lib/financial/ledger-engine";

describe("Stage 05 Double-Entry Financial Engine", () => {
  it("1-2. provisions customer wallet with zero balance and retrieves authoritative snapshot", () => {
    const engine = new DoubleEntryLedgerEngine();
    const wallet = engine.provisionWallet("user-1");

    expect(wallet.currency).toBe("NGN");
    expect(wallet.status).toBe("ACTIVE");
    expect(wallet.accountReference).toMatch(/^KP-/);

    const view = engine.getWalletForOwner("user-1", wallet.id);
    expect(view.availableMinor).toBe(0);
    expect(view.pendingMinor).toBe(0);
  });

  it("3-5. initiates pending funding, confirms once, and blocks duplicate credit events", async () => {
    const engine = new DoubleEntryLedgerEngine();
    const wallet = engine.provisionWallet("user-1");

    const pendingTx = engine.initiateFunding("user-1", 500_000, "BANK_TRANSFER", "fnd-key-1");
    expect(pendingTx.status).toBe("PENDING");
    expect(engine.getWalletForOwner("user-1", wallet.id).availableMinor).toBe(0);
    expect(engine.getWalletForOwner("user-1", wallet.id).pendingMinor).toBe(500_000);

    // Confirm once
    const settled = await engine.confirmFunding(pendingTx.reference, "PROV-001", 500_000);
    expect(settled.status).toBe("SUCCESSFUL");
    expect(engine.getWalletForOwner("user-1", wallet.id).availableMinor).toBe(500_000);
    expect(engine.getWalletForOwner("user-1", wallet.id).pendingMinor).toBe(0);

    // Duplicate provider webhook event cannot credit twice
    await engine.confirmFunding(pendingTx.reference, "PROV-001", 500_000);
    expect(engine.getWalletForOwner("user-1", wallet.id).availableMinor).toBe(500_000);

    expect(engine.verifyGlobalLedgerBalance().isBalanced).toBe(true);
  });

  it("6-8. executes atomic internal transfers and rejects insufficient balance or suspended wallets", async () => {
    const engine = new DoubleEntryLedgerEngine();
    const alice = engine.provisionWallet("alice");
    const bob = engine.provisionWallet("bob");

    const fnd = engine.initiateFunding("alice", 200_000, "CARD", "fnd-alice-1");
    await engine.confirmFunding(fnd.reference, "PROV-A1", 200_000);

    // Valid transfer with fee
    const trf = await engine.executeInternalTransfer({
      senderUserId: "alice",
      recipientAccountRef: bob.accountReference,
      amountMinor: 75_000,
      feeMinor: 5_000,
      narration: "Bookshop payment",
      idempotencyKey: "trf-key-1",
    });

    expect(trf.status).toBe("SUCCESSFUL");
    expect(engine.getWalletForOwner("alice", alice.id).availableMinor).toBe(120_000);
    expect(engine.getWalletForOwner("bob", bob.id).availableMinor).toBe(75_000);

    // Insufficient balance rejected cleanly
    await expect(
      engine.executeInternalTransfer({
        senderUserId: "alice",
        recipientAccountRef: bob.accountReference,
        amountMinor: 500_000,
        narration: "Too large",
        idempotencyKey: "trf-key-fail",
      })
    ).rejects.toThrow(/Insufficient available wallet balance/);
    expect(engine.getWalletForOwner("alice", alice.id).availableMinor).toBe(120_000);

    // Suspended wallet rejected
    engine.setWalletStatus(alice.id, "SUSPENDED", "ADMIN");
    await expect(
      engine.executeInternalTransfer({
        senderUserId: "alice",
        recipientAccountRef: bob.accountReference,
        amountMinor: 10_000,
        narration: "While suspended",
        idempotencyKey: "trf-key-susp",
      })
    ).rejects.toThrow(/SUSPENDED/);

    expect(engine.verifyGlobalLedgerBalance().isBalanced).toBe(true);
  });

  it("9-10. prevents concurrent double-spending and deduplicates duplicate idempotency keys", async () => {
    const engine = new DoubleEntryLedgerEngine();
    const sender = engine.provisionWallet("sender");
    const receiver = engine.provisionWallet("receiver");

    const fnd = engine.initiateFunding("sender", 100_000, "BANK_TRANSFER", "fnd-conc-1");
    await engine.confirmFunding(fnd.reference, "PROV-C1", 100_000);

    // Two concurrent transfers each attempting to spend 80,000 from 100,000 balance
    const results = await Promise.allSettled([
      engine.executeInternalTransfer({
        senderUserId: "sender",
        recipientAccountRef: receiver.accountReference,
        amountMinor: 80_000,
        narration: "Concurrent 1",
        idempotencyKey: "conc-key-1",
      }),
      engine.executeInternalTransfer({
        senderUserId: "sender",
        recipientAccountRef: receiver.accountReference,
        amountMinor: 80_000,
        narration: "Concurrent 2",
        idempotencyKey: "conc-key-2",
      }),
    ]);

    const fulfilled = results.filter((r) => r.status === "fulfilled");
    const rejected = results.filter((r) => r.status === "rejected");
    expect(fulfilled).toHaveLength(1);
    expect(rejected).toHaveLength(1);
    expect(engine.getWalletForOwner("sender", sender.id).availableMinor).toBe(20_000);
    expect(engine.getWalletForOwner("receiver", receiver.id).availableMinor).toBe(80_000);

    // Duplicate idempotency key returns original tx without debiting again
    await engine.executeInternalTransfer({
      senderUserId: "sender",
      recipientAccountRef: receiver.accountReference,
      amountMinor: 80_000,
      narration: "Concurrent 1",
      idempotencyKey: "conc-key-1",
    });
    expect(engine.getWalletForOwner("sender", sender.id).availableMinor).toBe(20_000);
  });

  it("11-13. executes immutable compensating refunds & reversals and preserves global DR === CR", async () => {
    const engine = new DoubleEntryLedgerEngine();
    const alice = engine.provisionWallet("alice");
    const bob = engine.provisionWallet("bob");

    const fnd = engine.initiateFunding("alice", 100_000, "CARD", "fnd-rev-1");
    await engine.confirmFunding(fnd.reference, "PROV-R1", 100_000);

    const trf = await engine.executeInternalTransfer({
      senderUserId: "alice",
      recipientAccountRef: bob.accountReference,
      amountMinor: 40_000,
      narration: "Merchant order",
      idempotencyKey: "trf-rev-1",
    });

    const origEntriesBefore = engine.getLedgerEntriesForTransaction(trf.id);

    // Refund
    const refundTx = await engine.reverseOrRefund({
      originalReference: trf.reference,
      reason: "Order cancelled by merchant",
      actorUserId: "admin-1",
      actorRole: "ADMIN",
      isRefund: true,
      idempotencyKey: "refund-1",
    });

    expect(refundTx.type).toBe("REVERSAL");
    expect(trf.status).toBe("REFUNDED");
    expect(engine.getWalletForOwner("alice", alice.id).availableMinor).toBe(100_000);
    expect(engine.getWalletForOwner("bob", bob.id).availableMinor).toBe(0);

    // Historical ledger entries remain untouched
    expect(engine.getLedgerEntriesForTransaction(trf.id)).toEqual(origEntriesBefore);

    // Duplicate reversal blocked
    await expect(
      engine.reverseOrRefund({
        originalReference: trf.reference,
        reason: "Duplicate attempt",
        actorUserId: "admin-1",
        actorRole: "ADMIN",
        isRefund: false,
        idempotencyKey: "refund-2",
      })
    ).rejects.toThrow(/Invalid financial state transition/);

    const global = engine.verifyGlobalLedgerBalance();
    expect(global.isBalanced).toBe(true);
    expect(global.totalDebits).toBeGreaterThan(0);
  });

  it("14-15. enforces wallet ownership isolation and rejects unauthorized admin operations", async () => {
    const engine = new DoubleEntryLedgerEngine();
    const aliceWallet = engine.provisionWallet("alice");
    engine.provisionWallet("bob");

    // Customer cannot read another customer's wallet
    expect(() => engine.getWalletForOwner("bob", aliceWallet.id)).toThrow(/Forbidden/);

    // Non-admin cannot suspend wallet or trigger reversal
    expect(() => engine.setWalletStatus(aliceWallet.id, "SUSPENDED", "CUSTOMER")).toThrow(
      /Unauthorized/
    );

    const fnd = engine.initiateFunding("alice", 50_000, "USSD", "fnd-auth-1");
    await engine.confirmFunding(fnd.reference, "PROV-U1", 50_000);

    await expect(
      engine.reverseOrRefund({
        originalReference: fnd.reference,
        reason: "Unauthorized user attempt",
        actorUserId: "bob",
        actorRole: "CUSTOMER",
        idempotencyKey: "unauth-rev-1",
      })
    ).rejects.toThrow(/Unauthorized/);
  });
});
