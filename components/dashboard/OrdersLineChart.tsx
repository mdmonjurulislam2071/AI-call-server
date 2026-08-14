"use client";

import { useState } from "react";
import type { OrdersPoint } from "@/lib/dashboard-mock";

const W = 640;
const H = 300;
const MARGIN = { top: 36, right: 24, bottom: 28, left: 40 };
const PLOT_W = W - MARGIN.left - MARGIN.right;
const PLOT_H = H - MARGIN.top - MARGIN.bottom;
const MAX_Y = 800;
const Y_TICKS = [0, 200, 400, 600, 800];

const TOTAL_COLOR = "#2563EB";
const ADDITIONAL_COLOR = "#16A34A";

function xScale(i: number, n: number) {
  return MARGIN.left + (n === 1 ? 0 : (i / (n - 1)) * PLOT_W);
}
function yScale(v: number) {
  return MARGIN.top + PLOT_H - (v / MAX_Y) * PLOT_H;
}

function pathFor(data: OrdersPoint[], key: "total" | "additional") {
  return data
    .map((d, i) => `${i === 0 ? "M" : "L"} ${xScale(i, data.length).toFixed(1)} ${yScale(d[key]).toFixed(1)}`)
    .join(" ");
}

export function OrdersLineChart({ data }: { data: OrdersPoint[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const showValueLabels = data.length <= 8;

  return (
    <div>
      <div className="flex items-center gap-5 mb-2">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: TOTAL_COLOR }} />
          Total Orders
        </span>
        <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: ADDITIONAL_COLOR }} />
          Additional Orders
        </span>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Orders overview line chart">
        {Y_TICKS.map((t) => (
          <g key={t}>
            <line
              x1={MARGIN.left}
              x2={W - MARGIN.right}
              y1={yScale(t)}
              y2={yScale(t)}
              stroke="#F1F5F9"
              strokeWidth={1}
            />
            <text x={MARGIN.left - 8} y={yScale(t) + 3} textAnchor="end" fontSize="10" fill="#94A3B8">
              {t}
            </text>
          </g>
        ))}

        {data.map((d, i) => (
          <text
            key={d.date}
            x={xScale(i, data.length)}
            y={H - 6}
            textAnchor="middle"
            fontSize="10"
            fill="#94A3B8"
          >
            {d.date}
          </text>
        ))}

        {hover !== null && (
          <line
            x1={xScale(hover, data.length)}
            x2={xScale(hover, data.length)}
            y1={MARGIN.top}
            y2={H - MARGIN.bottom}
            stroke="#CBD5E1"
            strokeWidth={1}
            strokeDasharray="3 3"
          />
        )}

        <path d={pathFor(data, "total")} fill="none" stroke={TOTAL_COLOR} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        <path d={pathFor(data, "additional")} fill="none" stroke={ADDITIONAL_COLOR} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />

        {showValueLabels &&
          data.map((d, i) => (
            <text
              key={`total-label-${d.date}`}
              x={xScale(i, data.length)}
              y={yScale(d.total) - 10}
              textAnchor="middle"
              fontSize="10"
              fontWeight={600}
              fill={TOTAL_COLOR}
            >
              {d.total}
            </text>
          ))}
        {showValueLabels &&
          data.map((d, i) => (
            <text
              key={`additional-label-${d.date}`}
              x={xScale(i, data.length)}
              y={yScale(d.additional) - 10}
              textAnchor="middle"
              fontSize="10"
              fontWeight={600}
              fill={ADDITIONAL_COLOR}
            >
              {d.additional}
            </text>
          ))}

        {data.map((d, i) => (
          <g key={`points-${d.date}`}>
            <circle
              cx={xScale(i, data.length)}
              cy={yScale(d.total)}
              r={hover === i ? 6 : 4}
              fill="#fff"
              stroke={TOTAL_COLOR}
              strokeWidth={2}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              style={{ cursor: "pointer", transition: "r 0.15s" }}
            >
              <title>{`${d.date} · Total Orders: ${d.total}`}</title>
            </circle>
            <circle
              cx={xScale(i, data.length)}
              cy={yScale(d.additional)}
              r={hover === i ? 6 : 4}
              fill="#fff"
              stroke={ADDITIONAL_COLOR}
              strokeWidth={2}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              style={{ cursor: "pointer", transition: "r 0.15s" }}
            >
              <title>{`${d.date} · Additional Orders: ${d.additional}`}</title>
            </circle>
            <rect
              x={xScale(i, data.length) - PLOT_W / data.length / 2}
              y={MARGIN.top}
              width={PLOT_W / data.length}
              height={PLOT_H}
              fill="transparent"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
