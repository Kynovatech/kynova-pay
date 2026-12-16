"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useTheme } from "@/components/providers/theme-provider";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface CashflowPoint {
  month: string;
  inflowNaira: number;
  outflowNaira: number;
}

type TimeRange = "weekly" | "monthly" | "6m";

const WEEKLY_DATA: CashflowPoint[] = [
  { month: "Mon", inflowNaira: 18500, outflowNaira: 6200 },
  { month: "Tue", inflowNaira: 9000, outflowNaira: 4800 },
  { month: "Wed", inflowNaira: 24000, outflowNaira: 11200 },
  { month: "Thu", inflowNaira: 12000, outflowNaira: 9500 },
  { month: "Fri", inflowNaira: 38000, outflowNaira: 14800 },
  { month: "Sat", inflowNaira: 16000, outflowNaira: 7400 },
  { month: "Sun", inflowNaira: 22000, outflowNaira: 5100 },
];

const CATEGORY_BREAKDOWN = [
  { label: "Campus Wi-Fi", share: 28, color: "bg-brand-purple" },
  { label: "Utilities & Bills", share: 36, color: "bg-brand-gold" },
  { label: "Merchant QR", share: 22, color: "bg-indigo-500" },
  { label: "Airtime & Data", share: 14, color: "bg-emerald-500" },
] as const;

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    name?: string;
    value?: number;
    color?: string;
  }>;
  label?: string;
}

function CashflowTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  return (
    <div className="rounded-xl border border-white/15 bg-brand-navy px-3.5 py-2.5 text-xs text-white shadow-xl">
      <p className="mb-1.5 font-semibold text-brand-gold">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center justify-between gap-4 py-0.5">
          <span className="text-slate-300">{entry.name}:</span>
          <span className="font-mono font-semibold">
            ₦{Number(entry.value ?? 0).toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

export function IncomeSpendingChart({ data }: { data: CashflowPoint[] }) {
  const [range, setRange] = useState<TimeRange>("6m");
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const chartData =
    range === "weekly" ? WEEKLY_DATA : range === "monthly" ? data.slice(-3) : data;

  const totalInflow = chartData.reduce((sum, p) => sum + p.inflowNaira, 0);
  const totalOutflow = chartData.reduce((sum, p) => sum + p.outflowNaira, 0);

  return (
    <Card>
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <CardTitle>Financial Analytics</CardTitle>
            <Badge variant="demo">Demo Analytics</Badge>
          </div>
          <CardDescription className="mt-1">
            Inflow vs. spending activity in Nigerian Naira (NGN).
          </CardDescription>
        </div>

        <div className="flex items-center gap-1 self-start rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-white/10 dark:bg-surface-muted sm:self-auto">
          {(
            [
              { id: "weekly", label: "Weekly" },
              { id: "monthly", label: "Quarterly" },
              { id: "6m", label: "6 Months" },
            ] as const
          ).map((tab) => {
            const active = range === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setRange(tab.id)}
                className={cn(
                  "relative rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  active
                    ? "text-slate-900 dark:text-white"
                    : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="cashflow-range-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-lg bg-white shadow-xs dark:bg-brand-purple"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 dark:border-white/10 dark:bg-surface-muted">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Period Inflow</p>
            <p className="mt-1 font-mono text-lg font-bold text-brand-purple dark:text-purple-300">
              ₦{totalInflow.toLocaleString()}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 dark:border-white/10 dark:bg-surface-muted">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Period Spending</p>
            <p className="mt-1 font-mono text-lg font-bold text-amber-600 dark:text-brand-gold">
              ₦{totalOutflow.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="kynovaInflow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#7C3AED" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="kynovaOutflow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EAB308" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#EAB308" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke={isDark ? "rgba(148,163,184,0.14)" : "#E2E8F0"}
                vertical={false}
              />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 12, fill: isDark ? "#94A3B8" : "#64748B" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: isDark ? "#94A3B8" : "#64748B" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) => `₦${Math.round(v / 1000)}k`}
              />
              <Tooltip content={<CashflowTooltip />} />
              <Area
                type="monotone"
                dataKey="inflowNaira"
                name="Inflow"
                stroke={isDark ? "#A855F7" : "#4C1D95"}
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#kynovaInflow)"
              />
              <Area
                type="monotone"
                dataKey="outflowNaira"
                name="Spending"
                stroke="#C89B3C"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#kynovaOutflow)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Spending Category Distribution */}
        <div className="border-t border-slate-200/80 pt-4 dark:border-white/10">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              Spending Categories
            </span>
            <span className="text-slate-500 dark:text-slate-400">Illustration breakdown</span>
          </div>
          <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
            {CATEGORY_BREAKDOWN.map((cat) => (
              <div
                key={cat.label}
                style={{ width: `${cat.share}%` }}
                className={cat.color}
                title={`${cat.label}: ${cat.share}%`}
              />
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs">
            {CATEGORY_BREAKDOWN.map((cat) => (
              <div key={cat.label} className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <span className={`h-2 w-2 rounded-full ${cat.color}`} />
                <span>{cat.label}</span>
                <span className="font-mono font-semibold text-slate-900 dark:text-white">
                  {cat.share}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
