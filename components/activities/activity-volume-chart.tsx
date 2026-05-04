"use client";

import * as React from "react";
import type { Activity } from "@/lib/types";

interface Props {
  activities: Activity[];
}

const SPORT_COLORS: Record<string, string> = {
  ride: "var(--ember)",
  virtual_ride: "var(--ember-bright)",
  run: "var(--phosphor)",
  trail_run: "var(--phosphor-bright)",
  swim: "var(--arc-bright)",
  open_water_swim: "var(--arc)",
  brick: "var(--solar)",
  strength: "var(--plasma)",
  other: "var(--fg-muted)",
};

/**
 * Stacked-by-sport bar chart of training time per day for the last 30 days.
 * Each visible day = one column. Sports stack from bottom up.
 */
export function ActivityVolumeChart({ activities }: Props) {
  const [w, setW] = React.useState(720);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  // Build last-30 day matrix.
  const days: Record<string, Record<string, number>> = {};
  const today = new Date();
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    days[d.toISOString().slice(0, 10)] = {};
  }
  activities.forEach((a) => {
    const k = a.start_time.slice(0, 10);
    if (k in days) {
      const minutes = a.duration_seconds / 60;
      days[k][a.sport_type] = (days[k][a.sport_type] ?? 0) + minutes;
    }
  });

  const dayKeys = Object.keys(days);
  const totals = dayKeys.map((k) =>
    Object.values(days[k]).reduce((s, v) => s + v, 0)
  );
  const max = Math.max(60, ...totals);

  const height = 200;
  const padBottom = 22;
  const padTop = 8;
  const innerH = height - padBottom - padTop;
  const cellW = (w - 24) / dayKeys.length;
  const barW = Math.max(4, cellW * 0.62);

  const sportSet = Array.from(
    new Set(activities.map((a) => a.sport_type))
  );

  return (
    <div ref={ref} className="w-full">
      <svg width={w} height={height}>
        {/* Y grid */}
        {[0.25, 0.5, 0.75, 1].map((p, i) => (
          <line
            key={i}
            x1={12}
            x2={w - 12}
            y1={padTop + innerH * (1 - p)}
            y2={padTop + innerH * (1 - p)}
            stroke="var(--hairline-soft)"
            strokeWidth={1}
            strokeDasharray="2 4"
          />
        ))}
        {[0.25, 0.5, 0.75, 1].map((p, i) => (
          <text
            key={`l-${i}`}
            x={w - 4}
            y={padTop + innerH * (1 - p)}
            textAnchor="end"
            dy="-2"
            fontSize="9"
            className="num"
            fill="var(--fg-faint)"
          >
            {Math.round(max * p)}m
          </text>
        ))}

        {dayKeys.map((k, i) => {
          const dayTotals = days[k];
          let yCursor = padTop + innerH;
          const cx = 12 + cellW * i + (cellW - barW) / 2;
          return (
            <g key={k}>
              {sportSet.map((sport) => {
                const m = dayTotals[sport] ?? 0;
                if (m === 0) return null;
                const h = (m / max) * innerH;
                yCursor -= h;
                return (
                  <rect
                    key={sport}
                    x={cx}
                    y={yCursor}
                    width={barW}
                    height={Math.max(1, h)}
                    fill={SPORT_COLORS[sport] ?? "var(--fg-muted)"}
                    rx={1.5}
                  >
                    <title>{`${k} · ${sport}: ${Math.round(m)}m`}</title>
                  </rect>
                );
              })}
              {(i === 0 || i === dayKeys.length - 1 || i % 5 === 0) && (
                <text
                  x={cx + barW / 2}
                  y={height - 6}
                  textAnchor="middle"
                  fontSize="9"
                  className="num"
                  fill="var(--fg-faint)"
                >
                  {new Date(k).getDate()}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      <div className="flex flex-wrap gap-3 mt-2 text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
        {sportSet.map((s) => (
          <span key={s} className="inline-flex items-center gap-1.5">
            <span
              className="size-2 rounded-sm"
              style={{ background: SPORT_COLORS[s] }}
            />
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
