"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Filter,
  Eye,
  X,
  Phone,
  MapPin,
  ChevronRight,
  PhoneCall,
  PhoneMissed,
  User,
  UserCheck,
  UserX,
  Trash2,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { SelectDropdown } from "@/components/ui/SelectDropdown";
import { RefreshButton } from "@/components/ui/RefreshButton";
import { Toast } from "@/components/ui/Toast";
import { Pagination } from "@/components/ui/Pagination";
import { ActionMenu } from "@/components/ui/ActionMenu";
import { CustomerStatCard } from "@/components/customers/CustomerStatCard";
import { customerListStats, customerRows, customerDetails, type CustomerRowStatus } from "@/lib/customers-list-mock";
import { useToast } from "@/lib/useToast";
import { usePagination } from "@/lib/usePagination";

const PAGE_SIZE = 5;

const statusTone = { Active: "green", Inactive: "gray" } as const;
const orderStatusTone = { Delivered: "purple", Processing: "amber", Cancelled: "red" } as const;

const STATUS_OPTIONS = [
  { value: "all", label: "All Status" },
  { value: "Active", label: "Active" },
  { value: "Inactive", label: "Inactive" },
];

const SORT_OPTIONS = [
  { value: "default", label: "Default Order" },
  { value: "name", label: "Name (A-Z)" },
  { value: "orders", label: "Most Orders" },
  { value: "spent", label: "Highest Spend" },
];

