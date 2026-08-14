"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Filter,
  Eye,
  X,
  Phone,
  Bot,
  User,
  Headphones,
  MessageSquare,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { SelectDropdown } from "@/components/ui/SelectDropdown";
import { RefreshButton } from "@/components/ui/RefreshButton";
import { Toast } from "@/components/ui/Toast";
import { Pagination } from "@/components/ui/Pagination";
import { CallListStatCard } from "@/components/ai-calls/CallListStatCard";
import { CallAudioPlayer } from "@/components/ai-calls/CallAudioPlayer";
import { callListStats, callRows, callDetails, type CallRowStatus } from "@/lib/ai-calls-list-mock";
import { customerRows } from "@/lib/customers-list-mock";
import { useToast } from "@/lib/useToast";
import { usePagination } from "@/lib/usePagination";

const PAGE_SIZE = 5;

const SORT_OPTIONS = [
  { value: "default", label: "Newest First" },
  { value: "duration-high", label: "Longest Duration" },
  { value: "duration-low", label: "Shortest Duration" },
];

function durationToSeconds(d: string) {
  const [m, s] = d.split(":").map(Number);
  return Number.isFinite(m) && Number.isFinite(s) ? m * 60 + s : -1;
}

const statusTone = {
  Completed: "green",
  "In Progress": "amber",
  Failed: "red",
  Pending: "blue",
} as const satisfies Record<CallRowStatus, "green" | "amber" | "red" | "blue">;

const resultTone: Record<string, string> = {
  "Order Added": "text-[#16A34A] font-semibold",
  "No Interest": "text-slate-500",
  "Call Failed": "text-[#DC2626] font-semibold",
  "No Answer": "text-[#DC2626] font-semibold",
  "—": "text-slate-300",
};

const TABS: { id: "All" | CallRowStatus; label: string; count: number }[] = [
  { id: "All", label: "All", count: 856 },
  { id: "Pending", label: "Pending", count: 134 },
  { id: "In Progress", label: "In Progress", count: 120 },
  { id: "Completed", label: "Completed", count: 642 },
  { id: "Failed", label: "Failed", count: 94 },
];

