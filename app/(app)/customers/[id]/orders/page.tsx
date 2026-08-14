import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { OrderStatusBadge } from "@/components/ui/StatusBadge";
import { getCustomerById, getOrdersForCustomer } from "@/lib/mock-data";

export default async function CustomerOrderHistoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const customer = getCustomerById(id);
  if (!customer) notFound();

  const customerOrders = getOrdersForCustomer(id);
  const totalSpent = customerOrders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.total, 0);

  return (
    <div>
      <PageHeader
        title={`${customer.name}'s Order History`}
        subtitle={`${customerOrders.length} orders · ৳${totalSpent.toLocaleString()} lifetime value`}
        backHref={`/customers/${id}`}
      />

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-slate-400 uppercase tracking-wide bg-slate-50/70 border-b border-slate-100">
                <th className="px-5 py-3 font-semibold">Order</th>
                <th className="px-5 py-3 font-semibold">Items</th>
                <th className="px-5 py-3 font-semibold">Channel</th>
                <th className="px-5 py-3 font-semibold">Total</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold">Placed</th>
              </tr>
            </thead>
            <tbody>
              {customerOrders.map((o) => (
                <tr key={o.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60">
                  <td className="px-5 py-4">
                    <Link href={`/orders/${o.id}`} className="font-semibold text-slate-800 hover:text-blue-600">
                      {o.id}
                    </Link>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{o.items.map((i) => i.name).join(", ")}</td>
                  <td className="px-5 py-4 text-slate-500 text-xs">{o.channel}</td>
                  <td className="px-5 py-4 text-slate-800 font-medium">৳{o.total.toLocaleString()}</td>
                  <td className="px-5 py-4">
                    <OrderStatusBadge status={o.status} />
                  </td>
                  <td className="px-5 py-4 text-slate-500 text-xs">{o.placedAt}</td>
                </tr>
              ))}
              {customerOrders.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-slate-400">
                    No orders yet for this customer.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
