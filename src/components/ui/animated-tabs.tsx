"use client";

import { motion } from "framer-motion";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

export function AnimatedTabs({
  tabs,
  layoutId = "kynova-tab-indicator",
  className,
}: {
  tabs: TabItem[];
  layoutId?: string;
  className?: string;
}) {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? "");
  const activeTab = tabs.find((t) => t.id === activeId) ?? tabs[0];

  return (
    <div className={cn("space-y-4", className)}>
      <div
        role="tablist"
        className="inline-flex flex-wrap gap-1 rounded-2xl border border-slate-200 bg-slate-100/80 p-1"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab?.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(tab.id)}
              className={cn(
                "relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm",
                isActive ? "text-white" : "text-slate-600 hover:text-slate-900"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId={layoutId}
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-brand-purple shadow-sm"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {activeTab && (
        <motion.div
          key={activeTab.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          {activeTab.content}
        </motion.div>
      )}
    </div>
  );
}
