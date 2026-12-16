"use client";

import Link from "next/link";
import { Bell, Palette, ShieldCheck, User } from "lucide-react";
import { useState } from "react";
import { FadeIn } from "@/components/motion/primitives";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeSwitcher } from "@/components/ui/theme-switcher";

export default function CustomerSettingsPage() {
  const [txAlerts, setTxAlerts] = useState(true);
  const [campusAlerts, setCampusAlerts] = useState(true);

  return (
    <FadeIn className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-brand-navy dark:text-white">
          Account Settings
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Customize your appearance, notification alerts, and security preferences.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5 text-brand-purple dark:text-purple-300" />
              Appearance & Theme
            </CardTitle>
            <CardDescription>
              Switch between Light, Dark, or System appearance. Saved automatically.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ThemeSwitcher variant="segmented" />
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Dark mode uses deep navy surfaces with purple and gold accents for comfortable
              low-light viewing.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-brand-purple dark:text-purple-300" />
              Notification Preferences
            </CardTitle>
            <CardDescription>Control alerts for wallet activity and campus plans.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <label className="flex items-center justify-between rounded-xl border border-border p-3 text-sm cursor-pointer">
              <span className="font-medium text-slate-800 dark:text-slate-200">
                Wallet & Transaction Alerts
              </span>
              <input
                type="checkbox"
                checked={txAlerts}
                onChange={(e) => setTxAlerts(e.target.checked)}
                className="h-4 w-4 accent-brand-purple"
              />
            </label>
            <label className="flex items-center justify-between rounded-xl border border-border p-3 text-sm cursor-pointer">
              <span className="font-medium text-slate-800 dark:text-slate-200">
                Campus Wi-Fi Renewal Reminders
              </span>
              <input
                type="checkbox"
                checked={campusAlerts}
                onChange={(e) => setCampusAlerts(e.target.checked)}
                className="h-4 w-4 accent-brand-purple"
              />
            </label>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Link href="/dashboard/profile">
          <Card className="transition-colors hover:border-brand-purple/40">
            <CardContent className="flex items-center gap-3 p-5">
              <User className="h-5 w-5 text-brand-purple dark:text-purple-300" />
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">Profile & KYC</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Review your identity details and verification tier.
                </p>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/dashboard/security">
          <Card className="transition-colors hover:border-brand-purple/40">
            <CardContent className="flex items-center gap-3 p-5">
              <ShieldCheck className="h-5 w-5 text-brand-purple dark:text-purple-300" />
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">Security & Sessions</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Manage password, PIN, and active login devices.
                </p>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>
    </FadeIn>
  );
}
