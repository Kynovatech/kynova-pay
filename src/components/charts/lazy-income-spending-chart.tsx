"use client";

import dynamic from "next/dynamic";
import type { CashflowPoint } from "@/components/charts/income-spending-chart";
import { Skeleton } from "@/components/ui/skeleton";

const IncomeSpendingChart = dynamic(
  () =>
    import("@/components/charts/income-spending-chart").then((mod) => mod.IncomeSpendingChart),
  {
    ssr: false,
    loading: () => <Skeleton className="h-[410px] w-full rounded-2xl" />,
  }
);

export function LazyIncomeSpendingChart({ data }: { data: CashflowPoint[] }) {
  return <IncomeSpendingChart data={data} />;
}
