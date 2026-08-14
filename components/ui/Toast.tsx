import { Sparkles } from "lucide-react";

export function Toast({ message }: { message: string | null }) {
  if (!message) return null;

  return (
    <div className="fixed top-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 text-sm font-medium">
      <Sparkles className="w-4 h-4 text-amber-400" />
      <span>{message}</span>
    </div>
  );
}
