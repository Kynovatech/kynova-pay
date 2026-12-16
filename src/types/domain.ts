export type UserRole = "CUSTOMER" | "MERCHANT_OWNER" | "MERCHANT_STAFF" | "ADMIN";

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  kycTier: "TIER_1" | "TIER_2" | "TIER_3";
  isVerified: boolean;
}

export interface WalletAccount {
  id: string;
  currency: "NGN";
  availableBalanceKobo: number;
  pendingBalanceKobo: number;
  accountReference: string;
  status: "ACTIVE" | "FROZEN";
  updatedAt: string;
}

export type TransactionType =
  | "WALLET_FUNDING"
  | "TRANSFER_OUT"
  | "TRANSFER_IN"
  | "MERCHANT_PAYMENT"
  | "SERVICE_PURCHASE"
  | "CAMPUS_SUBSCRIPTION";

export type TransactionStatus = "SETTLED" | "PENDING" | "FAILED" | "REVERSED";

export interface TransactionRecord {
  id: string;
  reference: string;
  type: TransactionType;
  direction: "CREDIT" | "DEBIT";
  amountKobo: number;
  feeKobo: number;
  status: TransactionStatus;
  counterparty: string;
  description: string;
  createdAt: string;
}

export interface DigitalServiceItem {
  id: string;
  category: "AIRTIME" | "DATA" | "ELECTRICITY" | "CABLE_TV";
  name: string;
  provider: string;
  description: string;
  minAmountKobo: number;
  available: boolean;
}

export interface CampusPlan {
  id: string;
  institutionName: string;
  planName: string;
  durationLabel: string;
  bandwidthLabel: string;
  priceKobo: number;
}

export interface CampusSubscription {
  id: string;
  institutionName: string;
  planName: string;
  status: "ACTIVE" | "EXPIRED" | "PENDING_PROVISIONING";
  expiresAt: string;
  accessCodePreview: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  category: "SECURITY" | "TRANSACTION" | "CAMPUS" | "SYSTEM";
  read: boolean;
  createdAt: string;
}

export interface PaymentLinkItem {
  id: string;
  title: string;
  slug: string;
  amountKobo: number | null;
  status: "ACTIVE" | "PAUSED";
  createdAt: string;
}

export interface InvoiceItem {
  id: string;
  invoiceNumber: string;
  customerName: string;
  amountKobo: number;
  status: "DRAFT" | "ISSUED" | "PAID" | "OVERDUE";
  dueDate: string;
}

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  meta: {
    requestId: string;
    timestamp: string;
  };
}

export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
  };
}
