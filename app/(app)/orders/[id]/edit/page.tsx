"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import { Save, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Toast } from "@/components/ui/Toast";
import { getOrderById, type OrderStatus } from "@/lib/mock-data";
import { useToast } from "@/lib/useToast";

const STATUSES: OrderStatus[] = ["pending", "confirmed", "delivered", "cancelled"];

export default function EditOrderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const order = getOrderById(id);
  const [status, setStatus] = useState<OrderStatus>(order?.status ?? "pending");
  const [saving, setSaving] = useState(false);
  const { message, showToast } = useToast();

  if (!order) {
    return (
      <div>
        <PageHeader title="Order not found" backHref="/orders" />
        <Card className="p-6 text-sm text-slate-500">No order matches id &quot;{id}&quot;.</Card>
      </div>
    );
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      router.push(`/orders/${id}`);
    }, 700);
  };

  const handleCancelOrder = () => {
    if (status === "cancelled") {
      showToast(`${order.id} is already cancelled.`);
      return;
    }
    if (!window.confirm(`Cancel order ${order.id}?`)) return;
    setStatus("cancelled");
    showToast(`${order.id} marked as cancelled. Click "Save Changes" to confirm.`);
  };

  return (
    <div>
      <Toast message={message} />
      <PageHeader title={`Edit ${order.id}`} subtitle="Update order status and details" backHref={`/orders/${id}`} />

      <Card className="p-6 max-w-2xl">
        <form onSubmit={handleSave} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Customer</label>
            <input
              type="text"
              value={order.customerName}
              disabled
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as OrderStatus)}
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Total (৳)</label>
            <input
              type="number"
              defaultValue={order.total}
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
            />
          </div>

          <div className="flex items-center justify-between pt-3">
            <button
              type="button"
              onClick={handleCancelOrder}
              className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 text-sm font-semibold cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              Cancel Order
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
