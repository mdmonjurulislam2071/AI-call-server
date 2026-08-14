"use client";

import { useState } from "react";
import { RefreshCw } from "lucide-react";

export function RefreshButton({ onRefresh, className = "" }: { onRefresh?: () => void; className?: string }) {
  const [spinning, setSpinning] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        if (spinning) return;
        setSpinning(true);
        setTimeout(() => {
          setSpinning(false);
          onRefresh?.();
        }, 600);
      }}
      title="Refresh data"
      className={`w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 cursor-pointer transition-colors ${
        spinning ? "text-blue-600 border-blue-200" : ""
      } ${className}`}
    >
      <RefreshCw className={`w-3.5 h-3.5 ${spinning ? "animate-spin" : ""}`} />
    </button>
  );
}
