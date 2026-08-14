import { Box, Layers, Warehouse, Database, Tag } from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { ProductListStat } from "@/lib/products-list-mock";

const ICONS = {
  total: Box,
  categories: Layers,
  "low-stock": Warehouse,
  "out-of-stock": Database,
  value: Tag,
} as const;

export function ProductListStatCard({ label, value, subtitle, icon, bg, fg }: ProductListStat) {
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
      <p className="text-xs text-slate-400 mt-1.5">{subtitle}</p>
    </Card>
  );
}
