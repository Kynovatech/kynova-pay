import Link from "next/link";
import { ArrowRight, Sparkles, Wifi } from "lucide-react";
import { QuickActionGrid } from "@/components/dashboard/quick-action-grid";
import { WalletBalanceCard } from "@/components/dashboard/wallet-balance-card";
import { FadeIn } from "@/components/motion/primitives";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { campusService } from "@/services/campus.service";
import { getServerCustomerWallet } from "@/services/wallet.server";

export default async function CustomerDashboardPage() {
  const [wallet, subscriptions] = await Promise.all([
    getServerCustomerWallet(),
    campusService.getSubscriptions(),
  ]);

  const activeCampusSub = subscriptions[0];

  return (
    <FadeIn className="space-y-6">
      {/* Live Wallet Balance */}
      <WalletBalanceCard wallet={wallet} />

      {/* Quick Actions */}
      <QuickActionGrid />

      {/* Campus Network Access */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Wifi className="h-5 w-5 text-brand-purple dark:text-purple-300" />
              Campus Network Access
            </CardTitle>
            <CardDescription>Institutional Wi-Fi and student connectivity.</CardDescription>
          </div>
          <Link
            href="/dashboard/campus"
            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-purple hover:underline dark:text-purple-300"
          >
            Manage <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          {activeCampusSub ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-surface-muted">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-slate-900 dark:text-white">
                  {activeCampusSub.planName}
                </p>
                <Badge variant="success">{activeCampusSub.status}</Badge>
              </div>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {activeCampusSub.institutionName}
              </p>
              <p className="mt-3 font-mono text-xs text-slate-700 dark:text-slate-200">
                Access Code: {activeCampusSub.accessCodePreview}
              </p>
            </div>
          ) : (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No active campus subscription.
            </p>
          )}

          <div className="flex items-start gap-3 rounded-xl border border-amber-300/40 bg-amber-50/70 p-4 text-xs dark:border-brand-gold/25 dark:bg-brand-gold/10">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" />
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">
                Campus Semester Pass
              </p>
              <p className="mt-1 text-slate-600 dark:text-slate-300">
                Renew directly from your Kynova Wallet with instant access code activation.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </FadeIn>
  );
}
