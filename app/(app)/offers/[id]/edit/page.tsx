"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import { Save, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Toast } from "@/components/ui/Toast";
import { getOfferById } from "@/lib/mock-data";
import { useToast } from "@/lib/useToast";

export default function EditOfferPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const offer = getOfferById(id);
  const [saving, setSaving] = useState(false);
  const { message, showToast } = useToast();

  if (!offer) {
    return (
      <div>
        <PageHeader title="Offer not found" backHref="/offers" />
        <Card className="p-6 text-sm text-slate-500">No offer matches id &quot;{id}&quot;.</Card>
      </div>
    );
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      router.push("/offers");
    }, 700);
  };

  const handleDelete = () => {
    if (!window.confirm(`Delete the offer "${offer.title}"? This cannot be undone.`)) return;
    showToast(`"${offer.title}" deleted.`);
    setTimeout(() => router.push("/offers"), 900);
  };

  return (
    <div>
      <Toast message={message} />
      <PageHeader title={`Edit ${offer.title}`} subtitle={`Code: ${offer.code}`} backHref="/offers" />

      <Card className="p-6 max-w-2xl">
        <form onSubmit={handleSave} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Offer Title</label>
            <input
              type="text"
              defaultValue={offer.title}
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Promo Code</label>
              <input
                type="text"
                defaultValue={offer.code}
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Discount</label>
              <input
                type="text"
                defaultValue={offer.discount}
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Valid From</label>
              <input
                type="date"
                defaultValue={offer.validFrom}
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Valid To</label>
              <input
                type="date"
                defaultValue={offer.validTo}
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Description</label>
            <textarea
              rows={3}
              defaultValue={offer.description}
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent resize-none"
            />
          </div>

          <div className="flex items-center justify-between pt-3">
            <button
              type="button"
              onClick={handleDelete}
              className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 text-sm font-semibold cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              Delete Offer
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold px-5 py-3 rounded-xl shadow-lg shadow-blue-500/25 transition-all cursor-pointer disabled:opacity-70"
            >
              <Save className="w-4 h-4" />
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
}
