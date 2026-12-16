import {
  ArrowDownLeft,
  ArrowLeftRight,
  BarChart3,
  Bell,
  Building2,
  FileText,
  Globe,
  HelpCircle,
  LayoutDashboard,
  Link2,
  Phone,
  Receipt,
  ScrollText,
  Send,
  Settings,
  ShieldCheck,
  Smartphone,
  User,
  Users,
  Wallet,
  Wifi,
} from "lucide-react";
import type { NavItem } from "@/config/navigation";

const iconMap = {
  "layout-dashboard": LayoutDashboard,
  wallet: Wallet,
  "arrow-left-right": ArrowLeftRight,
  "arrow-down-left": ArrowDownLeft,
  send: Send,
  smartphone: Smartphone,
  phone: Phone,
  globe: Globe,
  receipt: Receipt,
  wifi: Wifi,
  bell: Bell,
  user: User,
  "shield-check": ShieldCheck,
  "building-2": Building2,
  "link-2": Link2,
  "file-text": FileText,
  "bar-chart-3": BarChart3,
  settings: Settings,
  users: Users,
  "scroll-text": ScrollText,
  "help-circle": HelpCircle,
} as const;

export function NavIcon({ name, className }: { name: NavItem["iconName"]; className?: string }) {
  const Icon = iconMap[name];
  return <Icon className={className} aria-hidden="true" />;
}
