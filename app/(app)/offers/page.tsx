"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Filter,
  Pencil,
  Trash2,
  Percent,
  Gift,
  Package,
  Truck,
  Star,
  Sun,
  XCircle,
  Tag,
  CheckCircle2,
  User,
  UploadCloud,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { SelectDropdown } from "@/components/ui/SelectDropdown";
import { RefreshButton } from "@/components/ui/RefreshButton";
import { Toast } from "@/components/ui/Toast";
import { Pagination } from "@/components/ui/Pagination";
import { OfferListStatCard } from "@/components/offers/OfferListStatCard";
import { BulkUploadOffers } from "@/components/offers/BulkUploadOffers";
import { offerListStats, offerRows, activeOffersPreview, type OfferRowStatus } from "@/lib/offers-list-mock";
import { productRows } from "@/lib/products-list-mock";
import { useToast } from "@/lib/useToast";
import { usePagination } from "@/lib/usePagination";

const PAGE_SIZE = 5;

const CREATE_TABS = [
  { id: "single", label: "Single", icon: User },
  { id: "bulk", label: "Bulk Upload", icon: UploadCloud },
] as const;

const statusTone = { Active: "green", Scheduled: "amber", Expired: "gray" } as const satisfies Record<OfferRowStatus, "green" | "amber" | "gray">;

const ROW_ICONS = {
  percent: Percent,
  gift: Gift,
  package: Package,
  truck: Truck,
  star: Star,
  sun: Sun,
  clearance: XCircle,
} as const;

const STATUS_OPTIONS = [
  { value: "all", label: "All Status" },
  { value: "Active", label: "Active" },
  { value: "Scheduled", label: "Scheduled" },
  { value: "Expired", label: "Expired" },
];

const SORT_OPTIONS = [
  { value: "default", label: "Default Order" },
  { value: "name", label: "Name (A-Z)" },
  { value: "valid-from", label: "Valid From (Earliest)" },
];

