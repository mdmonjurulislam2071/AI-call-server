"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Search, Plus, Settings } from "lucide-react";
import { TopBar } from "@/components/layout/TopBar";
import { DateRangeButton } from "@/components/ui/DateRangeButton";
import { DATE_RANGE_LABEL } from "@/lib/reports-mock";

function DateRangePicker({ label, compact }: { label?: string; compact?: boolean }) {
  return <DateRangeButton label={label} compact={compact} className="hidden sm:flex" />;
}

function Breadcrumb({ title, trail }: { title: string; trail: { label: string; href?: string }[] }) {
  return (
    <div className="min-w-0">
      <h1 className="text-2xl font-bold text-slate-900 truncate">{title}</h1>
      <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400 mt-0.5">
        {trail.map((crumb, i) => (
          <span key={crumb.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="w-3 h-3" />}
            {crumb.href ? (
              <Link href={crumb.href} className="hover:text-slate-600">
                {crumb.label}
              </Link>
            ) : (
              <span className="text-slate-500 font-medium">{crumb.label}</span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}

export function AppTopBar() {
  const pathname = usePathname();

  if (pathname === "/dashboard") {
    return (
      <TopBar
        title="Dashboard"
        subtitle="Welcome back, Mohajid Bhai 👋"
        rightSlot={<DateRangePicker />}
      />
    );
  }

  if (pathname === "/customers") {
    return (
      <TopBar
        left={<Breadcrumb title="Customers" trail={[{ label: "Dashboard", href: "/dashboard" }, { label: "Customers" }]} />}
        rightSlot={
          <>
            <div className="relative hidden md:block w-56 lg:w-64">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by name or phone..."
                className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all"
              />
            </div>
            <DateRangePicker compact />
            <Link
              href="/customers/new"
              className="inline-flex items-center gap-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold px-3.5 py-2.5 rounded-xl shadow-lg shadow-blue-500/25 transition-all cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Customer
            </Link>
          </>
        }
      />
    );
  }

  if (pathname === "/orders") {
    return (
      <TopBar
        left={<Breadcrumb title="Orders" trail={[{ label: "Dashboard", href: "/dashboard" }, { label: "Orders" }]} />}
        rightSlot={
          <>
            <div className="relative hidden md:block w-56 lg:w-72">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by Order ID, Customer or Phone..."
                className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all"
              />
            </div>
            <DateRangePicker />
          </>
        }
      />
    );
  }

  if (pathname === "/products") {
    return (
      <TopBar
        left={<Breadcrumb title="Products" trail={[{ label: "Dashboard", href: "/dashboard" }, { label: "Products" }]} />}
        rightSlot={
          <>
            <div className="relative hidden md:block w-56 lg:w-72">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search product by name, category..."
                className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all"
              />
            </div>
            <Link
              href="/products/new"
              className="inline-flex items-center gap-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold px-3.5 py-2.5 rounded-xl shadow-lg shadow-blue-500/25 transition-all cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Product
            </Link>
          </>
        }
      />
    );
  }

  if (pathname === "/offers") {
    return (
      <TopBar
        left={<Breadcrumb title="Offers" trail={[{ label: "Dashboard", href: "/dashboard" }, { label: "Offers" }]} />}
        rightSlot={
          <>
            <div className="relative hidden md:block w-56 lg:w-72">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search offer by name or product..."
                className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all"
              />
            </div>
            <DateRangePicker />
          </>
        }
      />
    );
  }

  if (pathname === "/ai-calls") {
    return (
      <TopBar
        left={<Breadcrumb title="AI Calls" trail={[{ label: "Dashboard", href: "/dashboard" }, { label: "AI Calls" }]} />}
        rightSlot={
          <>
            <DateRangePicker />
            <Link
              href="/settings/ai-call"
              className="inline-flex items-center gap-1.5 border border-blue-200 text-blue-600 hover:bg-blue-50 text-sm font-semibold px-3.5 py-2.5 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <Settings className="w-3.5 h-3.5" />
              Settings
            </Link>
          </>
        }
      />
    );
  }

  if (pathname === "/reports") {
    return (
      <TopBar
        left={<Breadcrumb title="Reports" trail={[{ label: "Dashboard", href: "/dashboard" }, { label: "Reports" }]} />}
        rightSlot={<DateRangePicker label={DATE_RANGE_LABEL} />}
      />
    );
  }

  return <TopBar />;
}
