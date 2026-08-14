"use client";

import Link from "next/link";
import { Search, ChevronDown, Bot, Menu } from "lucide-react";
import { NotificationBell } from "@/components/layout/NotificationBell";
import { AccountMenu } from "@/components/layout/AccountMenu";
import { useMobileNav } from "@/components/layout/MobileNavContext";

export function TopBar({
  title,
  subtitle,
  left,
  rightSlot,
}: {
  title?: string;
  subtitle?: string;
  left?: React.ReactNode;
  rightSlot?: React.ReactNode;
} = {}) {
  const { setOpen } = useMobileNav();

  if (left || title) {
    return (
      <header className="flex items-center gap-4 px-4 sm:px-8 py-4 bg-white border-b border-slate-100 sticky top-0 z-20">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex lg:hidden w-9 h-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors cursor-pointer shrink-0"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex-1 min-w-0 flex items-center gap-6">
          {left ?? (
            <div className="min-w-0">
              <h1 className="text-2xl font-bold text-slate-900 truncate">{title}</h1>
              {subtitle && <p className="text-sm text-slate-500 truncate mt-0.5">{subtitle}</p>}
            </div>
          )}
        </div>
        <div className="flex items-center gap-3 ml-auto shrink-0">
          {rightSlot}
          <NotificationBell bordered />
        </div>
      </header>
    );
  }

  return (
    <header className="flex items-center justify-between gap-4 px-4 sm:px-8 py-4 bg-white border-b border-slate-100 sticky top-0 z-20">
      <div className="flex items-center gap-3 lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="w-9 h-9 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors cursor-pointer shrink-0"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#172554] rounded-lg flex items-center justify-center">
            <Bot className="w-4 h-4 text-white" />
          </div>
          <Link href="/dashboard" className="text-sm font-extrabold text-slate-900">
            AI Sales Caller
          </Link>
        </div>
      </div>

      <div className="hidden sm:flex items-center flex-1 max-w-md">
        <div className="relative w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search customers, orders, products..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4 ml-auto">
        <NotificationBell />
        <AccountMenu
          panelClassName="right-0 mt-2"
          trigger={
            <div className="flex items-center gap-2 pl-2 pr-1 py-1 rounded-full hover:bg-slate-100 transition-colors">
              <div className="w-8 h-8 rounded-full bg-[#2563EB] text-white flex items-center justify-center text-xs font-bold">
                AD
              </div>
              <span className="hidden sm:block text-xs font-semibold text-slate-700">Admin</span>
              <ChevronDown className="hidden sm:block w-3.5 h-3.5 text-slate-400" />
            </div>
          }
        />
      </div>
    </header>
  );
}