export default function AICallsPage() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("All");
  const [selectedId, setSelectedId] = useState(callRows[0].id);
  const [panelOpen, setPanelOpen] = useState(true);
  const [showPlayer, setShowPlayer] = useState(false);
  const [activeLineIdx, setActiveLineIdx] = useState<number | null>(null);
  const [sortKey, setSortKey] = useState("default");
  const { message, showToast } = useToast();

  const visibleRows = useMemo(() => {
    let rows = tab === "All" ? callRows : callRows.filter((r) => r.status === tab);
    rows = [...rows];
    if (sortKey === "duration-high") rows.sort((a, b) => durationToSeconds(b.duration) - durationToSeconds(a.duration));
    if (sortKey === "duration-low") rows.sort((a, b) => durationToSeconds(a.duration) - durationToSeconds(b.duration));
    return rows;
  }, [tab, sortKey]);

  const { page, setPage, pageCount, start, end } = usePagination(visibleRows.length, PAGE_SIZE);
  const pagedRows = visibleRows.slice(start - 1, end);

  const selected = callRows.find((c) => c.id === selectedId) ?? callRows[0];
  const detail = callDetails[selected.id];
  const customer = customerRows.find((c) => c.id === selected.customerId);

  return (
    <div>
      <Toast message={message} />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-5 mb-6">
        {callListStats.map((s) => (
          <CallListStatCard key={s.label} {...s} />
        ))}
      </div>

      <div className={`grid grid-cols-1 gap-6 ${panelOpen ? "xl:grid-cols-3" : ""}`}>
        <Card className={`p-5 ${panelOpen ? "xl:col-span-2" : ""} overflow-hidden`}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="text-lg font-semibold text-slate-900">All AI Calls</h2>
            <div className="flex items-center gap-2">
              <SelectDropdown
                options={SORT_OPTIONS}
                value={sortKey}
                onChange={setSortKey}
                placeholder="Filter"
                defaultValue="default"
                icon={<Filter className="w-3.5 h-3.5 text-slate-400" />}
              />
              <RefreshButton onRefresh={() => showToast("Call list refreshed.")} />
            </div>
          </div>

          <div className="flex items-center gap-5 border-b border-slate-100 mb-4 overflow-x-auto">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`shrink-0 pb-3 text-sm font-semibold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                  tab === t.id ? "border-[#2563EB] text-[#2563EB]" : "border-transparent text-slate-500 hover:text-slate-700"
                }`}
              >
                {t.label} ({t.count})
              </button>
            ))}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-slate-400 uppercase tracking-wide border-b border-slate-100">
                  <th className="pb-2 pr-1.5 font-semibold">#</th>
                  <th className="pb-2 pr-1.5 font-semibold">Customer</th>
                  <th className="pb-2 pr-1.5 font-semibold">Phone</th>
                  <th className="pb-2 pr-1.5 font-semibold">Order ID</th>
                  <th className="pb-2 pr-1.5 font-semibold">Status</th>
                  <th className="pb-2 pr-1.5 font-semibold">Start Time</th>
                  <th className="pb-2 pr-1.5 font-semibold">Duration</th>
                  <th className="pb-2 pr-1.5 font-semibold">Result</th>
                  <th className="pb-2 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {pagedRows.map((c, i) => {
                  const rowCustomer = customerRows.find((cu) => cu.id === c.customerId);
                  return (
                    <tr
                      key={c.id}
                      className={`border-b border-slate-50 last:border-0 ${selected.id === c.id ? "bg-blue-50/40" : "hover:bg-slate-50/60"}`}
                    >
                      <td className="py-3 pr-1.5 text-slate-400">{start + i}</td>
                      <td className="py-3 pr-1.5">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0"
                            style={{ backgroundColor: rowCustomer?.avatarColor ?? "#2563EB" }}
                          >
                            {c.customer.charAt(0)}
                          </div>
                          <span className="font-semibold text-slate-800 whitespace-nowrap">{c.customer}</span>
                        </div>
                      </td>
                      <td className="py-3 pr-1.5 text-slate-500 text-xs whitespace-nowrap">{c.phone}</td>
                      <td className="py-3 pr-1.5">
                        <Link href="/orders" className="text-blue-600 font-semibold hover:underline whitespace-nowrap">
                          {c.orderId}
                        </Link>
                      </td>
                      <td className="py-3 pr-1.5">
                        <StatusBadge label={c.status} tone={statusTone[c.status]} />
                      </td>
                      <td className="py-3 pr-1.5 text-slate-500 text-xs whitespace-nowrap">
                        {c.date ? (
                          <>
                            {c.date.replace(" 2024", "")}
                            <br />
                            {c.time}
                          </>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className="py-3 pr-1.5 text-slate-700 whitespace-nowrap">{c.duration}</td>
                      <td className={`py-3 pr-1.5 text-xs whitespace-nowrap ${resultTone[c.result] ?? "text-slate-500"}`}>{c.result}</td>
                      <td className="py-3">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => {
                              setSelectedId(c.id);
                              setPanelOpen(true);
                            }}
                            title="View Details"
                            className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-colors cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          {detail && detail.transcript.length > 0 && (
                            <button
                              onClick={() => {
                                setSelectedId(c.id);
                                setPanelOpen(true);
                                setShowPlayer(true);
                              }}
                              title="Listen to Recording"
                              className="w-7 h-7 flex items-center justify-center rounded-lg text-blue-600 hover:bg-blue-100 transition-colors cursor-pointer bg-blue-50"
                            >
                              <Headphones className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {visibleRows.length === 0 && (
                  <tr>
                    <td colSpan={9} className="py-8 text-center text-slate-400">
                      No calls in this category yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-5 mt-2">
            <p className="text-xs text-slate-400">
              Showing {start} to {end} of {visibleRows.length} calls
            </p>
            <Pagination page={page} pageCount={pageCount} onPageChange={setPage} />
          </div>
        </Card>

        {panelOpen && (
          <Card className="xl:col-span-1 p-5 h-fit">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-900">Call Details</h2>
              <button
                onClick={() => setPanelOpen(false)}
                className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-3 mb-1">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                style={{ backgroundColor: customer?.avatarColor ?? "#2563EB" }}
              >
                {selected.customer.charAt(0)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold text-slate-900">{selected.customer}</p>
                  <StatusBadge label={selected.status} tone={statusTone[selected.status]} />
                </div>
                <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
                  <Phone className="w-3 h-3 text-slate-400" /> {selected.phone}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-400 mb-4">
              Order ID: <span className="text-slate-600 font-medium">{selected.orderId}</span>
              {selected.date && (
                <>
                  {" "}
                  | {selected.date}, {selected.time}
                </>
              )}
            </p>

            {detail.transcript.length > 0 ? (
              <div className="bg-slate-50/70 rounded-xl p-4 mb-5">
                <h3 className="text-xs font-bold text-slate-700 mb-3">Call Summary</h3>
                <div className="grid grid-cols-2 gap-y-2 text-xs">
                  <span className="text-slate-400">Duration</span>
                  <span className="text-slate-800 font-medium">{selected.duration}</span>
                  <span className="text-slate-400">AI Agent</span>
                  <span className="text-slate-800 font-medium">{detail.aiAgent}</span>
                  <span className="text-slate-400">Result</span>
                  <span className={resultTone[selected.result] ?? "text-slate-800 font-medium"}>{selected.result}</span>
                  <span className="text-slate-400">Additional Orders</span>
                  <span className="text-slate-800 font-medium">{detail.additionalOrders}</span>
                  <span className="text-slate-400">Additional Order Value</span>
                  <span className="text-slate-800 font-medium">{detail.additionalOrderValue}</span>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-sm text-slate-500 bg-slate-50/70 rounded-xl p-4 mb-5">
                <MessageSquare className="w-4 h-4 text-slate-400 shrink-0" />
                {detail.note}
              </div>
            )}

            {detail.transcript.length > 0 && (
              <div className="mb-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-bold text-slate-700">Conversation Summary</h3>
                  <button
                    type="button"
                    onClick={() => setShowPlayer(true)}
                    className="text-[11px] font-semibold text-blue-600 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    Listen with Transcript →
                  </button>
                </div>
                <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                  {detail.transcript.map((line, i) => (
                    <div
                      key={i}
                      className={`flex gap-2 transition-all ${line.speaker === "Customer" ? "flex-row-reverse" : ""}`}
                    >
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                          line.speaker === "AI" ? "bg-[#EEF2FF] text-[#4F46E5]" : "bg-[#DCFCE7] text-[#16A34A]"
                        }`}
                      >
                        {line.speaker === "AI" ? <Bot className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                      </div>
                      <div className={`max-w-[80%] ${line.speaker === "Customer" ? "text-right" : ""}`}>
                        <div
                          className={`inline-block px-3 py-2 rounded-2xl text-xs leading-relaxed transition-all ${
                            activeLineIdx === i
                              ? "ring-2 ring-blue-500 shadow-md bg-blue-100 text-blue-950 font-medium scale-[1.02]"
                              : line.speaker === "AI"
                              ? "bg-[#EEF2FF] text-slate-700 rounded-tl-sm"
                              : "bg-[#DCFCE7] text-slate-700 rounded-tr-sm"
                          }`}
                        >
                          {line.text}
                        </div>
                        <p className="text-[10px] text-slate-400 mt-1 px-1">{line.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {detail.addedProducts.length > 0 && (
              <div className="mb-5">
                <h3 className="text-xs font-bold text-slate-700 mb-2">Added Products</h3>
                <table className="w-full text-xs">
                  <thead>
                    <tr className="text-left text-slate-400 border-b border-slate-100">
                      <th className="pb-1.5 font-semibold">Product</th>
                      <th className="pb-1.5 font-semibold text-right">Qty</th>
                      <th className="pb-1.5 font-semibold text-right">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {detail.addedProducts.map((p) => (
                      <tr key={p.name} className="border-b border-slate-50 last:border-0">
                        <td className="py-1.5 text-slate-700">{p.name}</td>
                        <td className="py-1.5 text-slate-600 text-right">{p.qty}</td>
                        <td className="py-1.5 text-slate-800 font-medium text-right">৳{p.price.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {showPlayer && detail.transcript.length > 0 ? (
              <div className="mt-4 mb-2">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-slate-500">Call Audio Player</span>
                  <button
                    onClick={() => setShowPlayer(false)}
                    className="text-[11px] text-slate-400 hover:text-slate-600 font-medium cursor-pointer"
                  >
                    Hide Player
                  </button>
                </div>
                <CallAudioPlayer
                  compact
                  callId={selected.id}
                  customerName={selected.customer}
                  durationStr={selected.duration}
                  transcript={detail.transcript}
                  onActiveLineChange={(idx) => setActiveLineIdx(idx)}
                />
              </div>
            ) : (
              <button
                disabled={detail.transcript.length === 0}
                onClick={() => setShowPlayer(true)}
                className="w-full inline-flex items-center justify-center gap-2 border border-blue-200 text-blue-600 hover:bg-blue-50 font-semibold text-sm py-2.5 rounded-xl transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <Headphones className="w-4 h-4" />
                Listen to Call Recording
              </button>
            )}
          </Card>
        )}
      </div>
    </div>
  );
}
