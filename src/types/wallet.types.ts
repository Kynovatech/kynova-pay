export interface LedgerSummary {
  walletId: string;
  currency: string;
  availableMinor: number;
  pendingMinor: number;
  accountReference: string;
  isDemo: boolean;
}
