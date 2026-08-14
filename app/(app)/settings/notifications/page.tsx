"use client";

import { useState } from "react";
import { Save, Sparkles, Bell, ShoppingBag, PhoneCall, AlertTriangle } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SettingsTabHeader } from "@/components/settings/SettingsTabHeader";

export default function NotificationSettingsPage() {
  const [newOrderEmail, setNewOrderEmail] = useState(true);
  const [newOrderPush, setNewOrderPush] = useState(true);
  const [callCompletedAlert, setCallCompletedAlert] = useState(true);
  const [callFailedAlert, setCallFailedAlert] = useState(true);
  const [lowStockAlert, setLowStockAlert] = useState(true);

  const [saving, setSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      showToast("Notification preferences saved successfully!");
    }, 500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-6">
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-bounce border border-slate-700 text-xs font-semibold">
          <Sparkles className="w-4 h-4 text-yellow-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Settings</h1>
        <p className="text-xs text-slate-500 font-medium mt-1">Choose when and how you receive alerts</p>
      </div>

      <SettingsTabHeader />

      <Card className="p-6">
        <form onSubmit={handleSave} className="space-y-6">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Bell className="w-4 h-4 text-blue-600" />
            Notification Alerts
          </h2>

          <div className="space-y-4 divide-y divide-slate-100">
            {/* New Order Email */}
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">New Order Email Notification</p>
                  <p className="text-[11px] text-slate-400">Receive an email whenever a customer places an order</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setNewOrderEmail(!newOrderEmail)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
                  newOrderEmail ? "bg-blue-600" : "bg-slate-200"
                }`}
              >
                <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform mt-0.5 ml-0.5 ${newOrderEmail ? "translate-x-5" : "translate-x-0"}`} />
              </button>
            </div>

            {/* Browser Push Notification */}
            <div className="flex items-center justify-between pt-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                  <Bell className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Browser Push Notifications</p>
                  <p className="text-[11px] text-slate-400">Show instant pop-up notifications on screen</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setNewOrderPush(!newOrderPush)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
                  newOrderPush ? "bg-blue-600" : "bg-slate-200"
                }`}
              >
                <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform mt-0.5 ml-0.5 ${newOrderPush ? "translate-x-5" : "translate-x-0"}`} />
              </button>
            </div>

            {/* AI Call Completed */}
            <div className="flex items-center justify-between pt-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                  <PhoneCall className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">AI Call Completion Alert</p>
                  <p className="text-[11px] text-slate-400">Get notified as soon as an AI call finishes</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCallCompletedAlert(!callCompletedAlert)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
                  callCompletedAlert ? "bg-blue-600" : "bg-slate-200"
                }`}
              >
                <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform mt-0.5 ml-0.5 ${callCompletedAlert ? "translate-x-5" : "translate-x-0"}`} />
              </button>
            </div>

            {/* Call Failed Alert */}
            <div className="flex items-center justify-between pt-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Failed Call Warning Alert</p>
                  <p className="text-[11px] text-slate-400">Get notified if an AI call fails or is disconnected</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCallFailedAlert(!callFailedAlert)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
                  callFailedAlert ? "bg-blue-600" : "bg-slate-200"
                }`}
              >
                <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform mt-0.5 ml-0.5 ${callFailedAlert ? "translate-x-5" : "translate-x-0"}`} />
              </button>
            </div>

            {/* Low Stock Alert */}
            <div className="flex items-center justify-between pt-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                  <Bell className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Low Stock Product Alert</p>
                  <p className="text-[11px] text-slate-400">Notify when product stock drops below threshold</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLowStockAlert(!lowStockAlert)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
                  lowStockAlert ? "bg-blue-600" : "bg-slate-200"
                }`}
              >
                <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform mt-0.5 ml-0.5 ${lowStockAlert ? "translate-x-5" : "translate-x-0"}`} />
              </button>
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-slate-100">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm px-6 py-3 rounded-xl shadow-lg shadow-blue-500/25 transition-all cursor-pointer disabled:opacity-75"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? "Saving..." : "Save Notification Preferences"}</span>
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
}
