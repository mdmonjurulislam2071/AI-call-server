"use client";

import { useState } from "react";
import type { CallStatusSlice } from "@/lib/dashboard-mock";

const SIZE = 200;
const CENTER = SIZE / 2;
const RADIUS = 70;
const STROKE = 26;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function CallsDonutChart({
  slices,
  total,
}: {
  slices: CallStatusSlice[];
  total: number;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const sum = slices.reduce((s, x) => s + x.value, 0);

  const segments = slices.map((slice, i) => {
    const priorSum = slices.slice(0, i).reduce((s, x) => s + x.value, 0);
    const fraction = slice.value / sum;
    const gapPx = slices.length > 1 ? 3 : 0;
    const dash = Math.max(fraction * CIRCUMFERENCE - gapPx, 0);
    const rotation = (priorSum / sum) * 360 - 90;
    return { ...slice, dash, rotation, index: i };
  });

  return (
    <div className="flex items-center gap-6">
      <div className="relative shrink-0" style={{ width: SIZE, height: SIZE }}>
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} width={SIZE} height={SIZE} role="img" aria-label="AI calls status breakdown">
          <circle cx={CENTER} cy={CENTER} r={RADIUS} fill="none" stroke="#F1F5F9" strokeWidth={STROKE} />
          {segments.map((seg) => (
            <circle
              key={seg.label}
              cx={CENTER}
              cy={CENTER}
              r={RADIUS}
              fill="none"
              stroke={seg.color}
              strokeWidth={hover === seg.index ? STROKE + 4 : STROKE}
              strokeDasharray={`${seg.dash} ${CIRCUMFERENCE - seg.dash}`}
              strokeLinecap="round"
              transform={`rotate(${seg.rotation} ${CENTER} ${CENTER})`}
              onMouseEnter={() => setHover(seg.index)}
              onMouseLeave={() => setHover(null)}
              style={{ cursor: "pointer", transition: "stroke-width 0.15s" }}
            >
              <title>{`${seg.label}: ${seg.value} (${seg.percent})`}</title>
            </circle>
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-2xl font-extrabold text-slate-900">{total}</span>
          <span className="text-[11px] text-slate-400 font-medium">Total Calls</span>
        </div>
      </div>

      <div className="space-y-3">
        {slices.map((slice, i) => (
          <div
            key={slice.label}
            className={`flex items-center gap-2.5 transition-opacity ${hover !== null && hover !== i ? "opacity-40" : ""}`}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
          >
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: slice.color }} />
            <div>
              <p className="text-xs font-semibold text-slate-800">{slice.label}</p>
              <p className="text-[11px] text-slate-400">
                {slice.value} ({slice.percent})
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
