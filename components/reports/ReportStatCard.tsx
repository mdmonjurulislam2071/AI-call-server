import { Wallet, PhoneCall, CheckCircle2, Clock, ArrowUp, ArrowDown } from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { ReportStat } from "@/lib/reports-mock";

const ICONS = {
  revenue: Wallet,
  calls: PhoneCall,
  orders: CheckCircle2,
  time: Clock,
} as const;

export function ReportStatCard({ label, value, delta, direction, sub, icon, bg, fg }: ReportStat) {
  const Icon = ICONS[icon];
  const DeltaIcon = direction === "up" ? ArrowUp : ArrowDown;
  const deltaColor = direction === "up" ? "text-[#16A34A]" : "text-[#DC2626]";

  return (
    <Card className="p-5">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-11 h-11 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: bg }}>
          <Icon className="w-5 h-5" style={{ color: fg }} />
        </div>
        <span className="text-base font-semibold text-slate-600">{label}</span>
      </div>
      <p className="text-display font-bold text-slate-900">{value}</p>
      <p className={`text-xs font-semibold mt-1.5 flex items-center gap-1 ${deltaColor}`}>
        <DeltaIcon className="w-3 h-3" />
        {delta}
      </p>
      <p className="text-xs text-slate-400 mt-0.5">{sub}</p>
    </Card>
  );
}
