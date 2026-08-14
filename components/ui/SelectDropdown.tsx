"use client";

import { useState } from "react";
import { ChevronDown, Check } from "lucide-react";
import { useClickOutside } from "@/lib/useClickOutside";

export interface SelectOption {
  value: string;
  label: string;
}

export function SelectDropdown({
  options,
  value,
  onChange,
  placeholder,
  defaultValue = "all",
  icon,
  align = "right",
  className = "",
}: {
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  defaultValue?: string;
  icon?: React.ReactNode;
  align?: "left" | "right";
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useClickOutside<HTMLDivElement>(() => setOpen(false));
  const selected = options.find((o) => o.value === value);
  const isActive = value !== defaultValue;

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
          isActive
            ? "border-blue-200 bg-blue-50 text-blue-700"
            : "border-slate-200 text-slate-600 hover:bg-slate-50"
        } ${className}`}
      >
        {icon}
        {isActive && selected ? selected.label : placeholder}
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform ${isActive ? "text-blue-400" : "text-slate-400"} ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          className={`absolute ${align === "right" ? "right-0" : "left-0"} mt-1.5 w-52 bg-white rounded-xl shadow-xl border border-slate-100 py-1.5 z-30 max-h-72 overflow-y-auto`}
        >
          {options.map((o) => (
            <button
              key={o.value}
              type="button"
              onClick={() => {
                onChange(o.value);
                setOpen(false);
              }}
              className="w-full text-left px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-between gap-2 transition-colors cursor-pointer"
            >
              <span className="truncate">{o.label}</span>
              {value === o.value && <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
