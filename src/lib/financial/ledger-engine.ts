export type WalletStatus = "ACTIVE" | "SUSPENDED" | "RESTRICTED" | "CLOSED";
export type LedgerAccountType = "ASSET" | "LIABILITY" | "EQUITY" | "REVENUE" | "EXPENSE";
export type EntryDirection = "DEBIT" | "CREDIT";

export type FinancialLifecycleStatus =
  | "INITIATED"
  | "PENDING"
  | "PROCESSING"
  | "SUCCESSFUL"
  | "FAILED"
  | "CANCELLED"
  | "REVERSED"
  | "REFUNDED";

export type FinancialTxType =
  | "WALLET_FUNDING"
  | "PEER_TRANSFER"
  | "MERCHANT_PAYMENT"
  | "SERVICE_PURCHASE"
  | "CAMPUS_SUBSCRIPTION"
  | "REVERSAL";

export interface LedgerAccount {
  id: string;
  walletId: string | null;
  accountCode: string;
  accountType: LedgerAccountType;
  currency: "NGN";
}

export interface WalletRecord {
  id: string;
  userId: string;
  accountReference: string;
  currency: "NGN";
  status: WalletStatus;
  createdAt: string;
}

export interface WalletSnapshot {
  walletId: string;
  availableMinor: number;
  pendingMinor: number;
  updatedAt: string;
}

export interface LedgerTransaction {
  id: string;
  reference: string;
  idempotencyKey: string;
  type: FinancialTxType;
  status: FinancialLifecycleStatus;
  currency: "NGN";
  amountMinor: number;
  feeMinor: number;
  initiatorUserId: string;
  parentTransactionId: string | null;
  description: string;
  createdAt: string;
}

export interface LedgerEntry {
  readonly id: string;
  readonly transactionId: string;
  readonly ledgerAccountId: string;
  readonly direction: EntryDirection;
  readonly amountMinor: number;
  readonly currency: "NGN";
  readonly createdAt: string;
}

export interface FinancialEvent {
  readonly id: string;
  readonly transactionId: string | null;
  readonly walletId: string | null;
  readonly actorUserId: string;
  readonly eventType: string;
  readonly previousStatus: FinancialLifecycleStatus | null;
  readonly newStatus: FinancialLifecycleStatus | null;
  readonly reason: string;
  readonly createdAt: string;
}

export const ALLOWED_TRANSITIONS: Record<FinancialLifecycleStatus, FinancialLifecycleStatus[]> = {
  INITIATED: ["PENDING", "PROCESSING", "SUCCESSFUL", "FAILED", "CANCELLED"],
  PENDING: ["PROCESSING", "SUCCESSFUL", "FAILED", "CANCELLED"],
  PROCESSING: ["SUCCESSFUL", "FAILED"],
  SUCCESSFUL: ["REVERSED", "REFUNDED"],
  FAILED: [],
  CANCELLED: [],
  REVERSED: [],
  REFUNDED: [],
};

export function assertValidTransition(
  from: FinancialLifecycleStatus,
  to: FinancialLifecycleStatus
): void {
  if (!ALLOWED_TRANSITIONS[from].includes(to)) {
    throw new Error(`Invalid financial state transition: ${from} -> ${to}`);
  }
}

/**
 * In-memory double-entry ledger engine enforcing the exact same invariants
 * as the PostgreSQL Stage 05 migrations (integer kobo, DR === CR, idempotency,
 * per-wallet concurrency serialization, status enforcement, and immutable entries).
 */
export class DoubleEntryLedgerEngine {
  private wallets = new Map<string, WalletRecord>();
  private walletsByUser = new Map<string, string>();
  private walletsByRef = new Map<string, string>();
  private accounts = new Map<string, LedgerAccount>();
  private accountsByCode = new Map<string, string>();
  private accountsByWallet = new Map<string, string>();
  private snapshots = new Map<string, WalletSnapshot>();
  private transactions = new Map<string, LedgerTransaction>();
  private txByRef = new Map<string, string>();
  private txByIdempotency = new Map<string, string>();
  private entries: LedgerEntry[] = [];
  private events: FinancialEvent[] = [];
  private locks = new Map<string, Promise<void>>();
  private seq = 0;

  constructor() {
    this.seedSystemAccounts();
  }

  private nextId(prefix: string): string {
    this.seq += 1;
    return `${prefix}-${this.seq.toString().padStart(6, "0")}`;
  }

