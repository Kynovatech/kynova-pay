"use client";

import { ArrowDownLeft, ArrowUpRight, Download, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { formatDateTime, formatNairaFromKobo } from "@/lib/utils";
import type { TransactionRecord, TransactionStatus } from "@/types/domain";

type FilterCategory = "ALL" | "FUNDING" | "TRANSFERS" | "PAYMENTS" | "REFUNDS" | "REVERSALS";

const FILTER_TABS: Array<{ id: FilterCategory; label: string }> = [
  { id: "ALL", label: "All" },
  { id: "FUNDING", label: "Funding" },
  { id: "TRANSFERS", label: "Transfers" },
  { id: "PAYMENTS", label: "Payments" },
  { id: "REFUNDS", label: "Refunds" },
  { id: "REVERSALS", label: "Reversals" },
];

const statusVariantMap: Record<TransactionStatus, "success" | "warning" | "destructive" | "secondary"> = {
  SETTLED: "success",
  PENDING: "warning",
  FAILED: "destructive",
  REVERSED: "secondary",
};

const PAGE_SIZE = 10;

export function TransactionHistoryClient({ transactions }: { transactions: TransactionRecord[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterCategory>("ALL");
  const [page, setPage] = useState(1);
  const [selectedTx, setSelectedTx] = useState<TransactionRecord | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return transactions.filter((tx) => {
      if (filter === "FUNDING" && tx.type !== "WALLET_FUNDING") return false;
      if (filter === "TRANSFERS" && tx.type !== "TRANSFER_IN" && tx.type !== "TRANSFER_OUT") {
        return false;
      }
      if (
        filter === "PAYMENTS" &&
        tx.type !== "MERCHANT_PAYMENT" &&
        tx.type !== "SERVICE_PURCHASE" &&
        tx.type !== "CAMPUS_SUBSCRIPTION"
      ) {
        return false;
      }
      if (filter === "REVERSALS" && tx.status !== "REVERSED") return false;
      if (filter === "REFUNDS" && !tx.description.toLowerCase().includes("refund")) return false;

      if (!q) return true;
      return (
        tx.reference.toLowerCase().includes(q) ||
        tx.counterparty.toLowerCase().includes(q) ||
        tx.description.toLowerCase().includes(q)
      );
    });
  }, [transactions, filter, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  function downloadReceipt(tx: TransactionRecord) {
    const lines = [
      "KYNOVA PAY — TRANSACTION RECEIPT",
      "================================",
      `Reference:    ${tx.reference}`,
      `Type:         ${tx.type}`,
      `Status:       ${tx.status}`,
      `Direction:    ${tx.direction}`,
      `Amount:       ${formatNairaFromKobo(tx.amountKobo)}`,
      `Fee:          ${formatNairaFromKobo(tx.feeKobo)}`,
      `Counterparty: ${tx.counterparty}`,
      `Description:  ${tx.description}`,
      `Date:         ${formatDateTime(tx.createdAt)}`,
      "================================",
      "Kynova Technologies Enterprise",
    ].join("\n");

    const blob = new Blob([lines], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `kynova-receipt-${tx.reference}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-5">
      {/* Search & Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute top-3.5 left-3 h-4 w-4 text-slate-400" />
          <Input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search reference or description..."
            className="pl-9"
            aria-label="Search transactions"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilter(tab.id);
                setPage(1);
              }}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                filter === tab.id
                  ? "bg-brand-purple text-white"
                  : "bg-surface-muted text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table or Empty State */}
      {pageItems.length === 0 ? (
        <EmptyState
          title="No transactions yet"
          description="Your wallet funding, internal transfers, payments, and reversals will appear here once settled."
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs font-semibold text-slate-500 uppercase dark:text-slate-400">
                <th className="py-3 pr-4">Activity</th>
                <th className="hidden py-3 pr-4 sm:table-cell">Reference</th>
                <th className="hidden py-3 pr-4 md:table-cell">Date</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {pageItems.map((tx) => {
                const isCredit = tx.direction === "CREDIT";
                return (
                  <tr
                    key={tx.id}
                    onClick={() => setSelectedTx(tx)}
                    className="cursor-pointer transition-colors hover:bg-slate-50/80 dark:hover:bg-white/5"
                  >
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
                        <div className="min-w-0">
                          <p className="truncate font-medium text-slate-900 dark:text-white">
                            {tx.counterparty}
                          </p>
                          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                            {tx.description}
                          </p>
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
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-border pt-4 text-xs text-slate-500">
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              Next
            </Button>
          </div>
        </div>
      )}

      {/* Transaction Detail & Receipt Modal */}
      {selectedTx && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Transaction details"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-2xl border border-border bg-white p-6 shadow-2xl dark:bg-surface-elevated">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Transaction Details
              </h3>
              <button
                type="button"
                onClick={() => setSelectedTx(null)}
                aria-label="Close details"
                className="rounded-lg p-1 text-slate-500 hover:bg-surface-muted"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Reference</span>
                <span className="font-mono font-semibold">{selectedTx.reference}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Amount</span>
                <span className="font-mono font-bold">
                  {formatNairaFromKobo(selectedTx.amountKobo)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Fee</span>
                <span className="font-mono">{formatNairaFromKobo(selectedTx.feeKobo)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Status</span>
                <Badge variant={statusVariantMap[selectedTx.status]}>{selectedTx.status}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Date</span>
                <span>{formatDateTime(selectedTx.createdAt)}</span>
              </div>
              <div className="pt-1 text-xs text-slate-500">{selectedTx.description}</div>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <Button variant="outline" size="sm" onClick={() => setSelectedTx(null)}>
                Close
              </Button>
              <Button size="sm" className="gap-1.5" onClick={() => downloadReceipt(selectedTx)}>
                <Download className="h-3.5 w-3.5" />
                Download Receipt
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
