import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { formatDateTime, formatNairaFromKobo } from "@/lib/utils";
import type { TransactionRecord, TransactionStatus } from "@/types/domain";

const statusVariantMap: Record<TransactionStatus, "success" | "warning" | "destructive" | "secondary"> = {
  SETTLED: "success",
  PENDING: "warning",
  FAILED: "destructive",
  REVERSED: "secondary",
};

export function TransactionList({ transactions }: { transactions: TransactionRecord[] }) {
  if (transactions.length === 0) {
    return (
      <EmptyState
        title="No transactions yet"
        description="Your wallet funding, transfers, service purchases, and campus subscriptions will appear here."
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase dark:border-white/10 dark:text-slate-400">
            <th className="py-3 pr-4">Activity</th>
            <th className="hidden py-3 pr-4 sm:table-cell">Reference</th>
            <th className="hidden py-3 pr-4 md:table-cell">Date</th>
            <th className="py-3 pr-4">Status</th>
            <th className="py-3 text-right">Amount</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-white/10">
          {transactions.map((tx) => {
            const isCredit = tx.direction === "CREDIT";
            return (
              <tr key={tx.id} className="transition-colors hover:bg-slate-50/80 dark:hover:bg-white/5">
                <td className="py-3.5 pr-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={
                        isCredit
                          ? "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                          : "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-300"
                      }
                    >
                      {isCredit ? (
                        <ArrowDownLeft className="h-4 w-4" />
                      ) : (
                        <ArrowUpRight className="h-4 w-4" />
                      )}
                    </span>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">{tx.counterparty}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{tx.description}</p>
                    </div>
                  </div>
                </td>
                <td className="hidden py-3.5 pr-4 font-mono text-xs text-slate-500 dark:text-slate-400 sm:table-cell">
                  {tx.reference}
                </td>
                <td className="hidden py-3.5 pr-4 text-xs text-slate-500 dark:text-slate-400 md:table-cell">
                  {formatDateTime(tx.createdAt)}
                </td>
                <td className="py-3.5 pr-4">
                  <Badge variant={statusVariantMap[tx.status]}>{tx.status}</Badge>
                </td>
                <td
                  className={`py-3.5 text-right font-mono font-semibold ${
                    isCredit
                      ? "text-emerald-700 dark:text-emerald-400"
                      : "text-slate-900 dark:text-white"
                  }`}
                >
                  {isCredit ? "+" : "-"}
                  {formatNairaFromKobo(tx.amountKobo)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
