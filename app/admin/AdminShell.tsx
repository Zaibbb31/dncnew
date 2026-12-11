"use client";

import { useEffect, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowUpRight01Icon,
  Folder02Icon,
  Logout03Icon,
  Mail01Icon,
  NewsIcon,
} from "@hugeicons/core-free-icons";
import { useAuth } from "../components/AuthProvider";
import { AdminDialogProvider } from "./AdminDialog";

const ADMIN_TABS = [
  { label: "Leads", href: "/admin/leads", icon: Mail01Icon },
  { label: "Blogs", href: "/admin/blogs", icon: NewsIcon },
  { label: "Projects", href: "/admin/projects", icon: Folder02Icon },
];

export default function AdminShell({ children }: { children: ReactNode }) {
  const { user, loading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (isLoginPage) return;
    if (!loading && !user) {
      router.replace("/admin/login");
    }
  }, [isLoginPage, loading, user, router]);

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (loading || !user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F9F8F6] px-4 text-slate-950">
        <div className="flex flex-col items-center gap-4">
          <div className="h-9 w-9 animate-spin rounded-full border-2 border-slate-200 border-t-[#DC4A20]" />
          <p className="text-xs font-semibold tracking-[0.12em] text-slate-500 uppercase">
            Verifying Studio Access
          </p>
        </div>
      </div>
    );
  }

  const initial = (user.email?.[0] ?? "A").toUpperCase();

  return (
    <AdminDialogProvider>
      <div className="min-h-screen bg-[#F9F8F6] text-slate-950">
      {/* Sticky Obsidian DNC Admin Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#141619] text-white shadow-[0_8px_28px_rgba(15,23,42,0.16)]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          {/* Brand */}
          <div className="flex items-center gap-3.5">
            <Link
              href="/admin/leads"
              className="inline-flex items-center gap-2.5 select-none"
            >
              <Image
                src="/DNC%20logo.svg"
                alt="DesignnCode"
                width={140}
                height={42}
                unoptimized
                className="h-7 w-auto brightness-0 invert"
              />
            </Link>
            <span className="hidden h-4 w-px bg-white/15 sm:inline-block" />
            <span className="hidden rounded-md bg-[#DC4A20]/20 px-2 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-[#FF8C6B] uppercase sm:inline-flex">
              Studio Admin
            </span>
          </div>

          {/* Primary Navigation Tabs */}
          <nav
            aria-label="Admin sections"
            className="order-3 flex w-full items-center gap-1 overflow-x-auto border-t border-white/10 pt-2.5 sm:order-2 sm:w-auto sm:border-t-0 sm:pt-0"
          >
            {ADMIN_TABS.map((tab) => {
              const active = pathname?.startsWith(tab.href);
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold tracking-[0.06em] uppercase transition ${
                    active
                      ? "bg-[#DC4A20] text-white shadow-sm"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <HugeiconsIcon icon={tab.icon} size={15} strokeWidth={2} />
                  <span>{tab.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="order-2 flex items-center gap-2.5 sm:order-3">
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold tracking-[0.06em] text-white/80 uppercase transition hover:border-white/30 hover:bg-white/10 hover:text-white md:inline-flex"
            >
              <span>Live Site</span>
              <HugeiconsIcon icon={ArrowUpRight01Icon} size={13} strokeWidth={2} />
            </Link>

            <div className="hidden items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 lg:flex">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#DC4A20] text-[11px] font-bold text-white">
                {initial}
              </span>
              <span className="max-w-[170px] truncate text-xs text-white/80">
                {user.email}
              </span>
            </div>

            <button
              type="button"
              onClick={async () => {
                await logout();
                router.replace("/admin/login");
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold tracking-[0.06em] text-white/85 uppercase transition hover:border-[#DC4A20] hover:bg-[#DC4A20] hover:text-white"
            >
              <HugeiconsIcon icon={Logout03Icon} size={14} strokeWidth={2} />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
        {children}
      </main>
    </div>
    </AdminDialogProvider>
  );
}