export default function CustomersPage() {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState(customerRows[0].id);
  const [panelOpen, setPanelOpen] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortKey, setSortKey] = useState("default");
  const [deletedIds, setDeletedIds] = useState<Set<string>>(new Set());
  const [statusOverrides, setStatusOverrides] = useState<Record<string, CustomerRowStatus>>({});
  const { message, showToast } = useToast();

  const rowsWithOverrides = useMemo(
    () =>
      customerRows
        .filter((c) => !deletedIds.has(c.id))
        .map((c) => (statusOverrides[c.id] ? { ...c, status: statusOverrides[c.id] } : c)),
    [deletedIds, statusOverrides]
  );

  const visibleRows = useMemo(() => {
    let rows = statusFilter === "all" ? rowsWithOverrides : rowsWithOverrides.filter((c) => c.status === statusFilter);
    rows = [...rows];
    if (sortKey === "name") rows.sort((a, b) => a.name.localeCompare(b.name));
    if (sortKey === "orders") rows.sort((a, b) => b.totalOrders - a.totalOrders);
    if (sortKey === "spent") rows.sort((a, b) => b.totalSpent - a.totalSpent);
    return rows;
  }, [rowsWithOverrides, statusFilter, sortKey]);

  const { page, setPage, pageCount, start, end } = usePagination(visibleRows.length, PAGE_SIZE);
  const pagedRows = visibleRows.slice(start - 1, end);

  const selected = rowsWithOverrides.find((c) => c.id === selectedId) ?? rowsWithOverrides[0] ?? customerRows[0];
  const detail = customerDetails[selected.id];

  const handleToggleStatus = (c: (typeof customerRows)[number]) => {
    const next: CustomerRowStatus = c.status === "Active" ? "Inactive" : "Active";
    setStatusOverrides((prev) => ({ ...prev, [c.id]: next }));
    showToast(`${c.name} marked as ${next}.`);
  };

  const handleDelete = (c: (typeof customerRows)[number]) => {
    if (!window.confirm(`Remove ${c.name} from the customer list?`)) return;
    setDeletedIds((prev) => new Set(prev).add(c.id));
    showToast(`${c.name} removed.`);
  };

  return (
    <div>
      <Toast message={message} />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">
        {customerListStats.map((s) => (
          <CustomerStatCard key={s.label} {...s} />
        ))}
      </div>

      <div className={`grid grid-cols-1 gap-6 ${panelOpen ? "xl:grid-cols-5" : ""}`}>
        <Card className={`p-5 ${panelOpen ? "xl:col-span-3" : ""} overflow-hidden`}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="text-lg font-semibold text-slate-900">All Customers</h2>
            <div className="flex items-center gap-2">
              <SelectDropdown
                options={SORT_OPTIONS}
                value={sortKey}
                onChange={setSortKey}
                placeholder="Filter"
                defaultValue="default"
                icon={<Filter className="w-3.5 h-3.5 text-slate-400" />}
              />
              <SelectDropdown options={STATUS_OPTIONS} value={statusFilter} onChange={setStatusFilter} placeholder="All Status" />
              <RefreshButton onRefresh={() => showToast("Customer list refreshed.")} />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-slate-400 uppercase tracking-wide border-b border-slate-100">
                  <th className="pb-2 pr-3 font-semibold">#</th>
                  <th className="pb-2 pr-3 font-semibold">Customer Name</th>
                  <th className="pb-2 pr-3 font-semibold">Phone</th>
                  <th className="pb-2 pr-3 font-semibold">Total Orders</th>
                  <th className="pb-2 pr-3 font-semibold">Total Spent</th>
                  <th className="pb-2 pr-3 font-semibold">Last Order</th>
                  <th className="pb-2 pr-3 font-semibold">Status</th>
                  <th className="pb-2 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {visibleRows.length === 0 && (
                  <tr>
                    <td colSpan={8} className="py-8 text-center text-slate-400">
                      No customers match this filter.
                    </td>
                  </tr>
                )}
                {pagedRows.map((c, i) => (
                  <tr
                    key={c.id}
                    className={`border-b border-slate-50 last:border-0 ${selected.id === c.id ? "bg-blue-50/40" : "hover:bg-slate-50/60"}`}
                  >
                    <td className="py-3 pr-3 text-slate-400">{start + i}</td>
                    <td className="py-3 pr-3">
                      <div className="flex items-center gap-2.5">
                        <div
                          className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                          style={{ backgroundColor: c.avatarColor }}
                        >
                          {c.name.charAt(0)}
                        </div>
                        <span className="font-semibold text-slate-800 whitespace-nowrap">{c.name}</span>
                      </div>
                    </td>
                    <td className="py-3 pr-3 text-slate-500 text-xs whitespace-nowrap">{c.phone}</td>
                    <td className="py-3 pr-3 text-slate-700">{c.totalOrders}</td>
                    <td className="py-3 pr-3 text-slate-800 font-medium whitespace-nowrap">৳{c.totalSpent.toLocaleString()}</td>
                    <td className="py-3 pr-3 text-slate-500 text-xs whitespace-nowrap">{c.lastOrder}</td>
                    <td className="py-3 pr-3">
                      <StatusBadge label={c.status} tone={statusTone[c.status]} />
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => {
                            setSelectedId(c.id);
                            setPanelOpen(true);
                          }}
                          className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <ActionMenu
                          items={[
                            { label: "View Full Profile", icon: User, onClick: () => router.push(`/customers/${c.id}`) },
                            { label: "Call Now", icon: Phone, onClick: () => showToast(`Calling ${c.name} at ${c.phone}...`) },
                            {
                              label: c.status === "Active" ? "Mark as Inactive" : "Mark as Active",
                              icon: c.status === "Active" ? UserX : UserCheck,
                              onClick: () => handleToggleStatus(c),
                            },
                            { label: "Delete Customer", icon: Trash2, danger: true, onClick: () => handleDelete(c) },
                          ]}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-5 mt-2">
            <p className="text-xs text-slate-400">
              Showing {start} to {end} of {visibleRows.length} customers
            </p>
            <Pagination page={page} pageCount={pageCount} onPageChange={setPage} />
          </div>
        </Card>

        {panelOpen && (
          <Card className="xl:col-span-2 p-5 h-fit">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-900">Customer Details</h2>
              <button
                onClick={() => setPanelOpen(false)}
                className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white text-lg font-bold shrink-0"
                style={{ backgroundColor: selected.avatarColor }}
              >
                {selected.name.charAt(0)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-lg font-semibold text-slate-900">{selected.name}</p>
                  <StatusBadge label={selected.status} tone={statusTone[selected.status]} />
                </div>
                <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-1">
                  <Phone className="w-3 h-3 text-slate-400" /> {selected.phone}
                </p>
                <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-1">
                  <MapPin className="w-3 h-3 text-slate-400" /> {selected.location}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-5">
              <div className="bg-slate-50 rounded-xl p-3 text-center">
                <p className="text-sm font-extrabold text-slate-900">{selected.totalOrders}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">Total Orders</p>
              </div>
              <div className="bg-slate-50 rounded-xl p-3 text-center">
                <p className="text-sm font-extrabold text-slate-900">৳{selected.totalSpent.toLocaleString()}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">Total Spent</p>
              </div>
              <div className="bg-slate-50 rounded-xl p-3 text-center">
                <p className="text-sm font-extrabold text-slate-900">{selected.lastOrder}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">Last Order</p>
              </div>
            </div>

            <div className="mb-5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-bold text-slate-700">Recent Orders</h3>
                <Link href={`/customers/${selected.id}/orders`} className="text-[11px] font-semibold text-blue-600 hover:underline">
                  View All
                </Link>
              </div>
              <div className="space-y-1.5">
                {detail?.recentOrders.map((o) => (
                  <div key={o.id} className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50/70">
                    <div>
                      <p className="text-xs font-semibold text-slate-800">{o.id}</p>
                      <p className="text-[11px] text-slate-400">{o.date}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge label={o.status} tone={orderStatusTone[o.status]} />
                      <span className="text-xs font-semibold text-slate-800">৳{o.amount.toLocaleString()}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-bold text-slate-700">AI Call History</h3>
                <Link href="/ai-calls" className="text-[11px] font-semibold text-blue-600 hover:underline">
                  View All
                </Link>
              </div>
              <div className="space-y-1.5">
                {detail?.aiCallHistory.map((call, i) => (
                  <div key={i} className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-slate-50/70">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                        call.outcome === "Successful" ? "bg-emerald-100 text-emerald-600" : "bg-red-100 text-red-500"
                      }`}
                    >
                      {call.outcome === "Successful" ? <PhoneCall className="w-3.5 h-3.5" /> : <PhoneMissed className="w-3.5 h-3.5" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-slate-800">
                        {call.date}, {call.time}
                      </p>
                      <p className="text-[11px] text-slate-400 truncate">{call.note}</p>
                    </div>
                    <StatusBadge label={call.outcome} tone={call.outcome === "Successful" ? "green" : "red"} />
                  </div>
                ))}
              </div>
            </div>

            <Link
              href={`/customers/${selected.id}`}
              className="flex items-center justify-center gap-2 w-full border border-blue-200 text-blue-600 hover:bg-blue-50 font-semibold text-sm py-2.5 rounded-xl transition-colors"
            >
              <User className="w-4 h-4" />
              View Full Profile
            </Link>
          </Card>
        )}
      </div>
    </div>
  );
}
