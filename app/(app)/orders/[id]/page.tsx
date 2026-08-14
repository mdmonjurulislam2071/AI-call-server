import Link from "next/link";
import { notFound } from "next/navigation";
import { Pencil, User, Calendar, Radio } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { OrderStatusBadge } from "@/components/ui/StatusBadge";
import { getOrderById } from "@/lib/mock-data";

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = getOrderById(id);
  if (!order) notFound();

  return (
    <div>
      <PageHeader
        title={order.id}
        subtitle="Order details"
        backHref="/orders"
        actions={
          <Link
            href={`/orders/${id}/edit`}
            className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-lg shadow-blue-500/25 transition-all cursor-pointer"
          >
            <Pencil className="w-4 h-4" />
            Edit Order
          </Link>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900">Items</h2>
            <OrderStatusBadge status={order.status} />
          </div>
          <div className="divide-y divide-slate-50">
            {order.items.map((item) => (
              <div key={item.productId} className="flex items-center justify-between py-3">
                <div>
                  <Link href={`/products/${item.productId}/edit`} className="text-sm font-semibold text-slate-800 hover:text-blue-600">
                    {item.name}
                  </Link>
                  <p className="text-xs text-slate-400 mt-0.5">Qty {item.qty} × ৳{item.price.toLocaleString()}</p>
                </div>
                <p className="text-sm font-medium text-slate-800">৳{(item.qty * item.price).toLocaleString()}</p>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between pt-4 mt-2 border-t border-slate-100">
            <span className="text-lg font-semibold text-slate-900">Total</span>
            <span className="text-lg font-extrabold text-slate-900">৳{order.total.toLocaleString()}</span>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2 text-slate-600">
              <User className="w-4 h-4 text-slate-400" />
              <Link href={`/customers/${order.customerId}`} className="hover:text-blue-600">
                {order.customerName}
              </Link>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Calendar className="w-4 h-4 text-slate-400" /> {order.placedAt}
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Radio className="w-4 h-4 text-slate-400" /> {order.channel}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