  private seedSystemAccounts(): void {
    const sysAccounts: Array<[string, LedgerAccountType]> = [
      ["SYS-SETTLEMENT-NGN", "ASSET"],
      ["SYS-FUNDING-CLEARING-NGN", "ASSET"],
      ["SYS-PAYMENT-CLEARING-NGN", "LIABILITY"],
      ["SYS-FEE-REVENUE-NGN", "REVENUE"],
      ["SYS-REFUND-REVERSAL-NGN", "EXPENSE"],
    ];
    for (const [code, type] of sysAccounts) {
      const id = this.nextId("acct");
      this.accounts.set(id, { id, walletId: null, accountCode: code, accountType: type, currency: "NGN" });
      this.accountsByCode.set(code, id);
    }
  }

  private async withWalletLocks<T>(walletIds: string[], fn: () => Promise<T> | T): Promise<T> {
    const sorted = [...new Set(walletIds)].sort();
    const releases: Array<() => void> = [];

    for (const id of sorted) {
      while (this.locks.has(id)) {
        await this.locks.get(id);
      }
      let release!: () => void;
      const lockPromise = new Promise<void>((res) => {
        release = res;
      });
      this.locks.set(id, lockPromise);
      releases.push(() => {
        this.locks.delete(id);
        release();
      });
    }

    try {
      return await fn();
    } finally {
      for (const rel of releases.reverse()) {
        rel();
      }
    }
  }

  private postBalancedEntries(
    transactionId: string,
    postings: Array<{ accountId: string; direction: EntryDirection; amountMinor: number }>
  ): void {
    let debitSum = 0;
    let creditSum = 0;
    for (const p of postings) {
      if (!Number.isInteger(p.amountMinor) || p.amountMinor <= 0) {
        throw new Error("Monetary entries must be positive integer kobo.");
      }
      if (p.direction === "DEBIT") debitSum += p.amountMinor;
      else creditSum += p.amountMinor;
    }

    if (debitSum !== creditSum) {
      throw new Error(`Unbalanced ledger posting: debits=${debitSum} credits=${creditSum}`);
    }

    const now = new Date().toISOString();
    for (const p of postings) {
      this.entries.push(
        Object.freeze({
          id: this.nextId("ent"),
          transactionId,
          ledgerAccountId: p.accountId,
          direction: p.direction,
          amountMinor: p.amountMinor,
          currency: "NGN",
          createdAt: now,
        })
      );
    }
  }

  provisionWallet(userId: string): WalletRecord {
    const existingId = this.walletsByUser.get(userId);
    if (existingId) {
      return this.wallets.get(existingId)!;
    }

    const id = this.nextId("wal");
    const accountReference = `KP-${(100000 + this.seq).toString()}`;
    const now = new Date().toISOString();
    const wallet: WalletRecord = {
      id,
      userId,
      accountReference,
      currency: "NGN",
      status: "ACTIVE",
      createdAt: now,
    };

    const acctId = this.nextId("acct");
    this.wallets.set(id, wallet);
    this.walletsByUser.set(userId, id);
    this.walletsByRef.set(accountReference, id);

    this.accounts.set(acctId, {
      id: acctId,
      walletId: id,
      accountCode: `CUST-WALLET-${accountReference}`,
      accountType: "LIABILITY",
      currency: "NGN",
    });
    this.accountsByWallet.set(id, acctId);
    this.snapshots.set(id, { walletId: id, availableMinor: 0, pendingMinor: 0, updatedAt: now });

    return wallet;
  }

  setWalletStatus(walletId: string, status: WalletStatus, actorRole: string): WalletRecord {
    if (actorRole !== "ADMIN") {
      throw new Error("Unauthorized: administrative role required.");
    }
    const wallet = this.wallets.get(walletId);
    if (!wallet) throw new Error("Wallet not found.");
    const updated = { ...wallet, status };
    this.wallets.set(walletId, updated);
    return updated;
  }

  getWalletForOwner(requestingUserId: string, walletId: string): WalletSnapshot & { wallet: WalletRecord } {
    const wallet = this.wallets.get(walletId);
    if (!wallet) throw new Error("Wallet not found.");
    if (wallet.userId !== requestingUserId) {
      throw new Error("Forbidden: cannot access another customer's wallet.");
    }
    const snap = this.snapshots.get(walletId)!;
    return { ...snap, wallet };
  }