export default function OffersPage() {
  const [creating, setCreating] = useState(false);
  const [created, setCreated] = useState(false);
  const [createTab, setCreateTab] = useState<(typeof CREATE_TABS)[number]["id"]>("single");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortKey, setSortKey] = useState("default");
  const [deletedIds, setDeletedIds] = useState<Set<string>>(new Set());
  const { message, showToast } = useToast();

  const activeRows = useMemo(() => offerRows.filter((o) => !deletedIds.has(o.id)), [deletedIds]);

  const visibleRows = useMemo(() => {
    let rows = statusFilter === "all" ? activeRows : activeRows.filter((o) => o.status === statusFilter);
    rows = [...rows];
    if (sortKey === "name") rows.sort((a, b) => a.name.localeCompare(b.name));
    if (sortKey === "valid-from") rows.sort((a, b) => new Date(a.validFrom).getTime() - new Date(b.validFrom).getTime());
    return rows;
  }, [activeRows, statusFilter, sortKey]);

  const { page, setPage, pageCount, start, end } = usePagination(visibleRows.length, PAGE_SIZE);
  const pagedRows = visibleRows.slice(start - 1, end);

  const handleDelete = (o: (typeof offerRows)[number]) => {
    if (!window.confirm(`Delete the offer "${o.name}"?`)) return;
    setDeletedIds((prev) => new Set(prev).add(o.id));
    showToast(`"${o.name}" deleted.`);
  };

  const handleViewActiveOffers = () => {
    setStatusFilter("Active");
    setSortKey("default");
    showToast("Showing active offers.");
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setTimeout(() => {
      setCreating(false);
      setCreated(true);
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setCreated(false), 2500);
    }, 800);
  };

  return (
    <div>
      <Toast message={message} />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">
        {offerListStats.map((s) => (
          <OfferListStatCard key={s.label} {...s} />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card className="xl:col-span-2 p-5 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="text-lg font-semibold text-slate-900">All Offers</h2>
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
              <RefreshButton onRefresh={() => showToast("Offer list refreshed.")} />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-slate-400 uppercase tracking-wide border-b border-slate-100">
                  <th className="pb-2 pr-3 font-semibold">#</th>
                  <th className="pb-2 pr-3 font-semibold">Offer Name</th>
                  <th className="pb-2 pr-3 font-semibold">Products</th>
                  <th className="pb-2 pr-3 font-semibold">Discount</th>
                  <th className="pb-2 pr-3 font-semibold">Valid Period</th>
                  <th className="pb-2 pr-3 font-semibold">Status</th>
                  <th className="pb-2 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {visibleRows.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-slate-400">
                      No offers match this filter.
                    </td>
                  </tr>
                )}
                {pagedRows.map((o, i) => {
                  const Icon = ROW_ICONS[o.icon];
                  return (
                    <tr key={o.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60">
                      <td className="py-3 pr-3 text-slate-400">{start + i}</td>
                      <td className="py-3 pr-3">
                        <div className="flex items-center gap-2.5">
                          <div
                            className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                            style={{ backgroundColor: o.iconBg }}
                          >
                            <Icon className="w-4 h-4" style={{ color: o.iconFg }} />
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-slate-800">{o.name}</p>
                            <p className="text-xs text-slate-400">{o.subtitle}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 pr-3 text-slate-500 text-xs whitespace-nowrap">{o.products}</td>
                      <td className="py-3 pr-3">
                        <span
                          className="inline-flex px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap"
                          style={{ backgroundColor: o.discountBg, color: o.discountFg }}
                        >
                          {o.discountLabel}
                        </span>
                      </td>
                      <td className="py-3 pr-3 text-slate-500 text-xs">
                        {o.validFrom}
                        <br />- {o.validTo}
                      </td>
                      <td className="py-3 pr-3">
                        <StatusBadge label={o.status} tone={statusTone[o.status]} />
                      </td>
                      <td className="py-3">
                        <div className="flex items-center gap-1.5">
                          <Link
                            href={`/offers/${o.id}/edit`}
                            className="w-7 h-7 flex items-center justify-center rounded-lg text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleDelete(o)}
                            className="w-7 h-7 flex items-center justify-center rounded-lg text-[#DC2626] bg-[#FEE2E2] hover:bg-[#FECACA] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-5 mt-2">
            <p className="text-xs text-slate-400">
              Showing {start} to {end} of {visibleRows.length} offers
            </p>
            <Pagination page={page} pageCount={pageCount} onPageChange={setPage} />
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#F3E8FF] text-[#7C3AED] flex items-center justify-center shrink-0">
                <Tag className="w-4 h-4" />
              </div>
              <h2 className="text-lg font-semibold text-slate-900">Create New Offer</h2>
            </div>

            <div className="flex items-center gap-1.5 mb-4 bg-slate-100 rounded-xl p-1">
              {CREATE_TABS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCreateTab(id)}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    createTab === id ? "bg-white text-[#7C3AED] shadow-sm" : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </button>
              ))}
            </div>

            {createTab === "bulk" ? (
              <BulkUploadOffers />
            ) : (
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Offer Name</label>
                <input
                  type="text"
                  required
                  placeholder="Enter offer name"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Select Products</label>
                <select
                  defaultValue=""
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
                >
                  <option value="" disabled>
                    Select products
                  </option>
                  <option value="all">All Products</option>
                  {productRows.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Discount Type</label>
                <select
                  defaultValue=""
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
                >
                  <option value="" disabled>
                    Select discount type
                  </option>
                  <option value="percentage">Percentage Off</option>
                  <option value="flat">Flat Amount Off</option>
                  <option value="bogo">Buy X Get Y</option>
                  <option value="free-delivery">Free Delivery</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Discount Value</label>
                <input
                  type="text"
                  placeholder="Enter discount value"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Start Date</label>
                  <input
                    type="date"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">End Date</label>
                  <input
                    type="date"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
                  />
                </div>
              </div>

              {created && (
                <div className="flex items-center gap-2 text-sm font-semibold text-[#15803D] bg-[#DCFCE7] rounded-lg p-3">
                  <CheckCircle2 className="w-4 h-4" />
                  Offer created successfully!
                </div>
              )}

              <button
                type="submit"
                disabled={creating}
                className="w-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-semibold py-3 rounded-xl shadow-lg shadow-purple-500/25 transition-all cursor-pointer disabled:opacity-70"
              >
                {creating ? "Creating..." : "Create Offer"}
              </button>
            </form>
            )}
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-900">Active Offers (12)</h2>
              <button type="button" onClick={handleViewActiveOffers} className="text-xs font-semibold text-blue-600 hover:underline cursor-pointer">
                View All →
              </button>
            </div>
            <div className="space-y-1">
              {activeOffersPreview.map((o) => {
                const Icon = ROW_ICONS[o.icon];
                return (
                  <div key={o.id} className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                        style={{ backgroundColor: o.iconBg }}
                      >
                        <Icon className="w-3.5 h-3.5" style={{ color: o.iconFg }} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-700 truncate">{o.name}</p>
                        <p className="text-xs text-slate-400 truncate">
                          {o.validFrom} - {o.validTo}
                        </p>
                      </div>
                    </div>
                    <StatusBadge label="Active" tone="green" />
                  </div>
                );
              })}
            </div>
            <button
              type="button"
              onClick={handleViewActiveOffers}
              className="mt-3 inline-block text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
            >
              View all active offers →
            </button>
          </Card>
        </div>
      </div>
    </div>
  );
}
