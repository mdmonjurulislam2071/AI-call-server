import Link from "next/link";
import { Package } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { StatCard } from "@/components/dashboard/StatCard";
import { OrdersOverviewCard } from "@/components/dashboard/OrdersOverviewCard";
import { CallsDonutChart } from "@/components/dashboard/CallsDonutChart";
import {
  statCardsRow1,
  statCardsRow2,
  callsStatus,
  callsStatusTotal,
  recentCallsLog,
  topOfferedProducts,
  type CallLogStatus,
} from "@/lib/dashboard-mock";

export const metadata = { title: "Dashboard" };

const callStatusTone: Record<CallLogStatus, "green" | "amber" | "red"> = {
  Successful: "green",
  "In Progress": "amber",
  Failed: "red",
};

const AVATAR_COLORS = ["#2563EB", "#F97316", "#6B7280", "#EF4444", "#7C3AED"];

export default function DashboardPage() {
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-5">
        {statCardsRow1.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-8">
        {statCardsRow2.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6 mb-8">
        <OrdersOverviewCard />

        <Card className="xl:col-span-2 p-5 flex flex-col">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">AI Calls Status</h2>
          <div className="flex-1 flex items-center">
            <CallsDonutChart slices={callsStatus} total={callsStatusTotal} />
          </div>
          <div className="flex justify-end pt-4 mt-2 border-t border-slate-100">
            <Link href="/ai-calls" className="text-xs font-semibold text-blue-600 hover:underline">
              View all calls →
            </Link>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        <Card className="xl:col-span-3 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900">Recent AI Calls</h2>
            <Link href="/ai-calls" className="text-xs font-semibold text-blue-600 hover:underline">
              View all →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-slate-400 uppercase tracking-wide border-b border-slate-100">
                  <th className="pb-2 font-semibold">Customer</th>
                  <th className="pb-2 font-semibold">Phone</th>
                  <th className="pb-2 font-semibold">Status</th>
                  <th className="pb-2 font-semibold">Result</th>
                  <th className="pb-2 font-semibold">Time</th>
                </tr>
              </thead>
              <tbody>
                {recentCallsLog.map((c, i) => (
                  <tr key={c.customer + c.time} className="border-b border-slate-50 last:border-0">
                    <td className="py-3">
                      <div className="flex items-center gap-2.5">
                        <div
                          className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                          style={{ backgroundColor: AVATAR_COLORS[i % AVATAR_COLORS.length] }}
                        >
                          {c.customer.charAt(0)}
                        </div>
                        <span className="font-semibold text-slate-800">{c.customer}</span>
                      </div>
                    </td>
                    <td className="py-3 text-slate-500 text-xs">{c.phone}</td>
                    <td className="py-3">
                      <StatusBadge label={c.status} tone={callStatusTone[c.status]} />
                    </td>
                    <td className="py-3 text-slate-600 text-xs">{c.result}</td>
                    <td className="py-3 text-slate-400 text-xs">{c.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="xl:col-span-2 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900">Top Offered Products (This Week)</h2>
            <Link href="/products" className="text-xs font-semibold text-blue-600 hover:underline">
              View all →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-slate-400 uppercase tracking-wide border-b border-slate-100">
                  <th className="pb-2 font-semibold">Product</th>
                  <th className="pb-2 font-semibold text-right">Offered</th>
                  <th className="pb-2 font-semibold text-right">Added</th>
                </tr>
              </thead>
              <tbody>
                {topOfferedProducts.map((p) => (
                  <tr key={p.name} className="border-b border-slate-50 last:border-0">
                    <td className="py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                          <Package className="w-3.5 h-3.5 text-slate-400" />
                        </div>
                        <span className="font-semibold text-slate-800">{p.name}</span>
                      </div>
                    </td>
                    <td className="py-3 text-slate-600 text-right">{p.offeredCalls}</td>
                    <td className="py-3 text-slate-600 text-right">{p.addedOrders}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
