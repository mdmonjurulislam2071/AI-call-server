import Link from "next/link";
import { notFound } from "next/navigation";
import { Phone, Mail, MapPin, ShoppingBag, StickyNote } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { CustomerStatusBadge, OrderStatusBadge } from "@/components/ui/StatusBadge";
import { getCustomerById, getOrdersForCustomer } from "@/lib/mock-data";

export default async function CustomerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const customer = getCustomerById(id);
  if (!customer) notFound();

  const customerOrders = getOrdersForCustomer(id);

  return (
    <div>
      <PageHeader
        title={customer.name}
        subtitle={customer.id}
        backHref="/customers"
        actions={
          <Link
            href={`/customers/${id}/orders`}
            className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-lg shadow-blue-500/25 transition-all cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            Order History
          </Link>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6 lg:col-span-1">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900">Profile</h2>
            <CustomerStatusBadge status={customer.status} />
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2 text-slate-600">
              <Phone className="w-4 h-4 text-slate-400" /> {customer.phone}
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Mail className="w-4 h-4 text-slate-400" /> {customer.email}
            </div>
            <div className="flex items-start gap-2 text-slate-600">
              <MapPin className="w-4 h-4 text-slate-400 mt-0.5" /> {customer.address}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-5 pt-5 border-t border-slate-100">
            <div>
              <p className="text-xs text-slate-400">Total Orders</p>
              <p className="text-lg font-extrabold text-slate-900">{customer.totalOrders}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Total Spent</p>
              <p className="text-lg font-extrabold text-slate-900">৳{customer.totalSpent.toLocaleString()}</p>
            </div>
          </div>
          <div className="mt-5 pt-5 border-t border-slate-100">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
              <StickyNote className="w-3.5 h-3.5" /> Notes
            </div>
            <p className="text-sm text-slate-600">{customer.notes}</p>
          </div>
        </Card>

        <Card className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900">Recent Orders</h2>
            <Link href={`/customers/${id}/orders`} className="text-xs font-semibold text-blue-600 hover:underline">
              View full history
            </Link>
          </div>
          {customerOrders.length === 0 ? (
            <p className="text-sm text-slate-400">No orders yet.</p>
          ) : (
            <div className="space-y-2">
              {customerOrders.map((o) => (
                <Link
                  key={o.id}
                  href={`/orders/${o.id}`}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors border border-slate-50"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{o.id}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{o.placedAt} · {o.channel}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-slate-800">৳{o.total.toLocaleString()}</span>
                    <OrderStatusBadge status={o.status} />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
