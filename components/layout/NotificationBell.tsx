"use client";

import { useState } from "react";
import { Bell, CheckCheck, PhoneCall, ShoppingBag, AlertTriangle } from "lucide-react";
import { useClickOutside } from "@/lib/useClickOutside";

interface NotificationItem {
  id: string;
  icon: "call" | "order" | "alert";
  title: string;
  time: string;
  read: boolean;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  { id: "n1", icon: "order", title: "New order ORD-10048 placed by Rahim Uddin", time: "2 min ago", read: false },
  { id: "n2", icon: "call", title: "AI call completed with Salma Akter — order added", time: "18 min ago", read: false },
  { id: "n3", icon: "alert", title: "Hand Sanitizer is out of stock", time: "1 hr ago", read: false },
  { id: "n4", icon: "call", title: "Missed call: Nazmul Hasan did not answer", time: "3 hr ago", read: false },
  { id: "n5", icon: "order", title: "Order ORD-10039 was cancelled", time: "5 hr ago", read: true },
];

const ICONS = { call: PhoneCall, order: ShoppingBag, alert: AlertTriangle };
const ICON_STYLE = {
  call: "bg-[#EFF6FF] text-[#2563EB]",
  order: "bg-[#DCFCE7] text-[#16A34A]",
  alert: "bg-[#FEF3C7] text-[#D97706]",
};

export function NotificationBell({ bordered = false }: { bordered?: boolean }) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(INITIAL_NOTIFICATIONS);
  const ref = useClickOutside<HTMLDivElement>(() => setOpen(false));
  const unread = items.filter((n) => !n.read).length;

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`relative w-9 h-9 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors cursor-pointer ${
          bordered ? "border border-slate-200" : ""
        }`}
      >
        <Bell className="w-4 h-4 text-slate-500" />
        {unread > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-red-500 text-white text-[10px] font-bold rounded-full border-2 border-white flex items-center justify-center">
            {unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-2xl border border-slate-100 z-50 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900">Notifications</h3>
            {unread > 0 && (
              <button
                type="button"
                onClick={() => setItems((prev) => prev.map((n) => ({ ...n, read: true })))}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:underline cursor-pointer"
              >
                <CheckCheck className="w-3 h-3" />
                Mark all as read
              </button>
            )}
          </div>
          <div className="max-h-80 overflow-y-auto">
            {items.map((n) => {
              const Icon = ICONS[n.icon];
              return (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => setItems((prev) => prev.map((x) => (x.id === n.id ? { ...x, read: true } : x)))}
                  className={`w-full flex items-start gap-3 px-4 py-3 text-left border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors cursor-pointer ${
                    !n.read ? "bg-blue-50/40" : ""
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${ICON_STYLE[n.icon]}`}>
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={`text-xs leading-snug ${!n.read ? "font-semibold text-slate-800" : "text-slate-500"}`}>{n.title}</p>
                    <p className="text-[10px] text-slate-400 mt-1">{n.time}</p>
                  </div>
                  {!n.read && <span className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
