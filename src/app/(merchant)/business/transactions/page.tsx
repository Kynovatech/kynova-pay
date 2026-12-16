import { TransactionList } from "@/components/dashboard/transaction-list";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBanner } from "@/components/ui/demo-banner";
import { walletService } from "@/services/wallet.service";

export default async function BusinessTransactionsPage() {
  const transactions = await walletService.getTransactions();

  return (
    <div className="space-y-6">
      <DemoBanner />
      <Card>
        <CardHeader>
          <CardTitle>Merchant Transactions</CardTitle>
          <CardDescription>Collection records and settlement status.</CardDescription>
        </CardHeader>
        <CardContent>
          <TransactionList transactions={transactions} />
        </CardContent>
      </Card>
    </div>
  );
}
