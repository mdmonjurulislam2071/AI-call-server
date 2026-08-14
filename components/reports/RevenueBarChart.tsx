"use client";

import { useState } from "react";
import type { RevenuePoint } from "@/lib/reports-mock";

const W = 640;
const H = 280;
const MARGIN = { top: 28, right: 12, bottom: 28, left: 48 };
const PLOT_W = W - MARGIN.left - MARGIN.right;
const PLOT_H = H - MARGIN.top - MARGIN.bottom;
const MAX_Y = 45000;
const Y_TICKS = [0, 15000, 30000, 45000];
const BAR_COLOR = "#2563EB";

function xCenter(i: number, n: number) {
  return MARGIN.left + ((i + 0.5) / n) * PLOT_W;
}
function yScale(v: number) {
  return MARGIN.top + PLOT_H - (v / MAX_Y) * PLOT_H;
}
function formatK(v: number) {
  return v === 0 ? "0" : `${v / 1000}k`;
}

export function RevenueBarChart({ data }: { data: RevenuePoint[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const barWidth = (PLOT_W / data.length) * 0.5;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Daily revenue bar chart">
      <defs>
        <linearGradient id="revenueBarGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#60A5FA" />
        </linearGradient>
      </defs>

      {Y_TICKS.map((t) => (
        <g key={t}>
          <line x1={MARGIN.left} x2={W - MARGIN.right} y1={yScale(t)} y2={yScale(t)} stroke="#F1F5F9" strokeWidth={1} />
          <text x={MARGIN.left - 10} y={yScale(t) + 3} textAnchor="end" fontSize="10" fill="#94A3B8">
            ৳{formatK(t)}
          </text>
        </g>
      ))}

      {data.map((d, i) => {
        const y = yScale(d.revenue);
        return (
          <text key={`label-${d.day}`} x={xCenter(i, data.length)} y={y - 8} textAnchor="middle" fontSize="10" fontWeight={700} fill={BAR_COLOR} opacity={hover === i ? 1 : 0} style={{ transition: "opacity 0.15s" }}>
            ৳{(d.revenue / 1000).toFixed(0)}k
          </text>
        );
      })}

      {data.map((d, i) => {
        const x = xCenter(i, data.length) - barWidth / 2;
        const y = yScale(d.revenue);
        const barH = MARGIN.top + PLOT_H - y;
        return (
          <rect
            key={d.day}
            x={x}
            y={y}
            width={barWidth}
            height={barH}
            rx={5}
            fill="url(#revenueBarGradient)"
            opacity={hover === null || hover === i ? 1 : 0.55}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            style={{ cursor: "pointer", transition: "opacity 0.15s" }}
          >
            <title>{`${d.day}: ৳${d.revenue.toLocaleString()}`}</title>
          </rect>
        );
      })}

      <line x1={MARGIN.left} x2={W - MARGIN.right} y1={MARGIN.top + PLOT_H} y2={MARGIN.top + PLOT_H} stroke="#E2E8F0" strokeWidth={1} />

      {data.map((d, i) => (
        <text key={`x-${d.day}`} x={xCenter(i, data.length)} y={H - 6} textAnchor="middle" fontSize="10" fill="#94A3B8">
          {d.day}
        </text>
      ))}
    </svg>
  );
}
