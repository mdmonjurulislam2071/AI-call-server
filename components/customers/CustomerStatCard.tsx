import { Users, UserCheck, ShoppingBag, Phone } from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { CustomerListStat } from "@/lib/customers-list-mock";

const ICONS = {
  users: Users,
  active: UserCheck,
  ordered: ShoppingBag,
  calls: Phone,
} as const;

export function CustomerStatCard({ label, value, delta, icon, bg, fg }: CustomerListStat) {
  const Icon = ICONS[icon];

  return (
    <Card className="p-5">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-11 h-11 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: bg }}>
          <Icon className="w-5 h-5" style={{ color: fg }} />
        </div>
        <span className="text-base font-semibold text-slate-600">{label}</span>
      </div>
      <p className="text-display font-bold text-slate-900">{value}</p>
      <p className="text-xs font-semibold mt-1.5 flex items-center gap-1 text-[#16A34A]">
        <span>↑</span>
        {delta}
      </p>
    </Card>
  );
}
