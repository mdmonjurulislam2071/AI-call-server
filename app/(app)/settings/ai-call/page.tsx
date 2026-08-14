"use client";

import { useState, useEffect } from "react";
import { Save, Sparkles, Clock, Bot, Phone, Plus, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SettingsTabHeader } from "@/components/settings/SettingsTabHeader";

interface CallerNumber {
  id: string;
  number: string;
  isPrimary: boolean;
}

const PHONE_PATTERN = /^\+?[\d\s-]{7,}$/;

export default function AICallSettingsPage() {
  const [loaded, setLoaded] = useState(false);
  const [callMode, setCallMode] = useState("Auto Call");
  const [callingStart, setCallingStart] = useState("09:00 AM");
  const [callingEnd, setCallingEnd] = useState("09:00 PM");
  const [maxAttempts, setMaxAttempts] = useState("3");
  const [nightOrderAction, setNightOrderAction] = useState("Hold & Call Next Morning at 09:00 AM");
  const [script, setScript] = useState("Order Confirmation & Offer Script");
  const [suggestDeals, setSuggestDeals] = useState(true);
  const [recordCalls, setRecordCalls] = useState(true);
  const [sendSms, setSendSms] = useState(false);

  const [callerNumbers, setCallerNumbers] = useState<CallerNumber[]>([
    { id: "1", number: "+880 1712-345678", isPrimary: true },
    { id: "2", number: "+880 1955-112233", isPrimary: false },
  ]);

  // পেজ লোড হওয়ার সময় backend থেকে আসল সেভ করা সেটিংস আনো
  useEffect(() => {
    fetch("/api/settings/ai-call")
      .then((res) => res.json())
      .then((data) => {
        if (data.callMode) setCallMode(data.callMode);
        if (data.callingStart) setCallingStart(data.callingStart);
        if (data.callingEnd) setCallingEnd(data.callingEnd);
        if (data.maxAttempts) setMaxAttempts(String(data.maxAttempts));
        if (data.nightOrderAction) setNightOrderAction(data.nightOrderAction);
        if (data.script) setScript(data.script);
        if (typeof data.suggestDeals === "boolean") setSuggestDeals(data.suggestDeals);
        if (typeof data.recordCalls === "boolean") setRecordCalls(data.recordCalls);
        if (typeof data.sendSms === "boolean") setSendSms(data.sendSms);
        if (Array.isArray(data.callerNumbers) && data.callerNumbers.length > 0) {
          setCallerNumbers(data.callerNumbers);
        }
      })
      .catch(() => {
        // backend না চললেও পেজ ডিফল্ট ভ্যালু নিয়ে কাজ করবে
      })
      .finally(() => setLoaded(true));
  }, []);
  const [newNumber, setNewNumber] = useState("");

  const [saving, setSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleAddNumber = () => {
    const trimmed = newNumber.trim();
    if (!trimmed) return;
    if (!PHONE_PATTERN.test(trimmed)) {
      showToast("Please enter a valid phone number.");
      return;
    }
    if (callerNumbers.some((c) => c.number === trimmed)) {
      showToast("This number is already added.");
      return;
    }
    setCallerNumbers((prev) => [...prev, { id: crypto.randomUUID(), number: trimmed, isPrimary: prev.length === 0 }]);
    setNewNumber("");
  };

  const handleRemoveNumber = (id: string) => {
    setCallerNumbers((prev) => {
      const removingPrimary = prev.find((c) => c.id === id)?.isPrimary;
      const filtered = prev.filter((c) => c.id !== id);
      return removingPrimary && filtered.length > 0 ? filtered.map((c, i) => (i === 0 ? { ...c, isPrimary: true } : c)) : filtered;
    });
  };

  const handleSetPrimary = (id: string) => {
    setCallerNumbers((prev) => prev.map((c) => ({ ...c, isPrimary: c.id === id })));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/settings/ai-call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          callMode,
          callingStart,
          callingEnd,
          maxAttempts: Number(maxAttempts),
          nightOrderAction,
          script,
          suggestDeals,
          recordCalls,
          sendSms,
          callerNumbers,
        }),
      });
      if (!res.ok) throw new Error("সেভ ব্যর্থ হয়েছে");
      showToast("AI Call Settings saved successfully!");
    } catch {
      showToast("সেভ করতে সমস্যা হয়েছে — backend চলছে কিনা যাচাই করো।");
    } finally {
      setSaving(false);
    }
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
        <p className="text-xs text-slate-500 font-medium mt-1">Configure AI calling rules and working hours</p>
      </div>

      <SettingsTabHeader />

      <form onSubmit={handleSave} className="space-y-6">
        {/* Card 1: Calling Schedule & Mode */}
        <Card className="p-6">
          <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-600" />
            Calling Hours & Schedule
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Call Mode</label>
              <select
                value={callMode}
                onChange={(e) => setCallMode(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 cursor-pointer"
              >
                <option value="Auto Call">Auto Call (Automatic)</option>
                <option value="Manual Only">Manual Trigger</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Calling Hours</label>
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={callingStart}
                  onChange={(e) => setCallingStart(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 text-center"
                />
                <span className="text-slate-400 text-xs font-bold">-</span>
                <input
                  type="text"
                  value={callingEnd}
                  onChange={(e) => setCallingEnd(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 text-center"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Max Retry Attempts</label>
              <select
                value={maxAttempts}
                onChange={(e) => setMaxAttempts(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 cursor-pointer"
              >
                <option value="2">2 Times</option>
                <option value="3">3 Times</option>
                <option value="5">5 Times</option>
              </select>
            </div>
          </div>

          {/* Off-Hours / Night Orders Handling Setting */}
          <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-4 space-y-2">
            <label className="block text-xs font-bold text-amber-950">
              🌙 Night / Off-Hours Orders Action (গভীর রাতের অর্ডার রুলস)
            </label>
            <select
              value={nightOrderAction}
              onChange={(e) => setNightOrderAction(e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-amber-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
            >
              <option value="Hold & Call Next Morning at 09:00 AM">
                🕒 Hold & Call Next Morning at 09:00 AM (Recommended)
              </option>
              <option value="Call Immediately 24/7">
                ⚡ Call Immediately 24/7 (Ignore Calling Hours)
              </option>
              <option value="Do Not Call">
                🚫 Do Not Call (Manual Confirmation Required)
              </option>
            </select>
            <p className="text-[11px] text-amber-900 leading-relaxed">
              💡 <b>উদাহরণ:</b> রাত ২:০০ টায় কোনো কাস্টমার অর্ডার করলে AI অপেক্ষা করবে এবং পরদিন সকাল ০৯:০০ টায় ওয়ার্কিং আওয়ার্স শুরু হওয়া মাত্রই তাকে কল দিবে।
            </p>
          </div>
        </Card>

        {/* Card 2: AI Caller Numbers */}
        <Card className="p-6">
          <h2 className="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
            <Phone className="w-4 h-4 text-blue-600" />
            AI Caller Numbers
          </h2>
          <p className="text-xs text-slate-500 mb-4">
            Numbers the AI will use as Caller ID when placing outbound calls. Add multiple numbers to distribute call volume.
          </p>

          <div className="space-y-2 mb-4">
            {callerNumbers.map((c) => (
              <div key={c.id} className="flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-100 bg-slate-50/50">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-800 truncate">{c.number}</p>
                    {c.isPrimary && (
                      <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wide">Primary Caller ID</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {!c.isPrimary && (
                    <button
                      type="button"
                      onClick={() => handleSetPrimary(c.id)}
                      className="text-[11px] font-semibold text-blue-600 hover:underline cursor-pointer whitespace-nowrap"
                    >
                      Set as Primary
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleRemoveNumber(c.id)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg text-[#DC2626] bg-[#FEE2E2] hover:bg-[#FECACA] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
            {callerNumbers.length === 0 && <p className="text-xs text-slate-400 text-center py-4">No caller numbers added yet.</p>}
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              value={newNumber}
              onChange={(e) => setNewNumber(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAddNumber();
                }
              }}
              placeholder="e.g. +880 1XXX-XXXXXX"
              className="flex-1 px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <button
              type="button"
              onClick={handleAddNumber}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-200 hover:bg-blue-100 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              Add Number
            </button>
          </div>
        </Card>

        {/* Card 3: AI Behavior & Features */}
        <Card className="p-6">
          <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Bot className="w-4 h-4 text-blue-600" />
            AI Sales Options
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Default Call Script</label>
              <select
                value={script}
                onChange={(e) => setScript(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 cursor-pointer"
              >
                <option value="Order Confirmation & Offer Script">Order Confirmation & Offer Script</option>
                <option value="VIP Repeat Customer Script">VIP Repeat Customer Script</option>
              </select>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <div>
                  <p className="text-xs font-bold text-slate-900">Suggest Additional Products</p>
                  <p className="text-[11px] text-slate-400">AI offers relevant products during call</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSuggestDeals(!suggestDeals)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
                    suggestDeals ? "bg-blue-600" : "bg-slate-200"
                  }`}
                >
                  <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform mt-0.5 ml-0.5 ${suggestDeals ? "translate-x-5" : "translate-x-0"}`} />
                </button>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <div>
                  <p className="text-xs font-bold text-slate-900">Record Call Audio</p>
                  <p className="text-[11px] text-slate-400">Save audio recording for review</p>
                </div>
                <button
                  type="button"
                  onClick={() => setRecordCalls(!recordCalls)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
                    recordCalls ? "bg-blue-600" : "bg-slate-200"
                  }`}
                >
                  <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform mt-0.5 ml-0.5 ${recordCalls ? "translate-x-5" : "translate-x-0"}`} />
                </button>
              </div>

              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="text-xs font-bold text-slate-900">Send Confirmation SMS</p>
                  <p className="text-[11px] text-slate-400">Send SMS summary after call finishes</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSendSms(!sendSms)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
                    sendSms ? "bg-blue-600" : "bg-slate-200"
                  }`}
                >
                  <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform mt-0.5 ml-0.5 ${sendSms ? "translate-x-5" : "translate-x-0"}`} />
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-5 mt-4 border-t border-slate-100">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm px-6 py-3 rounded-xl shadow-lg shadow-blue-500/25 transition-all cursor-pointer disabled:opacity-75"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? "Saving..." : "Save AI Call Settings"}</span>
            </button>
          </div>
        </Card>
      </form>
    </div>
  );
}
