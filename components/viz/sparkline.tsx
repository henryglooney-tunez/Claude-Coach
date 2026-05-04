"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  tone?: "ember" | "phosphor" | "arc" | "plasma" | "solar" | "crimson";
  fill?: boolean;
  showLast?: boolean;
  showRange?: boolean;
  className?: string;
}

const COLORS: Record<NonNullable<SparklineProps["tone"]>, string> = {
  ember: "var(--ember-bright)",
  phosphor: "var(--phosphor-bright)",
  arc: "var(--arc-bright)",
  plasma: "var(--plasma-bright)",
  solar: "var(--solar)",
  crimson: "var(--crimson)",
};

export function Sparkline({
  data,
  width = 240,
  height = 56,
  tone = "ember",
  fill = true,
  showLast = false,
  showRange = false,
  className,
}: SparklineProps) {
  if (data.length < 2) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const padX = 2;
  const padY = 4;
  const w = width - padX * 2;
  const h = height - padY * 2;

  const points = data.map((v, i) => {
    const x = padX + (i / (data.length - 1)) * w;
    const y = padY + h - ((v - min) / range) * h;
    return [x, y] as [number, number];
  });

  const path = points
    .map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`)
    .join(" ");

  const areaPath = `${path} L${points[points.length - 1][0]},${height - padY} L${points[0][0]},${height - padY} Z`;
  const color = COLORS[tone];

  const id = React.useId().replace(/:/g, "");

  return (
    <div className={cn("relative", className)}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <defs>
          <linearGradient id={`sl-${id}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.35" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {fill && <path d={areaPath} fill={`url(#sl-${id})`} />}
        <path
          d={path}
          fill="none"
          stroke={color}
          strokeWidth={1.6}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {showLast && (
          <g>
            <circle
              cx={points[points.length - 1][0]}
              cy={points[points.length - 1][1]}
              r={6}
              fill={color}
              opacity={0.18}
            />
            <circle
              cx={points[points.length - 1][0]}
              cy={points[points.length - 1][1]}
              r={2.6}
              fill={color}
            />
          </g>
        )}
      </svg>
      {showRange && (
        <div className="absolute inset-x-0 -top-3 flex justify-between text-[9px] font-semibold uppercase tracking-wider text-[var(--fg-faint)]">
          <span className="num">{min.toFixed(0)}</span>
          <span className="num">{max.toFixed(0)}</span>
        </div>
      )}
    </div>
  );
}
