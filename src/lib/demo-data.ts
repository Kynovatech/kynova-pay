import type {
  CampusPlan,
  CampusSubscription,
  DigitalServiceItem,
  InvoiceItem,
  NotificationItem,
  PaymentLinkItem,
  TransactionRecord,
  UserProfile,
  WalletAccount,
} from "@/types/domain";

export const DEMO_USER: UserProfile = {
  id: "usr-001",
  fullName: "Ibrahim Musa",
  email: "kynova@gmail.com",
  phone: "+234 800 000 0000",
  role: "CUSTOMER",
  kycTier: "TIER_2",
  isVerified: true,
};

export const DEMO_WALLET: WalletAccount = {
  id: "wal-ngn-001",
  currency: "NGN",
  availableBalanceKobo: 0,
  pendingBalanceKobo: 0,
  accountReference: "KP-904218",
  status: "ACTIVE",
  updatedAt: "2026-12-16T10:30:00.000Z",
};

export const DEMO_TRANSACTIONS: TransactionRecord[] = [
  {
    id: "tx-001",
    reference: "KYN-884120",
    type: "CAMPUS_SUBSCRIPTION",
    direction: "DEBIT",
    amountKobo: 4_500_00,
    feeKobo: 0,
    status: "SETTLED",
    counterparty: "Kynova Campus Wi-Fi",
    description: "Monthly Campus Unlimited Plan",
    createdAt: "2026-12-16T09:15:00.000Z",
  },
  {
    id: "tx-002",
    reference: "KYN-884119",
    type: "WALLET_FUNDING",
    direction: "CREDIT",
    amountKobo: 50_000_00,
    feeKobo: 0,
    status: "SETTLED",
    counterparty: "Bank Transfer Funding",
    description: "Wallet Top-up",
    createdAt: "2026-12-15T16:40:00.000Z",
  },
  {
    id: "tx-003",
    reference: "KYN-884118",
    type: "SERVICE_PURCHASE",
    direction: "DEBIT",
    amountKobo: 2_500_00,
    feeKobo: 0,
    status: "SETTLED",
    counterparty: "Mobile Data Bundle",
    description: "10GB 30-Day Data Plan",
    createdAt: "2026-12-14T13:20:00.000Z",
  },
  {
    id: "tx-004",
    reference: "KYN-884117",
    type: "MERCHANT_PAYMENT",
    direction: "DEBIT",
    amountKobo: 12_750_00,
    feeKobo: 50_00,
    status: "PENDING",
    counterparty: "Campus Bookshop Hub",
    description: "Merchant QR Checkout",
    createdAt: "2026-12-14T11:05:00.000Z",
  },
  {
    id: "tx-005",
    reference: "KYN-884116",
    type: "SERVICE_PURCHASE",
    direction: "DEBIT",
    amountKobo: 15_000_00,
    feeKobo: 100_00,
    status: "SETTLED",
    counterparty: "Prepaid Electricity Token",
    description: "Utility Meter Top-up",
    createdAt: "2026-12-12T18:50:00.000Z",
  },
];

export const DEMO_DIGITAL_SERVICES: DigitalServiceItem[] = [
  {
    id: "srv-airtime",
    category: "AIRTIME",
    name: "Instant Airtime",
    provider: "Multi-Network Aggregator",
    description: "Top up major Nigerian mobile networks with instant delivery.",
    minAmountKobo: 100_00,
    available: true,
  },
  {
    id: "srv-data",
    category: "DATA",
    name: "Mobile Data Bundles",
    provider: "Multi-Network Aggregator",
    description: "Affordable daily, weekly, and monthly data plans.",
    minAmountKobo: 300_00,
    available: true,
  },
  {
    id: "srv-power",
    category: "ELECTRICITY",
    name: "Electricity Prepaid & Postpaid",
    provider: "DisCo Utility Gateway",
    description: "Generate electricity meter tokens with transparent fee breakdown.",
    minAmountKobo: 1_000_00,
    available: true,
  },
  {
    id: "srv-cable",
    category: "CABLE_TV",
    name: "Cable & Entertainment",
    provider: "Digital Broadcast Gateway",
    description: "Renew television bouquets and digital entertainment packages.",
    minAmountKobo: 2_000_00,
    available: true,
  },
];

