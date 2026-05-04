"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface HeatmapStripProps {
  values: { date: string; value: number }[];
  // value-to-color
  scale?: "recovery" | "strain" | "sleep";
  className?: string;
  cellSize?: number;
  gap?: number;
  showLabels?: boolean;
}

/**
 * Inline calendar heat-strip. Used for last-N-days at-a-glance views.
 * Recovery scale: 0=red, 50=amber, 100=phosphor.
 * Strain: 0=cool, 21=ember.
 */
export function HeatmapStrip({
  values,
  scale = "recovery",
  className,
  cellSize = 18,
  gap = 4,
  showLabels = true,
}: HeatmapStripProps) {
  const colorOf = (v: number) => {
    if (scale === "recovery") {
      if (v >= 67) return `oklch(0.82 0.22 145 / ${0.4 + (v - 67) / 100})`;
      if (v >= 34) return `oklch(0.85 0.18 90 / ${0.4 + (v - 34) / 80})`;
      return `oklch(0.65 0.22 22 / ${0.35 + (50 - v) / 100})`;
    }
    if (scale === "strain") {
      const t = Math.min(1, v / 21);
      return `oklch(${0.5 + t * 0.3} ${0.18 + t * 0.05} ${50 - t * 30} / ${0.35 + t * 0.55})`;
    }
    // sleep
    const t = Math.min(1, Math.max(0, (v - 60) / 40));
    return `oklch(${0.5 + t * 0.3} ${0.16} 220 / ${0.35 + t * 0.55})`;
  };

  return (
    <div
      className={cn("flex items-end gap-1", className)}
      style={{ gap }}
    >
      {values.map((v, i) => (
        <div key={i} className="flex flex-col items-center gap-1.5">
          <div
            className="rounded-[5px] border border-[var(--hairline-soft)] transition-transform hover:scale-110"
            style={{
              width: cellSize,
              height: cellSize,
              background: colorOf(v.value),
              boxShadow: v.value > 0 ? `inset 0 0 0 1px ${colorOf(v.value)}` : undefined,
            }}
            title={`${v.date}: ${v.value}`}
          />
          {showLabels && (
            <div className="text-[8px] uppercase tracking-wider text-[var(--fg-faint)] num">
              {new Date(v.date).toLocaleDateString(undefined, { weekday: "narrow" })}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
