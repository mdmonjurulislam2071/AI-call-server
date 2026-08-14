"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Filter,
  Pencil,
  Trash2,
  Package,
  Plus,
  FileSpreadsheet,
  Download,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { SelectDropdown } from "@/components/ui/SelectDropdown";
import { RefreshButton } from "@/components/ui/RefreshButton";
import { Toast } from "@/components/ui/Toast";
import { Pagination } from "@/components/ui/Pagination";
import { ProductListStatCard } from "@/components/products/ProductListStatCard";
import { productListStats, productRows, productCategories, lowStockProducts } from "@/lib/products-list-mock";
import { useToast } from "@/lib/useToast";
import { usePagination } from "@/lib/usePagination";

const PAGE_SIZE = 5;

const statusTone = { Active: "green", Inactive: "gray", "Out of Stock": "red" } as const;

const STATUS_OPTIONS = [
  { value: "all", label: "Status" },
  { value: "Active", label: "Active" },
  { value: "Inactive", label: "Inactive" },
  { value: "Out of Stock", label: "Out of Stock" },
];

const SORT_OPTIONS = [
  { value: "default", label: "Default Order" },
  { value: "name", label: "Name (A-Z)" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "stock-low", label: "Stock: Low to High" },
];

export default function ProductsPage() {
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortKey, setSortKey] = useState("default");
  const [deletedIds, setDeletedIds] = useState<Set<string>>(new Set());
  const [categories, setCategories] = useState(productCategories);
  const { message, showToast } = useToast();

  const categoryOptions = useMemo(
    () => [{ value: "all", label: "Category" }, ...categories.map((c) => ({ value: c.name, label: c.name }))],
    [categories]
  );

  const activeRows = useMemo(() => productRows.filter((p) => !deletedIds.has(p.id)), [deletedIds]);

  const visibleRows = useMemo(() => {
    let rows = activeRows.filter(
      (p) => (categoryFilter === "all" || p.category === categoryFilter) && (statusFilter === "all" || p.status === statusFilter)
    );
    rows = [...rows];
    if (sortKey === "name") rows.sort((a, b) => a.name.localeCompare(b.name));
    if (sortKey === "price-high") rows.sort((a, b) => b.price - a.price);
    if (sortKey === "price-low") rows.sort((a, b) => a.price - b.price);
    if (sortKey === "stock-low") rows.sort((a, b) => a.stock - b.stock);
    return rows;
  }, [activeRows, categoryFilter, statusFilter, sortKey]);

  const { page, setPage, pageCount, start, end } = usePagination(visibleRows.length, PAGE_SIZE);
  const pagedRows = visibleRows.slice(start - 1, end);

  const handleDelete = (p: (typeof productRows)[number]) => {
    if (!window.confirm(`Delete ${p.name} from the product catalog?`)) return;
    setDeletedIds((prev) => new Set(prev).add(p.id));
    showToast(`${p.name} deleted.`);
  };

  const handleAddCategory = () => {
    const name = window.prompt("New category name:");
    if (!name || !name.trim()) return;
    if (categories.some((c) => c.name.toLowerCase() === name.trim().toLowerCase())) {
      showToast("That category already exists.");
      return;
    }
    setCategories((prev) => [...prev, { name: name.trim(), count: 0, bg: "#EFF6FF", fg: "#2563EB" }]);
    showToast(`Category "${name.trim()}" added.`);
  };

  const handleViewLowStock = () => {
    setCategoryFilter("all");
    setStatusFilter("all");
    setSortKey("stock-low");
    showToast("Showing all products sorted by lowest stock.");
  };

  return (
    <div>
      <Toast message={message} />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-5 mb-6">
        {productListStats.map((s) => (
          <ProductListStatCard key={s.label} {...s} />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card className="xl:col-span-2 p-5 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="text-lg font-semibold text-slate-900">All Products</h2>
            <div className="flex items-center gap-2">
              <SelectDropdown
                options={SORT_OPTIONS}
                value={sortKey}
                onChange={setSortKey}
                placeholder="Filter"
                defaultValue="default"
                icon={<Filter className="w-3.5 h-3.5 text-slate-400" />}
              />
              <SelectDropdown options={categoryOptions} value={categoryFilter} onChange={setCategoryFilter} placeholder="Category" />
              <SelectDropdown options={STATUS_OPTIONS} value={statusFilter} onChange={setStatusFilter} placeholder="Status" />
              <RefreshButton onRefresh={() => showToast("Product list refreshed.")} />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-slate-400 uppercase tracking-wide border-b border-slate-100">
                  <th className="pb-2 pr-3 font-semibold">#</th>
                  <th className="pb-2 pr-3 font-semibold">Product Name</th>
                  <th className="pb-2 pr-3 font-semibold">Category</th>
                  <th className="pb-2 pr-3 font-semibold">Price</th>
                  <th className="pb-2 pr-3 font-semibold">Stock</th>
                  <th className="pb-2 pr-3 font-semibold">Status</th>
                  <th className="pb-2 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {visibleRows.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-slate-400">
                      No products match this filter.
                    </td>
                  </tr>
                )}
                {pagedRows.map((p, i) => (
                  <tr key={p.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60">
                    <td className="py-3 pr-3 text-slate-400">{start + i}</td>
                    <td className="py-3 pr-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                          <Package className="w-4 h-4 text-slate-400" />
                        </div>
                        <span className="font-semibold text-slate-800 whitespace-nowrap">{p.name}</span>
                      </div>
                    </td>
                    <td className="py-3 pr-3 text-slate-500 text-xs whitespace-nowrap">{p.category}</td>
                    <td className="py-3 pr-3 text-slate-800 font-medium whitespace-nowrap">৳{p.price.toLocaleString()}</td>
                    <td className="py-3 pr-3 text-slate-700">{p.stock}</td>
                    <td className="py-3 pr-3">
                      <StatusBadge label={p.status} tone={statusTone[p.status]} />
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-1.5">
                        <Link
                          href={`/products/${p.id}/edit`}
                          className="w-7 h-7 flex items-center justify-center rounded-lg text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(p)}
                          className="w-7 h-7 flex items-center justify-center rounded-lg text-[#DC2626] bg-[#FEE2E2] hover:bg-[#FECACA] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-5 mt-2">
            <p className="text-xs text-slate-400">
              Showing {start} to {end} of {visibleRows.length} products
            </p>
            <Pagination page={page} pageCount={pageCount} onPageChange={setPage} />
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-900">Product Categories</h2>
              <button
                type="button"
                onClick={handleAddCategory}
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Category
              </button>
            </div>
            <div className="space-y-1">
              {categories.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setCategoryFilter(c.name)}
                  className={`w-full flex items-center justify-between py-2 rounded-lg transition-colors cursor-pointer ${
                    categoryFilter === c.name ? "bg-blue-50/70" : "hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: c.bg }}>
                      <Package className="w-4 h-4" style={{ color: c.fg }} />
                    </div>
                    <span className="text-sm font-medium text-slate-700">{c.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-slate-500">{c.count}</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setCategoryFilter("all")}
              className="mt-3 text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
            >
              View all categories →
            </button>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-900">Low Stock Products</h2>
              <button type="button" onClick={handleViewLowStock} className="text-xs font-semibold text-blue-600 hover:underline cursor-pointer">
                View All
              </button>
            </div>
            <div className="space-y-1">
              {lowStockProducts.map((p) => (
                <div key={p.name} className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#FEF3C7] flex items-center justify-center shrink-0">
                      <Package className="w-4 h-4 text-[#D97706]" />
                    </div>
                    <span className="text-sm font-medium text-slate-700">{p.name}</span>
                  </div>
                  <span className="text-xs font-semibold text-[#D97706]">{p.left} left</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Quick Actions</h2>
            <div className="space-y-2">
              <Link
                href="/products/new"
                className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer text-left"
              >
                <div className="w-9 h-9 rounded-lg bg-[#DCFCE7] flex items-center justify-center shrink-0">
                  <FileSpreadsheet className="w-4 h-4 text-[#16A34A]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">Import Products</p>
                  <p className="text-xs text-slate-400">Import products from Excel file</p>
                </div>
              </Link>
              <button
                type="button"
                onClick={() => showToast(`Exporting ${visibleRows.length} products to Excel...`)}
                className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer text-left"
              >
                <div className="w-9 h-9 rounded-lg bg-[#EFF6FF] flex items-center justify-center shrink-0">
                  <Download className="w-4 h-4 text-[#2563EB]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">Export Products</p>
                  <p className="text-xs text-slate-400">Export products to Excel file</p>
                </div>
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