  initiateFunding(
    userId: string,
    amountMinor: number,
    channel: "BANK_TRANSFER" | "CARD" | "USSD",
    idempotencyKey: string
  ): LedgerTransaction {
    if (!Number.isInteger(amountMinor) || amountMinor < 10_000) {
      throw new Error("Minimum funding amount is 10,000 kobo.");
    }
    const existingId = this.txByIdempotency.get(idempotencyKey);
    if (existingId) return this.transactions.get(existingId)!;

    const walletId = this.walletsByUser.get(userId);
    if (!walletId) throw new Error("Wallet not found.");
    const wallet = this.wallets.get(walletId)!;
    if (wallet.status !== "ACTIVE") {
      throw new Error(`Wallet is ${wallet.status} and cannot initiate funding.`);
    }

    const txId = this.nextId("ltx");
    const ref = `KYN-FND-${this.seq.toString().padStart(6, "0")}`;
    const tx: LedgerTransaction = {
      id: txId,
      reference: ref,
      idempotencyKey,
      type: "WALLET_FUNDING",
      status: "PENDING",
      currency: "NGN",
      amountMinor,
      feeMinor: 0,
      initiatorUserId: userId,
      parentTransactionId: null,
      description: `Wallet funding via ${channel}`,
      createdAt: new Date().toISOString(),
    };

    this.transactions.set(txId, tx);
    this.txByRef.set(ref, txId);
    this.txByIdempotency.set(idempotencyKey, txId);

    const snap = this.snapshots.get(walletId)!;
    snap.pendingMinor += amountMinor;
    snap.updatedAt = new Date().toISOString();

    return tx;
  }

  async confirmFunding(reference: string, providerRef: string, amountMinor: number): Promise<LedgerTransaction> {
    const txId = this.txByRef.get(reference);
    if (!txId) throw new Error("Funding transaction not found.");
    const tx = this.transactions.get(txId)!;

    const walletId = this.walletsByUser.get(tx.initiatorUserId)!;
    return this.withWalletLocks([walletId], () => {
      if (tx.status === "SUCCESSFUL") {
        return tx;
      }
      assertValidTransition(tx.status, "SUCCESSFUL");
      if (tx.amountMinor !== amountMinor) {
        throw new Error("Settlement amount mismatch.");
      }

      const clearingAcctId = this.accountsByCode.get("SYS-FUNDING-CLEARING-NGN")!;
      const walletAcctId = this.accountsByWallet.get(walletId)!;

      this.postBalancedEntries(tx.id, [
        { accountId: clearingAcctId, direction: "DEBIT", amountMinor },
        { accountId: walletAcctId, direction: "CREDIT", amountMinor },
      ]);

      tx.status = "SUCCESSFUL";
      const snap = this.snapshots.get(walletId)!;
      snap.pendingMinor = Math.max(0, snap.pendingMinor - amountMinor);
      snap.availableMinor += amountMinor;
      snap.updatedAt = new Date().toISOString();

      this.events.push(
        Object.freeze({
          id: this.nextId("evt"),
          transactionId: tx.id,
          walletId,
          actorUserId: tx.initiatorUserId,
          eventType: "FUNDING_CONFIRMED",
          previousStatus: "PENDING",
          newStatus: "SUCCESSFUL",
          reason: `Verified provider ref ${providerRef}`,
          createdAt: new Date().toISOString(),
        })
      );

      return tx;
    });
  }

  async executeInternalTransfer(params: {
    senderUserId: string;
    recipientAccountRef: string;
    amountMinor: number;
    feeMinor?: number;
    narration: string;
    idempotencyKey: string;
  }): Promise<LedgerTransaction> {
    const feeMinor = params.feeMinor ?? 0;
    if (!Number.isInteger(params.amountMinor) || params.amountMinor <= 0 || feeMinor < 0) {
      throw new Error("Invalid transfer amount.");
    }

    const existingId = this.txByIdempotency.get(params.idempotencyKey);
    if (existingId) return this.transactions.get(existingId)!;

    const senderWalletId = this.walletsByUser.get(params.senderUserId);
    const recipientWalletId = this.walletsByRef.get(params.recipientAccountRef);
    if (!senderWalletId || !recipientWalletId) {
      throw new Error("Sender or recipient wallet not found.");
    }
    if (senderWalletId === recipientWalletId) {
      throw new Error("Cannot transfer to the same wallet.");
    }

    return this.withWalletLocks([senderWalletId, recipientWalletId], () => {
      const againId = this.txByIdempotency.get(params.idempotencyKey);
      if (againId) return this.transactions.get(againId)!;

      const senderWallet = this.wallets.get(senderWalletId)!;
      const recipientWallet = this.wallets.get(recipientWalletId)!;
      if (senderWallet.status !== "ACTIVE") {
        throw new Error(`Sender wallet is ${senderWallet.status}.`);
      }
      if (recipientWallet.status !== "ACTIVE") {
        throw new Error(`Recipient wallet is ${recipientWallet.status}.`);
      }

      const senderSnap = this.snapshots.get(senderWalletId)!;
      const recipientSnap = this.snapshots.get(recipientWalletId)!;
      const totalDebit = params.amountMinor + feeMinor;
      if (senderSnap.availableMinor < totalDebit) {
        throw new Error("Insufficient available wallet balance.");
      }

      const senderAcctId = this.accountsByWallet.get(senderWalletId)!;
      const recipientAcctId = this.accountsByWallet.get(recipientWalletId)!;
      const feeAcctId = this.accountsByCode.get("SYS-FEE-REVENUE-NGN")!;

      const txId = this.nextId("ltx");
      const ref = `KYN-TRF-${this.seq.toString().padStart(6, "0")}`;
      const tx: LedgerTransaction = {
        id: txId,
        reference: ref,
        idempotencyKey: params.idempotencyKey,
        type: "PEER_TRANSFER",
        status: "SUCCESSFUL",
        currency: "NGN",
        amountMinor: params.amountMinor,
        feeMinor,
        initiatorUserId: params.senderUserId,
        parentTransactionId: null,
        description: params.narration,
        createdAt: new Date().toISOString(),
      };

      const postings: Array<{ accountId: string; direction: EntryDirection; amountMinor: number }> = [
        { accountId: senderAcctId, direction: "DEBIT", amountMinor: totalDebit },
        { accountId: recipientAcctId, direction: "CREDIT", amountMinor: params.amountMinor },
      ];
      if (feeMinor > 0) {
        postings.push({ accountId: feeAcctId, direction: "CREDIT", amountMinor: feeMinor });
      }

      this.postBalancedEntries(txId, postings);

      this.transactions.set(txId, tx);
      this.txByRef.set(ref, txId);
      this.txByIdempotency.set(params.idempotencyKey, txId);

      senderSnap.availableMinor -= totalDebit;
      senderSnap.updatedAt = new Date().toISOString();
      recipientSnap.availableMinor += params.amountMinor;
      recipientSnap.updatedAt = new Date().toISOString();

      return tx;
    });
  }

