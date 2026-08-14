"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { SelectDropdown } from "@/components/ui/SelectDropdown";
import { OrdersLineChart } from "@/components/dashboard/OrdersLineChart";
import { ordersOverview, ordersOverview14 } from "@/lib/dashboard-mock";

const PERIOD_OPTIONS = [
  { value: "7", label: "Last 7 Days" },
  { value: "14", label: "Last 14 Days" },
];

export function OrdersOverviewCard() {
  const [period, setPeriod] = useState("7");
  const data = period === "14" ? ordersOverview14 : ordersOverview;

  return (
    <Card className="xl:col-span-3 p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-900">Orders Overview</h2>
        <SelectDropdown options={PERIOD_OPTIONS} value={period} onChange={setPeriod} placeholder="Last 7 Days" defaultValue="7" />
      </div>
      <OrdersLineChart data={data} />
    </Card>
  );
}
