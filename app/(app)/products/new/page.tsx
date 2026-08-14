"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save, User, UploadCloud } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { BulkUploadProducts } from "@/components/products/BulkUploadProducts";

const TABS = [
  { id: "single", label: "Single Product", icon: User },
  { id: "bulk", label: "Bulk Upload (Excel)", icon: UploadCloud },
] as const;

export default function NewProductPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("single");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      router.push("/products");
    }, 700);
  };

  return (
    <div>
      <PageHeader title="Add New Product" subtitle="Create a new product in the catalog" backHref="/products" />

      <div className="flex items-center gap-2 mb-5">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              tab === id
                ? "bg-[#2563EB] text-white shadow-lg shadow-blue-500/25"
                : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {tab === "bulk" ? (
        <Card className="p-6 max-w-3xl">
          <BulkUploadProducts />
        </Card>
      ) : (
      <Card className="p-6 max-w-2xl">
        <form onSubmit={handleSave} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Product Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Glow Serum 30ml"
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">SKU</label>
              <input
                type="text"
                placeholder="e.g. GLW-SER-30"
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Category</label>
              <input
                type="text"
                placeholder="e.g. Skincare"
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Price (৳)</label>
              <input
                type="number"
                required
                placeholder="0"
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Stock Quantity</label>
              <input
                type="number"
                placeholder="0"
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Description</label>
            <textarea
              rows={3}
              placeholder="Short product description"
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent resize-none"
            />
          </div>

          <div className="flex justify-end pt-3">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold px-5 py-3 rounded-xl shadow-lg shadow-blue-500/25 transition-all cursor-pointer disabled:opacity-70"
            >
              <Save className="w-4 h-4" />
              {saving ? "Saving..." : "Create Product"}
            </button>
          </div>
        </form>
      </Card>
      )}
    </div>
  );
}
