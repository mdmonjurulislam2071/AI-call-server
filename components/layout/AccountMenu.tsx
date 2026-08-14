"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { User, Settings, LogOut } from "lucide-react";
import { useClickOutside } from "@/lib/useClickOutside";

export function AccountMenu({ trigger, panelClassName = "" }: { trigger: React.ReactNode; panelClassName?: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useClickOutside<HTMLDivElement>(() => setOpen(false));

  return (
    <div className="relative" ref={ref}>
      <button type="button" onClick={() => setOpen((v) => !v)} className="cursor-pointer">
        {trigger}
      </button>

      {open && (
        <div className={`absolute w-52 bg-white rounded-2xl shadow-xl border border-slate-100 py-1.5 z-50 ${panelClassName}`}>
          <Link
            href="/settings/company-profile"
            onClick={() => setOpen(false)}
            className="w-full text-left px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center gap-2.5 transition-colors"
          >
            <User className="w-3.5 h-3.5" />
            View Profile
          </Link>
          <Link
            href="/settings"
            onClick={() => setOpen(false)}
            className="w-full text-left px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center gap-2.5 transition-colors"
          >
            <Settings className="w-3.5 h-3.5" />
            Settings
          </Link>
          <div className="my-1.5 border-t border-slate-100" />
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              router.push("/login");
            }}
            className="w-full text-left px-4 py-2.5 text-xs font-medium text-red-600 hover:bg-red-50 flex items-center gap-2.5 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Log Out
          </button>
        </div>
      )}
    </div>
  );
}
