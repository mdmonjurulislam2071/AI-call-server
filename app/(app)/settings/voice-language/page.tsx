"use client";

import { useState } from "react";
import { Play, Pause, Save, Sparkles, MessageSquare, Bot } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SettingsTabHeader } from "@/components/settings/SettingsTabHeader";

export default function VoiceLanguageSettingsPage() {
  const [aiVoice, setAiVoice] = useState("Aisha (Female)");
  const [speechSpeed, setSpeechSpeed] = useState("Normal");

  // AI Call Messages State (Bengali)
  const [greetingMsg, setGreetingMsg] = useState(
    "আসসালামু আলাইকুম, আমি আপনার AI সেলস অ্যাসিস্ট্যান্ট কথা বলছি। আপনার অর্ডারের ব্যাপারে কল দিয়েছি।"
  );
  const [orderDetailsMsg, setOrderDetailsMsg] = useState(
    "আপনার অর্ডারে আছে ১টি প্রিমিয়াম শার্ট। ডেলিভারি চার্জসহ সর্বমোট মূল্য ১২৫০ টাকা। আপনি কি এটি কনফার্ম করছেন?"
  );
  const [offerMsg, setOfferMsg] = useState(
    "আজকে অর্ডার কনফার্ম করলে আপনি পাচ্ছেন অতিরিক্ত ১০% ক্যাশব্যাক অফার! আপনি কি অফারটি নিতে চান?"
  );
  const [thankYouMsg, setThankYouMsg] = useState(
    "আপনার অর্ডারটি সফলভাবে কনফার্ম করা হয়েছে। আমরা দ্রুত পণ্যটি ডেলিভারি করে দেব। ধন্যবাদ!"
  );

  const [activePlayingId, setActivePlayingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleSpeak = (id: string, text: string) => {
    if (activePlayingId === id) {
      setActivePlayingId(null);
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    } else {
      setActivePlayingId(id);
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        try {
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.lang = "bn-BD";
          utterance.rate = speechSpeed === "Slow" ? 0.85 : 1.0;
          utterance.onend = () => setActivePlayingId(null);
          utterance.onerror = () => setActivePlayingId(null);
          window.speechSynthesis.speak(utterance);
        } catch {
          setActivePlayingId(null);
        }
      } else {
        setTimeout(() => setActivePlayingId(null), 3000);
      }
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      showToast("Voice & Language settings saved successfully!");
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
        <p className="text-xs text-slate-500 font-medium mt-1">
          Customize AI voice persona, speech speed, and Bengali call messages
        </p>
      </div>

      <SettingsTabHeader />

      <form onSubmit={handleSave} className="space-y-6">
        {/* Card 1: Voice Persona & Speech Speed */}
        <Card className="p-6">
          <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Bot className="w-4 h-4 text-blue-600" />
            AI Voice Persona & Options
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Language</label>
              <div className="w-full px-4 py-2.5 bg-slate-100/80 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 flex items-center gap-2">
                <span>🇧🇩</span>
                <span>Bangla (বাংলা)</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">AI Voice Assistant</label>
              <select
                value={aiVoice}
                onChange={(e) => setAiVoice(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 cursor-pointer"
              >
                <option value="Aisha (Female)">🎙️ Aisha (Female Voice)</option>
                <option value="Noah (Male)">🎙️ Noah (Male Voice)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Speech Speed</label>
              <select
                value={speechSpeed}
                onChange={(e) => setSpeechSpeed(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 cursor-pointer"
              >
                <option value="Normal">Normal Speed</option>
                <option value="Slow">Slow & Clear</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Card 2: AI Bengali Speech Script Messages */}
        <Card className="p-6">
          <div className="mb-5">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-blue-600" />
              AI Call Speech Messages (বাংলা ভয়েস মেসেজসমূহ)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Edit what the AI will say to customers during different stages of the call and test play the audio.
            </p>
          </div>

          <div className="space-y-5">
            {/* 1. Greeting Message */}
            <div className="p-4 bg-slate-50/70 border border-slate-200/80 rounded-2xl space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-800">
                  1. Initial Greeting & Introduction (স্বাগতম ও পরিচয়)
                </label>
                <button
                  type="button"
                  onClick={() => handleSpeak("greeting", greetingMsg)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors cursor-pointer"
                >
                  {activePlayingId === "greeting" ? (
                    <>
                      <Pause className="w-3.5 h-3.5 fill-current" />
                      <span>Stop</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Listen Sample</span>
                    </>
                  )}
                </button>
              </div>
              <textarea
                rows={2}
                value={greetingMsg}
                onChange={(e) => setGreetingMsg(e.target.value)}
                className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 font-medium leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            {/* 2. Order Summary & Price */}
            <div className="p-4 bg-slate-50/70 border border-slate-200/80 rounded-2xl space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-800">
                  2. Order Confirmation & Price (অর্ডার বিবরণ ও মোট টাকা)
                </label>
                <button
                  type="button"
                  onClick={() => handleSpeak("order", orderDetailsMsg)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors cursor-pointer"
                >
                  {activePlayingId === "order" ? (
                    <>
                      <Pause className="w-3.5 h-3.5 fill-current" />
                      <span>Stop</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Listen Sample</span>
                    </>
                  )}
                </button>
              </div>
              <textarea
                rows={2}
                value={orderDetailsMsg}
                onChange={(e) => setOrderDetailsMsg(e.target.value)}
                className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 font-medium leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            {/* 3. Offer & Upsell Message */}
            <div className="p-4 bg-slate-50/70 border border-slate-200/80 rounded-2xl space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-800">
                  3. Special Offer & Cashback (ডিসকাউন্ট ও অফার প্রস্তাব)
                </label>
                <button
                  type="button"
                  onClick={() => handleSpeak("offer", offerMsg)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors cursor-pointer"
                >
                  {activePlayingId === "offer" ? (
                    <>
                      <Pause className="w-3.5 h-3.5 fill-current" />
                      <span>Stop</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Listen Sample</span>
                    </>
                  )}
                </button>
              </div>
              <textarea
                rows={2}
                value={offerMsg}
                onChange={(e) => setOfferMsg(e.target.value)}
                className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 font-medium leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            {/* 4. Thank You & Farewell */}
            <div className="p-4 bg-slate-50/70 border border-slate-200/80 rounded-2xl space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-800">
                  4. Confirmation Thanks & Goodbye (ধন্যবাদ ও বিদায়)
                </label>
                <button
                  type="button"
                  onClick={() => handleSpeak("thanks", thankYouMsg)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors cursor-pointer"
                >
                  {activePlayingId === "thanks" ? (
                    <>
                      <Pause className="w-3.5 h-3.5 fill-current" />
                      <span>Stop</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Listen Sample</span>
                    </>
                  )}
                </button>
              </div>
              <textarea
                rows={2}
                value={thankYouMsg}
                onChange={(e) => setThankYouMsg(e.target.value)}
                className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 font-medium leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <div className="flex justify-end pt-5 mt-4 border-t border-slate-100">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm px-6 py-3 rounded-xl shadow-lg shadow-blue-500/25 transition-all cursor-pointer disabled:opacity-75"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? "Saving..." : "Save Voice Settings"}</span>
            </button>
          </div>
        </Card>
      </form>
    </div>
  );
}
