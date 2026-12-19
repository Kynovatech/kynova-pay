"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Menu,
  Settings,
  ShieldCheck,
  User,
  X,
} from "lucide-react";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { BrandLogo } from "@/components/layout/brand-logo";
import { NavIcon } from "@/components/navigation/nav-icon";
import { ThemeSwitcher } from "@/components/ui/theme-switcher";
import type { NavItem } from "@/config/navigation";
import { KYNOVA_SPRING } from "@/config/motion";
import { DEMO_NOTIFICATIONS } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

interface AppShellProps {
  workspaceLabel: string;
  userName?: string;
  navItems: NavItem[];
  children: ReactNode;
}

export function AppShell({ workspaceLabel, userName, navItems, children }: AppShellProps) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const storedName = useSyncExternalStore(
    () => () => undefined,
    () => {
      try {
        const saved = localStorage.getItem("kynova-user-name");
        return saved && saved.trim() ? saved.trim() : "Ibrahim Musa";
      } catch {
        return "Ibrahim Musa";
      }
    },
    () => "Ibrahim Musa"
  );
  const displayName = userName && userName.trim() ? userName.trim() : storedName;

  const initials = displayName
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const headerTitle =
    workspaceLabel === "Customer Portal" ? displayName : workspaceLabel;

  const unreadCount = DEMO_NOTIFICATIONS.filter((n) => !n.read).length;

  const renderLinks = (isCollapsed: boolean, onNavigate?: () => void) => {
    let lastSection: string | undefined;

    return (
      <nav
        aria-label={`${workspaceLabel} navigation`}
        className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4"
      >
        {navItems.map((item) => {
          const isRoot =
            item.href === "/dashboard" || item.href === "/business" || item.href === "/admin";
          const active = isRoot
            ? pathname === item.href
            : pathname === item.href || pathname.startsWith(`${item.href}/`);

          const showSection = item.section && item.section !== lastSection;
          if (item.section) {
            lastSection = item.section;
          }

          return (
            <div key={item.href}>
              {showSection && !isCollapsed && (
                <p className="mt-3 mb-1 px-3 text-[10px] font-bold tracking-wider text-slate-400 uppercase first:mt-0">
                  {item.section}
                </p>
              )}
              <Link
                href={item.href}
                onClick={onNavigate}
                title={isCollapsed ? item.label : undefined}
                className={cn(
                  "relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                  isCollapsed && "justify-center px-2",
                  active ? "text-white" : "text-slate-300 hover:bg-white/10 hover:text-white"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="sidebar-active-pill"
                    transition={KYNOVA_SPRING.snappy}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-brand-purple to-[#6D28D9] shadow-sm ring-1 ring-purple-400/30"
                  />
                )}
                <NavIcon name={item.iconName} className="relative z-10 h-4 w-4 shrink-0" />
                {!isCollapsed && <span className="relative z-10 truncate">{item.label}</span>}
              </Link>
            </div>
          );
        })}
      </nav>
    );
  };

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={cn(
          "hidden shrink-0 flex-col border-r border-white/10 bg-[#0B081A] text-white transition-[width] duration-200 lg:flex",
          collapsed ? "w-20" : "w-64"
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
          {!collapsed ? <BrandLogo href="/" variant="light" /> : <BrandLogo href="/" variant="light" className="[&>span:last-child]:hidden" />}
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>

        {renderLinks(collapsed)}
      </aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={KYNOVA_SPRING.gentle}
              className="relative z-10 flex w-72 max-w-[85vw] flex-col bg-[#0B081A] text-white shadow-2xl"
            >
              <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
                <BrandLogo href="/" variant="light" />
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close sidebar"
                  className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {renderLinks(false, () => setSidebarOpen(false))}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-white/85 px-4 backdrop-blur-md dark:bg-surface/85 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation sidebar"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10 lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="text-sm font-semibold text-slate-900 dark:text-white sm:text-base">
              {headerTitle}
            </h1>
          </div>

          <div className="relative flex items-center gap-2 sm:gap-2.5">
            <ThemeSwitcher variant="icon" />

            {/* Notification Panel Trigger */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((p) => !p);
                  setProfileOpen(false);
                }}
                aria-label="Notifications"
                aria-expanded={notifOpen}
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-brand-purple ring-2 ring-white dark:ring-surface" />
                )}
              </button>

              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.16 }}
                    className="fixed top-[4.5rem] right-4 left-4 z-50 rounded-2xl border border-border bg-white p-4 shadow-xl dark:bg-surface-elevated sm:absolute sm:top-auto sm:left-auto sm:right-0 sm:mt-2 sm:w-80"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        Notifications
                      </p>
                      <Link
                        href="/dashboard/notifications"
                        onClick={() => setNotifOpen(false)}
                        className="text-xs font-semibold text-brand-purple hover:underline dark:text-purple-300"
                      >
                        View all
                      </Link>
                    </div>
                    <div className="space-y-2.5">
                      {DEMO_NOTIFICATIONS.slice(0, 3).map((item) => (
                        <div
                          key={item.id}
                          className="rounded-xl border border-border bg-surface-muted/60 p-2.5 text-xs"
                        >
                          <p className="font-semibold text-slate-900 dark:text-white">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-slate-500 dark:text-slate-400">
                            {item.message}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile Menu Trigger */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((p) => !p);
                  setNotifOpen(false);
                }}
                aria-expanded={profileOpen}
                aria-label="Open profile menu"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-brand-purple text-[11px] font-bold text-white">
                  {initials || "KP"}
                </span>
                <span className="hidden sm:inline">{displayName}</span>
                <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-2 w-56 rounded-2xl border border-border bg-white p-2 shadow-xl dark:bg-surface-elevated"
                  >
                    <Link
                      href="/dashboard/profile"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
                    >
                      <User className="h-4 w-4 text-brand-purple dark:text-purple-300" />
                      Profile
                    </Link>
                    <Link
                      href="/dashboard/security"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
                    >
                      <ShieldCheck className="h-4 w-4 text-brand-purple dark:text-purple-300" />
                      Security
                    </Link>
                    <Link
                      href="/dashboard/settings"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
                    >
                      <Settings className="h-4 w-4 text-brand-purple dark:text-purple-300" />
                      Settings
                    </Link>
                    <div className="my-1 border-t border-border" />
                    <Link
                      href="/"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
                    >
                      <LogOut className="h-4 w-4" />
                      Exit to Public Site
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:pb-8">
          {children}
        </main>

        {/* Mobile Floating Bottom Navigation Dock */}
        <nav
          aria-label="Mobile quick navigation"
          className="fixed right-4 bottom-4 left-4 z-30 mx-auto flex max-w-md items-center justify-around rounded-[26px] bg-[#211545] px-4 py-3.5 shadow-[0_16px_40px_rgba(15,10,35,0.45)] ring-1 ring-white/10 lg:hidden"
        >
          {[
            { label: "Wallet", href: "/dashboard", iconName: "wallet" as const },
            { label: "Transactions", href: "/dashboard/transactions", iconName: "bar-chart-3" as const },
            { label: "Notifications", href: "/dashboard/notifications", iconName: "bell" as const },
            { label: "Settings", href: "/dashboard/settings", iconName: "settings" as const },
          ].map((item) => {
            const active =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-label={item.label}
                className={cn(
                  "relative flex h-10 w-10 items-center justify-center rounded-2xl transition-colors",
                  active
                    ? "bg-white/15 text-white"
                    : "text-purple-200/70 hover:bg-white/10 hover:text-white"
                )}
              >
                <NavIcon name={item.iconName} className="h-5 w-5" />
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