  async reverseOrRefund(params: {
    originalReference: string;
    reason: string;
    actorUserId: string;
    actorRole: string;
    isRefund?: boolean;
    idempotencyKey: string;
  }): Promise<LedgerTransaction> {
    if (params.actorRole !== "ADMIN") {
      throw new Error("Unauthorized: administrative role required for reversals.");
    }

    const existingId = this.txByIdempotency.get(params.idempotencyKey);
    if (existingId) return this.transactions.get(existingId)!;

    const origId = this.txByRef.get(params.originalReference);
    if (!origId) throw new Error("Original transaction not found.");
    const orig = this.transactions.get(origId)!;

    const origEntries = this.entries.filter((e) => e.transactionId === orig.id);
    const affectedWalletIds = origEntries
      .map((e) => this.accounts.get(e.ledgerAccountId)?.walletId)
      .filter((id): id is string => Boolean(id));

    return this.withWalletLocks(affectedWalletIds, () => {
      const targetStatus: FinancialLifecycleStatus = params.isRefund ? "REFUNDED" : "REVERSED";
      assertValidTransition(orig.status, targetStatus);

      const revId = this.nextId("ltx");
      const revRef = `KYN-REV-${this.seq.toString().padStart(6, "0")}`;

      this.postBalancedEntries(
        revId,
        origEntries.map((e) => ({
          accountId: e.ledgerAccountId,
          direction: e.direction === "DEBIT" ? "CREDIT" : "DEBIT",
          amountMinor: e.amountMinor,
        }))
      );

      for (const e of origEntries) {
        const acct = this.accounts.get(e.ledgerAccountId);
        if (acct?.walletId) {
          const snap = this.snapshots.get(acct.walletId)!;
          snap.availableMinor += e.direction === "DEBIT" ? e.amountMinor : -e.amountMinor;
          snap.updatedAt = new Date().toISOString();
        }
      }

      orig.status = targetStatus;
      const revTx: LedgerTransaction = {
        id: revId,
        reference: revRef,
        idempotencyKey: params.idempotencyKey,
        type: "REVERSAL",
        status: "SUCCESSFUL",
        currency: orig.currency,
        amountMinor: orig.amountMinor,
        feeMinor: 0,
        initiatorUserId: params.actorUserId,
        parentTransactionId: orig.id,
        description: params.reason,
        createdAt: new Date().toISOString(),
      };

      this.transactions.set(revId, revTx);
      this.txByRef.set(revRef, revId);
      this.txByIdempotency.set(params.idempotencyKey, revId);

      return revTx;
    });
  }

  verifyGlobalLedgerBalance(): { totalDebits: number; totalCredits: number; isBalanced: boolean } {
    let totalDebits = 0;
    let totalCredits = 0;
    for (const entry of this.entries) {
      if (entry.direction === "DEBIT") totalDebits += entry.amountMinor;
      else totalCredits += entry.amountMinor;
    }
    return { totalDebits, totalCredits, isBalanced: totalDebits === totalCredits };
  }

  getLedgerEntriesForTransaction(transactionId: string): readonly LedgerEntry[] {
    return this.entries.filter((e) => e.transactionId === transactionId);
  }
}
