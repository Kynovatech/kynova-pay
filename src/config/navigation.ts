export interface NavItem {
  label: string;
  href: string;
  section?: string;
  iconName:
    | "layout-dashboard"
    | "wallet"
    | "arrow-left-right"
    | "arrow-down-left"
    | "send"
    | "smartphone"
    | "phone"
    | "globe"
    | "receipt"
    | "wifi"
    | "bell"
    | "user"
    | "shield-check"
    | "building-2"
    | "link-2"
    | "file-text"
    | "bar-chart-3"
    | "settings"
    | "users"
    | "scroll-text"
    | "help-circle";
}

export const marketingNavLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const customerNavItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", section: "Overview", iconName: "layout-dashboard" },
  { label: "Wallet", href: "/dashboard/wallet", section: "Financial", iconName: "wallet" },
  { label: "Transactions", href: "/dashboard/transactions", section: "Financial", iconName: "arrow-left-right" },
  { label: "Payments", href: "/dashboard/payments", section: "Financial", iconName: "send" },
  { label: "Funding", href: "/dashboard/fund-wallet", section: "Financial", iconName: "arrow-down-left" },
  { label: "All Services", href: "/dashboard/services", section: "Services", iconName: "smartphone" },
  { label: "Airtime", href: "/dashboard/services/airtime", section: "Services", iconName: "phone" },
  { label: "Data", href: "/dashboard/services/data", section: "Services", iconName: "globe" },
  { label: "Bills", href: "/dashboard/services/bills", section: "Services", iconName: "receipt" },
  { label: "Campus Network", href: "/dashboard/campus", section: "Kynova Ecosystem", iconName: "wifi" },
  { label: "Business Services", href: "/business", section: "Kynova Ecosystem", iconName: "building-2" },
  { label: "Notifications", href: "/dashboard/notifications", section: "Account", iconName: "bell" },
  { label: "Profile", href: "/dashboard/profile", section: "Account", iconName: "user" },
  { label: "Security", href: "/dashboard/security", section: "Account", iconName: "shield-check" },
  { label: "Settings", href: "/dashboard/settings", section: "Account", iconName: "settings" },
  { label: "Help & Support", href: "/dashboard/support", section: "Account", iconName: "help-circle" },
];

export const merchantNavItems: NavItem[] = [
  { label: "Business Home", href: "/business", iconName: "building-2" },
  { label: "Overview", href: "/business/overview", iconName: "layout-dashboard" },
  { label: "Transactions", href: "/business/transactions", iconName: "arrow-left-right" },
  { label: "Payment Links", href: "/business/payment-links", iconName: "link-2" },
  { label: "Invoices", href: "/business/invoices", iconName: "file-text" },
  { label: "Reports", href: "/business/reports", iconName: "bar-chart-3" },
  { label: "Settings", href: "/business/settings", iconName: "settings" },
];

export const adminNavItems: NavItem[] = [
  { label: "Admin Home", href: "/admin", iconName: "shield-check" },
  { label: "Customers", href: "/admin/customers", iconName: "users" },
  { label: "Transactions", href: "/admin/transactions", iconName: "arrow-left-right" },
  { label: "Merchants", href: "/admin/merchants", iconName: "building-2" },
  { label: "Services", href: "/admin/services", iconName: "smartphone" },
  { label: "Campus", href: "/admin/campus", iconName: "wifi" },
  { label: "Audit Logs", href: "/admin/audit-logs", iconName: "scroll-text" },
  { label: "Settings", href: "/admin/settings", iconName: "settings" },
];