export const DEMO_CAMPUS_PLANS: CampusPlan[] = [
  {
    id: "cmp-plan-weekly",
    institutionName: "Kynova Partner University",
    planName: "Campus Weekly Sprint",
    durationLabel: "7 Days",
    bandwidthLabel: "Up to 25 Mbps",
    priceKobo: 1_500_00,
  },
  {
    id: "cmp-plan-monthly",
    institutionName: "Kynova Partner University",
    planName: "Campus Monthly Scholar",
    durationLabel: "30 Days",
    bandwidthLabel: "Up to 50 Mbps",
    priceKobo: 4_500_00,
  },
  {
    id: "cmp-plan-semester",
    institutionName: "Kynova Partner University",
    planName: "Semester Unlimited",
    durationLabel: "120 Days",
    bandwidthLabel: "Up to 75 Mbps",
    priceKobo: 15_000_00,
  },
];

export const DEMO_CAMPUS_SUBSCRIPTIONS: CampusSubscription[] = [
  {
    id: "cmp-sub-001",
    institutionName: "Kynova Partner University",
    planName: "Campus Monthly Scholar",
    status: "ACTIVE",
    expiresAt: "2027-01-15T23:59:59.000Z",
    accessCodePreview: "KP-WIFI-••••-4920",
  },
];

export const DEMO_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-001",
    title: "Welcome to Kynova Pay",
    message: "Your Kynova Pay account is ready. Explore Wallet, Payments, Campus, and Services.",
    category: "SYSTEM",
    read: false,
    createdAt: "2026-12-16T08:00:00.000Z",
  },
  {
    id: "notif-002",
    title: "Campus Wi-Fi Subscription Active",
    message: "Your Campus Monthly Scholar plan is active until Jan 15, 2027.",
    category: "CAMPUS",
    read: false,
    createdAt: "2026-12-16T09:16:00.000Z",
  },
  {
    id: "notif-003",
    title: "Security Checklist Reminder",
    message: "Review your two-factor authentication preferences in Security Settings.",
    category: "SECURITY",
    read: true,
    createdAt: "2026-12-14T14:00:00.000Z",
  },
];

export const DEMO_PAYMENT_LINKS: PaymentLinkItem[] = [
  {
    id: "pl-001",
    title: "Campus Tech Workshop Ticket",
    slug: "campus-tech-workshop",
    amountKobo: 5_000_00,
    status: "ACTIVE",
    createdAt: "2026-12-10T10:00:00.000Z",
  },
  {
    id: "pl-002",
    title: "Flexible Merchant Checkout",
    slug: "merchant-flexible",
    amountKobo: null,
    status: "ACTIVE",
    createdAt: "2026-12-08T14:30:00.000Z",
  },
];

export const DEMO_INVOICES: InvoiceItem[] = [
  {
    id: "inv-001",
    invoiceNumber: "INV-2026-014",
    customerName: "Zaria Digital Studio",
    amountKobo: 85_000_00,
    status: "ISSUED",
    dueDate: "2026-12-28T00:00:00.000Z",
  },
  {
    id: "inv-002",
    invoiceNumber: "INV-2026-013",
    customerName: "Northern Hub Logistics",
    amountKobo: 120_000_00,
    status: "PAID",
    dueDate: "2026-12-10T00:00:00.000Z",
  },
];

export const DEMO_CASHFLOW_SERIES = [
  { month: "Jul", inflowNaira: 95000, outflowNaira: 52000 },
  { month: "Aug", inflowNaira: 120000, outflowNaira: 68000 },
  { month: "Sep", inflowNaira: 110000, outflowNaira: 74000 },
  { month: "Oct", inflowNaira: 145000, outflowNaira: 81000 },
  { month: "Nov", inflowNaira: 162000, outflowNaira: 89000 },
  { month: "Dec", inflowNaira: 173500, outflowNaira: 94750 },
];
