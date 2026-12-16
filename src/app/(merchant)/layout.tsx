import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { merchantNavItems } from "@/config/navigation";

export default function MerchantLayout({ children }: { children: ReactNode }) {
  return (
    <AppShell workspaceLabel="Kynova Business" navItems={merchantNavItems}>
      {children}
    </AppShell>
  );
}
