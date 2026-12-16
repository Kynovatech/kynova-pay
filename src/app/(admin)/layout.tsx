import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { adminNavItems } from "@/config/navigation";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <AppShell workspaceLabel="Administration" navItems={adminNavItems}>
      {children}
    </AppShell>
  );
}
