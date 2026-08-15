"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  ShoppingBag,
  Package,
  Tag,
  PhoneCall,
  BarChart3,
  Settings,
  Bot,
  ChevronDown,
  X,
} from "lucide-react";
import { useMobileNav } from "@/components/layout/MobileNavContext";
import { AccountMenu } from "@/components/layout/AccountMenu";

const NAV_ITEMS = [
  { label: "Customer Store 🛍️", href: "/store", icon: ShoppingBag },
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Customers", href: "/customers", icon: Users },
  { label: "Orders", href: "/orders", icon: ShoppingCart },
  { label: "Products", href: "/products", icon: Package },
  { label: "Offers", href: "/offers", icon: Tag },
  { label: "AI Calls", href: "/ai-calls", icon: PhoneCall },
  { label: "Reports", href: "/reports", icon: BarChart3 },
  { label: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { open, setOpen } = useMobileNav();

  useEffect(() => {
    setOpen(false);
  }, [pathname, setOpen]);

  return (
    <>
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          aria-hidden="true"
        />
      )}
      <aside
        className={`${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 fixed inset-y-0 left-0 z-50 lg:static lg:z-auto w-64 shrink-0 flex flex-col bg-[#172554] text-white min-h-screen lg:sticky lg:top-0 transition-transform duration-200 ease-in-out`}
      >
        <div className="flex items-center gap-3 px-6 py-6">
          <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/20 shadow-inner shrink-0">
            <div className="relative">
              <Bot className="w-5 h-5 text-white" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#16A34A] rounded-full animate-ping" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#16A34A] rounded-full" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-extrabold tracking-tight leading-none">AI Sales Caller</p>
            <p className="text-[11px] text-[#94A3B8] mt-0.5">Smart Order Management</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="lg:hidden w-8 h-8 flex items-center justify-center rounded-lg text-[#94A3B8] hover:bg-white/10 hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-2 space-y-1">
          {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-colors ${
                  active
                    ? "bg-[#2563EB] text-white font-semibold shadow-md"
                    : "text-[#CBD5E1] font-medium hover:bg-[#1E3A8A] hover:text-white"
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? "text-white" : "text-[#94A3B8]"}`} />
                {label}
              </Link>
            );
          })}
        </nav>

      <div className="px-4 pb-4">
        <div className="rounded-2xl bg-gradient-to-b from-[#1E3A8A]/50 to-[#1E3A8A]/90 border border-blue-400/20 p-4 flex flex-col items-center text-center relative overflow-hidden">
          <div className="flex items-center gap-3 mb-2">
            <div className="relative w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
              <Bot className="w-6 h-6 text-white" />
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-[#16A34A] rounded-full border-2 border-[#1E3A8A]" />
            </div>
            <div className="flex items-end gap-[3px] h-6">
              <span className="w-1 h-3 bg-blue-300 rounded-full animate-pulse-wave-1" />
              <span className="w-1 h-5 bg-blue-300 rounded-full animate-pulse-wave-2" />
              <span className="w-1 h-2 bg-blue-300 rounded-full animate-pulse-wave-3" />
              <span className="w-1 h-6 bg-blue-300 rounded-full animate-pulse-wave-4" />
              <span className="w-1 h-3 bg-blue-300 rounded-full animate-pulse-wave-2" />
            </div>
          </div>
          <p className="text-xs font-bold text-white">AI is working for you!</p>
          <p className="text-[11px] text-[#94A3B8] mt-1 leading-snug">
            Automate calls, increase sales and grow your business.
          </p>
        </div>
      </div>

      <AccountMenu
        panelClassName="left-4 right-4 bottom-full mb-2"
        trigger={
          <div className="flex items-center gap-3 px-6 py-4 border-t border-white/10 hover:bg-white/5 transition-colors w-64">
            <div className="w-9 h-9 rounded-full bg-[#2563EB] flex items-center justify-center text-sm font-bold text-white shrink-0">
              M
            </div>
            <div className="flex-1 min-w-0 text-left">
              <p className="text-sm font-semibold text-white truncate">Mohajid Bhai</p>
              <p className="text-[11px] text-[#94A3B8]">Administrator</p>
            </div>
            <ChevronDown className="w-4 h-4 text-[#94A3B8] shrink-0" />
          </div>
        }
      />
      </aside>
    </>
  );
}
