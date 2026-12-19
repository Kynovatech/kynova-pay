import { TransactionHistoryClient } from "@/components/dashboard/transaction-history-client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { transactionService } from "@/services/transaction.service";

export default async function TransactionsPage() {
  const { items: transactions } = await transactionService.listCustomerTransactions();

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>
            Live ledger-backed transaction history for your Kynova Wallet.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <TransactionHistoryClient transactions={transactions} />
        </CardContent>
      </Card>
    </div>
  );
}
