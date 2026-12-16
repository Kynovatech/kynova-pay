import { TransactionList } from "@/components/dashboard/transaction-list";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBanner } from "@/components/ui/demo-banner";
import { walletService } from "@/services/wallet.service";

export default async function AdminTransactionsPage() {
  const transactions = await walletService.getTransactions();

  return (
    <div className="space-y-6">
      <DemoBanner />
      <Card>
        <CardHeader>
          <CardTitle>Platform Transactions Monitor</CardTitle>
          <CardDescription>Demo ledger entries for administrative layout preview.</CardDescription>
        </CardHeader>
        <CardContent>
          <TransactionList transactions={transactions} />
        </CardContent>
      </Card>
    </div>
  );
}
