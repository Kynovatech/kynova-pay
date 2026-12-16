import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { customerNavItems } from "@/config/navigation";

export default function CustomerLayout({ children }: { children: ReactNode }) {
  return (
    <AppShell workspaceLabel="Customer Portal" navItems={customerNavItems}>
      {children}
    </AppShell>
  );
}
