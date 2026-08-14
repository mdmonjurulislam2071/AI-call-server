"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  Bot,
  Globe,
  Bell,
} from "lucide-react";

export const SETTINGS_TABS = [
  { id: "company-profile", label: "Company Profile", href: "/settings/company-profile", icon: Building2 },
  { id: "ai-call", label: "AI Call Settings", href: "/settings/ai-call", icon: Bot },
  { id: "voice-language", label: "Voice & Language", href: "/settings/voice-language", icon: Globe },
  { id: "notifications", label: "Notifications", href: "/settings/notifications", icon: Bell },
];

export function SettingsTabHeader() {
  const pathname = usePathname();

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-2 mb-6 shadow-sm overflow-x-auto">
      <div className="flex items-center gap-1 min-w-max">
        {SETTINGS_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = pathname === tab.href || (pathname === "/settings" && tab.id === "notifications");
          return (
            <Link
              key={tab.id}
              href={tab.href}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                isActive
                  ? "bg-[#EEF2FF] text-[#4F46E5] shadow-xs border border-indigo-100 font-bold"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? "text-[#4F46E5]" : "text-slate-400"}`} />
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
