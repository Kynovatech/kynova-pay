import Link from "next/link";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { WalletBalanceCard } from "@/components/dashboard/wallet-balance-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getServerCustomerWallet } from "@/services/wallet.server";

export default async function WalletPage() {
  const wallet = await getServerCustomerWallet();

  return (
    <div className="space-y-6">
      <WalletBalanceCard wallet={wallet} />

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Fund Wallet</CardTitle>
            <CardDescription>
              Initiate a pending wallet funding reference verified by server-side webhook settlement.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/dashboard/wallet/fund">
              <Button className="gap-1.5">
                <ArrowDownLeft className="h-4 w-4" />
                Open Fund Wallet
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Send Transfer</CardTitle>
            <CardDescription>
              Transfer NGN between active Kynova wallets via atomic double-entry ledger postings.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/dashboard/payments">
              <Button variant="outline" className="gap-1.5">
                <ArrowUpRight className="h-4 w-4" />
                Send Payment
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
