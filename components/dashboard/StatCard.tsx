import {
  ShoppingBag,
  Phone,
  CheckCircle2,
  ShoppingCart,
  Coins,
  Percent,
  XCircle,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { StatCard as StatCardData } from "@/lib/dashboard-mock";

const ICONS = {
  orders: ShoppingBag,
  calls: Phone,
  success: CheckCircle2,
  "additional-orders": ShoppingCart,
  "order-value": Coins,
  "success-rate": Percent,
  failed: XCircle,
} as const;

export function StatCard({ label, value, delta, direction, icon, color }: StatCardData) {
  const Icon = ICONS[icon];
  const DeltaIcon = direction === "up" ? ArrowUp : ArrowDown;
  const deltaColor = direction === "up" ? "text-[#16A34A]" : "text-[#DC2626]";

  return (
    <Card className="p-5">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-11 h-11 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: color }}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <span className="text-base font-semibold text-slate-600">{label}</span>
      </div>
      <p className="text-display font-bold text-slate-900">{value}</p>
      <p className={`text-xs font-semibold mt-1.5 flex items-center gap-1 ${deltaColor}`}>
        <DeltaIcon className="w-3 h-3" />
        {delta}
      </p>
    </Card>
  );
}
