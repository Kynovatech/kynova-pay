import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { customerNavItems } from "@/config/navigation";
import { getServerCustomerProfile } from "@/services/profile.service";

export default async function CustomerLayout({ children }: { children: ReactNode }) {
  const profile = await getServerCustomerProfile();

  return (
    <AppShell
      workspaceLabel="Customer Portal"
      userName={profile.isDemo ? undefined : profile.displayName}
      navItems={customerNavItems}
    >
      {children}
    </AppShell>
  );
}
