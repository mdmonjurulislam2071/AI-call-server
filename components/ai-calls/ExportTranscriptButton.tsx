"use client";

import { Download } from "lucide-react";
import { Toast } from "@/components/ui/Toast";
import { useToast } from "@/lib/useToast";

export function ExportTranscriptButton({ callId }: { callId: string }) {
  const { message, showToast } = useToast();

  return (
    <>
      <Toast message={message} />
      <button
        type="button"
        onClick={() => showToast(`Exporting transcript for ${callId}...`)}
        className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-sm font-semibold px-4 py-2.5 rounded-xl transition-all cursor-pointer"
      >
        <Download className="w-4 h-4" />
        Export
      </button>
    </>
  );
}
