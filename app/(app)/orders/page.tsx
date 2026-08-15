"use client";

import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Filter,
  Download,
  Eye,
  X,
  Phone,
  MapPin,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Sparkles,
  Printer,
  FileText,
  Headphones,
  Ban,
  User,
  RefreshCw,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { SelectDropdown } from "@/components/ui/SelectDropdown";
import { DateRangeButton } from "@/components/ui/DateRangeButton";
import { Toast } from "@/components/ui/Toast";
import { Pagination } from "@/components/ui/Pagination";
import { ActionMenu } from "@/components/ui/ActionMenu";
import { OrderStatCard } from "@/components/orders/OrderStatCard";
import { orderListStats, orderRows as mockOrderRows, orderDetails as mockOrderDetails } from "@/lib/orders-list-mock";
import { customerRows } from "@/lib/customers-list-mock";
import { useToast } from "@/lib/useToast";
import { usePagination } from "@/lib/usePagination";

const PAGE_SIZE = 10;

const statusTone: Record<string, "green" | "amber" | "red"> = {
  Delivered: "green",
  Confirmed: "green",
  Processing: "amber",
  Calling: "amber",
  Cancelled: "red",
};

const STATUS_OPTIONS = [
  { value: "all", label: "All Status" },
  { value: "Confirmed", label: "Confirmed / Delivered" },
  { value: "Processing", label: "Processing" },
  { value: "Cancelled", label: "Cancelled" },
];

const SORT_OPTIONS = [
  { value: "default", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "amount-high", label: "Amount: High to Low" },
  { value: "amount-low", label: "Amount: Low to High" },
];

