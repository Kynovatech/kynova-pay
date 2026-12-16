import { TransactionList } from "@/components/dashboard/transaction-list";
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
          <TransactionList transactions={transactions} />
        </CardContent>
      </Card>
    </div>
  );
}
