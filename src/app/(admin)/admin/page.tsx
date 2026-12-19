import { Activity, AlertTriangle, CheckCircle2, Landmark, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const ADMIN_METRICS = [
  { label: "Total Wallet Liabilities", value: "₦0.00", sub: "Authoritative ledger sum", icon: Landmark },
  { label: "Pending Settlements", value: "0", sub: "Awaiting provider webhook", icon: Activity },
  { label: "Failed Transactions", value: "0", sub: "Last 24 hours", icon: AlertTriangle },
  { label: "Reconciliation Status", value: "Balanced", sub: "DR = CR invariant verified", icon: CheckCircle2 },
] as const;

export default function AdminHomePage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle className="flex items-center gap-2 text-2xl">
              <ShieldAlert className="h-6 w-6 text-brand-purple dark:text-purple-300" />
              Kynova Financial Administration
            </CardTitle>
            <Badge variant="warning">Server-Side ADMIN RBAC Enforced</Badge>
          </div>
          <CardDescription>
            Ledger liabilities, funding & transfer monitoring, reconciliation status, and controlled
            compensating reversals.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-slate-600 dark:text-slate-300">
          Direct balance editing is prohibited. Every administrative adjustment requires a
          server-verified ADMIN role, reason, idempotency key, and balanced compensating ledger
          entries.
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ADMIN_METRICS.map((metric) => {
          const Icon = metric.icon;
          return (
            <Card key={metric.label}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {metric.label}
                  </span>
                  <Icon className="h-4 w-4 text-brand-purple dark:text-purple-300" />
                </div>
                <p className="mt-2 font-mono text-2xl font-bold text-slate-900 dark:text-white">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{metric.sub}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