export default function OrdersPage() {
  const router = useRouter();
  const [liveOrders, setLiveOrders] = useState<any[]>([]);
  const [selectedId, setSelectedId] = useState<string>("");
  const [panelOpen, setPanelOpen] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortKey, setSortKey] = useState("default");
  const { message, showToast } = useToast();

  // Fetch live orders from backend API /api/orders
  const fetchLiveOrders = async () => {
    try {
      const res = await fetch("/api/orders");
      if (res.ok) {
        const data = await res.json();
        setLiveOrders(data);
      }
    } catch (err) {
      console.error("Failed to fetch live orders:", err);
    }
  };

  useEffect(() => {
    fetchLiveOrders();
    const interval = setInterval(fetchLiveOrders, 2000);
    return () => clearInterval(interval);
  }, []);

  // Merge live orders from /api/orders with mock rows
  const allOrders = useMemo(() => {
    const formattedLive = liveOrders.map((o: any) => {
      const dateObj = new Date(o.createdAt);
      const formattedDate = dateObj.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
      const formattedTime = dateObj.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });
      
      let mappedStatus = "Processing";
      if (o.status === "confirmed") mappedStatus = "Confirmed";
      else if (o.status === "cancelled") mappedStatus = "Cancelled";
      else if (o.status === "calling") mappedStatus = "Calling";

      return {
        id: o.id,
        customerId: "CUST-LIVE",
        customer: o.customerName || "Customer",
        phone: o.customerPhone || "1001",
        date: formattedDate,
        time: formattedTime,
        amount: o.total || 0,
        status: mappedStatus as "Delivered" | "Processing" | "Cancelled",
        source: "AI Call",
        items: o.items || [],
        rawOrder: o
      };
    });

    return [...formattedLive, ...mockOrderRows];
  }, [liveOrders]);

  useEffect(() => {
    if (!selectedId && allOrders.length > 0) {
      setSelectedId(allOrders[0].id);
    }
  }, [allOrders, selectedId]);

  const visibleRows = useMemo(() => {
    let rows = statusFilter === "all" ? allOrders : allOrders.filter((o) => o.status === statusFilter);
    rows = [...rows];
    if (sortKey === "oldest") rows.reverse();
    if (sortKey === "amount-high") rows.sort((a, b) => b.amount - a.amount);
    if (sortKey === "amount-low") rows.sort((a, b) => a.amount - b.amount);
    return rows;
  }, [allOrders, statusFilter, sortKey]);

  const { page, setPage, pageCount, start, end } = usePagination(visibleRows.length, PAGE_SIZE);
  const pagedRows = visibleRows.slice(start - 1, end);

  const selected = allOrders.find((o) => o.id === selectedId) ?? allOrders[0] ?? mockOrderRows[0];
  const detail = mockOrderDetails[selected?.id] || {
    subtotal: selected?.amount || 0,
    discount: 0,
    deliveryCharge: 50,
    total: (selected?.amount || 0) + 50,
    items: (selected as any)?.items ? (selected as any).items.map((i: any) => ({ name: i.name, qty: i.quantity, price: i.price, addedByAI: false })) : [],
    timeline: [
      { label: "Order Placed", date: selected?.date || "Today", time: selected?.time || "Now", tone: "done" },
      { label: `AI Call Outcome: ${selected?.status}`, date: selected?.date || "Today", time: selected?.time || "Now", tone: selected?.status === "Cancelled" ? "cancelled" : "done" }
    ]
  };

  const customer = customerRows.find((c) => c.id === selected?.customerId) || {
    id: "CUST-LIVE",
    name: selected?.customer || "Customer",
    email: "customer@gmail.com",
    phone: selected?.phone || "1001",
    location: "Dhanmandi, Dhaka",
    ordersCount: 1,
    spent: selected?.amount || 0,
    avatarColor: "#2563EB"
  };

  const regularItems = detail.items.filter((i: any) => !i.addedByAI);
  const aiItems = detail.items.filter((i: any) => i.addedByAI);

  const handlePrintInvoice = () => window.print();

  const handleCancelOrder = (o: any) => {
    if (o.status === "Cancelled") {
      showToast(`${o.id} is already cancelled.`);
      return;
    }
    if (!window.confirm(`Cancel order ${o.id} for ${o.customer}?`)) return;
    showToast(`${o.id} has been cancelled.`);
  };

  return (
    <div>
      <Toast message={message} />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-5 mb-6">
        {orderListStats.map((s) => (
          <OrderStatCard key={s.label} {...s} />
        ))}
      </div>

      <div className={`grid grid-cols-1 gap-6 ${panelOpen ? "xl:grid-cols-5" : ""}`}>
        <Card className={`p-5 ${panelOpen ? "xl:col-span-3" : ""} overflow-hidden`}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900">All Orders</h2>
              <button 
                onClick={fetchLiveOrders} 
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition"
                title="Refresh Orders"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center gap-2">
              <SelectDropdown options={STATUS_OPTIONS} value={statusFilter} onChange={setStatusFilter} placeholder="All Status" />
              <DateRangeButton className="hidden md:flex px-3 py-2 text-xs font-semibold" />
              <SelectDropdown
                options={SORT_OPTIONS}
                value={sortKey}
                onChange={setSortKey}
                placeholder="Filter"
                defaultValue="default"
                icon={<Filter className="w-3.5 h-3.5 text-slate-400" />}
              />
              <button
                type="button"
                onClick={() => showToast("Exporting orders as CSV...")}
                className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-slate-400 uppercase tracking-wide border-b border-slate-100">
                  <th className="pb-2 pr-3 font-semibold">#</th>
                  <th className="pb-2 pr-3 font-semibold">Order ID</th>
                  <th className="pb-2 pr-3 font-semibold">Customer</th>
                  <th className="pb-2 pr-3 font-semibold">Phone</th>
                  <th className="pb-2 pr-3 font-semibold">Date</th>
                  <th className="pb-2 pr-3 font-semibold">Amount</th>
                  <th className="pb-2 pr-3 font-semibold">Status</th>
                  <th className="pb-2 pr-3 font-semibold">Source</th>
                  <th className="pb-2 font-semibold"></th>
                </tr>
              </thead>
              <tbody>
                {visibleRows.length === 0 && (
                  <tr>
                    <td colSpan={9} className="py-8 text-center text-slate-400">
                      No orders match this filter.
                    </td>
                  </tr>
                )}
                {pagedRows.map((o, i) => (
                  <tr
                    key={o.id}
                    className={`border-b border-slate-50 last:border-0 ${selected?.id === o.id ? "bg-blue-50/40" : "hover:bg-slate-50/60"}`}
                  >
                    <td className="py-3 pr-3 text-slate-400">{start + i}</td>
                    <td className="py-3 pr-3">
                      <button
                        onClick={() => {
                          setSelectedId(o.id);
                          setPanelOpen(true);
                        }}
                        className="font-bold text-blue-600 hover:underline cursor-pointer whitespace-nowrap"
                      >
                        {o.id}
                      </button>
                    </td>
                    <td className="py-3 pr-3 text-slate-800 font-bold whitespace-nowrap">{o.customer}</td>
                    <td className="py-3 pr-3 text-slate-500 font-mono text-xs whitespace-nowrap">{o.phone}</td>
                    <td className="py-3 pr-3 text-slate-500 text-xs whitespace-nowrap">
                      {o.date}
                      <br />
                      {o.time}
                    </td>
                    <td className="py-3 pr-3 text-slate-800 font-black whitespace-nowrap">৳{o.amount.toLocaleString()}</td>
                    <td className="py-3 pr-3">
                      <StatusBadge label={o.status} tone={statusTone[o.status] || "amber"} />
                    </td>
                    <td className="py-3 pr-3">
                      {o.source === "AI Call" ? (
                        <Link href="/ai-calls" className="inline-flex items-center gap-0.5 text-xs font-bold text-blue-600 hover:underline whitespace-nowrap">
                          AI Call
                          <ChevronRight className="w-3 h-3" />
                        </Link>
                      ) : (
                        <span className="text-xs text-slate-500">Website</span>
                      )}
                    </td>
                    <td className="py-3">
                      <ActionMenu
                        items={[
                          {
                            label: "View Details",
                            icon: Eye,
                            onClick: () => {
                              setSelectedId(o.id);
                              setPanelOpen(true);
                            },
                          },
                          { label: "View Customer", icon: User, onClick: () => router.push(`/customers/${o.customerId}`) },
                          ...(o.source === "AI Call"
                            ? [{ label: "Listen to AI Call", icon: Headphones, onClick: () => router.push("/ai-calls") }]
                            : []),
                          { label: "Cancel Order", icon: Ban, danger: true, onClick: () => handleCancelOrder(o) },
                        ]}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-5 mt-2">
            <p className="text-xs text-slate-400">
              Showing {start} to {end} of {visibleRows.length} orders
            </p>
            <Pagination page={page} pageCount={pageCount} onPageChange={setPage} />
          </div>
        </Card>

        {panelOpen && selected && (
          <Card className="xl:col-span-2 p-5 h-fit">
            <div className="flex items-center justify-between mb-1">
              <h2 className="text-lg font-extrabold text-slate-900">Order Details</h2>
              <button
                onClick={() => setPanelOpen(false)}
                className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center justify-between mb-1 mt-3">
              <h3 className="text-lg font-black text-slate-900">{selected.id}</h3>
              <StatusBadge label={selected.status} tone={statusTone[selected.status] || "amber"} />
            </div>
            <p className="text-xs text-slate-400 mb-5 font-medium">
              {selected.date}, {selected.time} <span className="mx-1">•</span> {selected.source}
            </p>

            <div className="mb-5">
              <h3 className="text-xs font-bold text-slate-700 mb-2">Customer Information</h3>
              <div className="flex items-center justify-between gap-3 bg-slate-50/70 rounded-xl p-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0 bg-blue-600"
                  >
                    {selected.customer.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-800 truncate">{selected.customer}</p>
                    <p className="text-[11px] text-slate-500 font-mono flex items-center gap-1 mt-0.5">
                      <Phone className="w-3 h-3 text-slate-400" /> {selected.phone}
                    </p>
                    {customer && (
                      <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5 truncate">
                        <MapPin className="w-3 h-3 text-slate-400 shrink-0" /> {customer.location}
                      </p>
                    )}
                  </div>
                </div>
                <Link
                  href={`/customers/${selected.customerId}`}
                  className="shrink-0 text-xs font-semibold text-blue-600 border border-blue-200 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap"
                >
                  View Customer
                </Link>
              </div>
            </div>

            <div className="mb-5">
              <h3 className="text-xs font-bold text-slate-700 mb-2">Order Summary</h3>
              <div className="space-y-1.5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Subtotal</span>
                  <span className="text-slate-800 font-medium">৳{detail.subtotal.toLocaleString()}</span>
                </div>
                {detail.discount > 0 && (
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Discount</span>
                    <span className="text-[#16A34A] font-medium">- ৳{detail.discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Delivery Charge</span>
                  <span className="text-slate-800 font-medium">৳{detail.deliveryCharge.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between pt-2 mt-1 border-t border-slate-100">
                  <span className="font-bold text-slate-900">Total Amount</span>
                  <span className="font-extrabold text-blue-600">৳{detail.total.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="mb-5">
              <h3 className="text-xs font-bold text-slate-700 mb-2">Order Items ({regularItems.length + aiItems.length})</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="text-left text-slate-400 border-b border-slate-100">
                      <th className="pb-1.5 font-semibold">Product</th>
                      <th className="pb-1.5 font-semibold text-right">Qty</th>
                      <th className="pb-1.5 font-semibold text-right">Price</th>
                      <th className="pb-1.5 font-semibold text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {regularItems.map((item: any, idx: number) => (
                      <tr key={idx} className="border-b border-slate-50 last:border-0">
                        <td className="py-1.5 text-slate-700 font-medium">{item.name}</td>
                        <td className="py-1.5 text-slate-600 text-right">{item.qty}</td>
                        <td className="py-1.5 text-slate-600 text-right">৳{item.price.toLocaleString()}</td>
                        <td className="py-1.5 text-slate-800 font-medium text-right">৳{(item.qty * item.price).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {aiItems.length > 0 && (
                <div className="mt-2 bg-[#DCFCE7]/60 border border-[#16A34A]/20 rounded-xl p-3">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold text-[#15803D] mb-1.5">
                    <Sparkles className="w-3 h-3" /> Added by AI Call
                  </p>
                  {aiItems.map((item: any, idx: number) => (
                    <div key={idx} className="flex items-center justify-between text-xs">
                      <span className="text-slate-700">{item.name}</span>
                      <span className="text-slate-600">
                        {item.qty} × ৳{item.price.toLocaleString()}
                      </span>
                      <span className="font-semibold text-slate-800">৳{(item.qty * item.price).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mb-5">
              <h3 className="text-xs font-bold text-slate-700 mb-3">Order Status Timeline</h3>
              <div className="space-y-4">
                {detail.timeline.map((step: any, i: number) => (
                  <div key={i} className="flex gap-3 relative">
                    {i < detail.timeline.length - 1 && (
                      <span className="absolute left-[9px] top-5 bottom-[-16px] w-px bg-slate-200" />
                    )}
                    {step.tone === "cancelled" ? (
                      <XCircle className="w-5 h-5 text-[#DC2626] shrink-0 bg-white" />
                    ) : (
                      <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0 bg-white" />
                    )}
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-800">{step.label}</p>
                      <p className="text-[11px] text-slate-400">
                        {step.date}, {step.time}
                        {step.note && <span className="text-slate-400"> ({step.note})</span>}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrintInvoice}
                className="flex-1 inline-flex items-center justify-center gap-2 border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold text-sm py-2.5 rounded-xl transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                Print Invoice
              </button>
              <button
                type="button"
                onClick={() => showToast(`Invoice for ${selected.id} is ready to view.`)}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm py-2.5 rounded-xl shadow-lg shadow-blue-500/25 transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                View Invoice
              </button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
