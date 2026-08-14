"use client";

import { useState } from "react";
import { Calendar, ChevronDown, Check } from "lucide-react";
import { useClickOutside } from "@/lib/useClickOutside";

const DATE_PRESETS = ["Today", "Yesterday", "Last 7 Days", "Last 30 Days", "This Month (May 2026)", "This Year (2026)"];

export function DateRangeButton({
  label = "11 May – 17 May, 2026",
  compact = false,
  className = "",
}: {
  label?: string;
  compact?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(label);
  const ref = useClickOutside<HTMLDivElement>(() => setOpen(false));
  const presets = [label, ...DATE_PRESETS.filter((p) => p !== label)];

  return (
    <div className="relative" ref={ref}>
      {compact ? (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          title={selected}
          className={`flex w-9 h-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 transition-colors cursor-pointer ${className}`}
        >
          <Calendar className="w-4 h-4" />
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={`flex items-center gap-2 pl-3 pr-2.5 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition-all cursor-pointer ${className}`}
        >
          <Calendar className="w-3.5 h-3.5 text-slate-400" />
          {selected}
          <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
      )}

      {open && (
        <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-1.5 z-50">
          {presets.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => {
                setSelected(p);
                setOpen(false);
              }}
              className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-between gap-2 transition-colors cursor-pointer"
            >
              <span className="truncate">{p}</span>
              {selected === p && <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
