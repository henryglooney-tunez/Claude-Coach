"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface Series {
  data: number[];
  tone: "ember" | "phosphor" | "arc" | "plasma" | "solar";
  label?: string;
  fill?: boolean;
  dashed?: boolean;
}

interface AreaChartProps {
  series: Series[];
  height?: number;
  labels?: string[];
  yTicks?: number;
  className?: string;
  yMin?: number;
  yMax?: number;
}

const COLORS: Record<Series["tone"], string> = {
  ember: "var(--ember-bright)",
  phosphor: "var(--phosphor-bright)",
  arc: "var(--arc-bright)",
  plasma: "var(--plasma-bright)",
  solar: "var(--solar)",
};

/**
 * Custom SVG area chart. No recharts on hot pages — keeps the visual language tight.
 * Supports overlapping series for things like CTL/ATL or planned vs actual.
 */
export function AreaChart({
  series,
  height = 220,
  labels,
  yTicks = 4,
  className,
  yMin,
  yMax,
}: AreaChartProps) {
  const allValues = series.flatMap((s) => s.data);
  const _min = yMin ?? Math.min(...allValues);
  const _max = yMax ?? Math.max(...allValues);
  const min = _min - (_max - _min) * 0.06;
  const max = _max + (_max - _min) * 0.06;
  const range = max - min || 1;

  const padX = 36;
  const padTop = 12;
  const padBottom = labels ? 22 : 8;
  const [w, setW] = React.useState(720);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  const innerW = w - padX - 8;
  const innerH = height - padTop - padBottom;

  const xAt = (i: number, n: number) => padX + (i / (n - 1)) * innerW;
  const yAt = (v: number) => padTop + innerH - ((v - min) / range) * innerH;

  const yTickValues = Array.from({ length: yTicks + 1 }, (_, i) =>
    min + (range / yTicks) * i
  );

  return (
    <div ref={ref} className={cn("w-full", className)}>
      <svg width={w} height={height} className="overflow-visible">
        <defs>
          {series.map((s, i) => (
            <linearGradient key={i} id={`area-${i}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={COLORS[s.tone]} stopOpacity="0.32" />
              <stop offset="100%" stopColor={COLORS[s.tone]} stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>

        {/* Y grid + labels */}
        {yTickValues.map((v, i) => (
          <g key={i}>
            <line
              x1={padX}
              x2={w - 8}
              y1={yAt(v)}
              y2={yAt(v)}
              stroke="var(--hairline-soft)"
              strokeDasharray={i === 0 || i === yTicks ? "0" : "2 4"}
              strokeWidth={1}
            />
            <text
              x={padX - 8}
              y={yAt(v)}
              dy="0.32em"
              textAnchor="end"
              className="num"
              fontSize="10"
              fill="var(--fg-faint)"
            >
              {Math.round(v)}
            </text>
          </g>
        ))}

        {/* Series */}
        {series.map((s, i) => {
          const points = s.data.map((v, j) => [xAt(j, s.data.length), yAt(v)] as [number, number]);
          const path = points
            .map(([x, y], j) => `${j === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`)
            .join(" ");
          const area =
            `${path} L${points[points.length - 1][0]},${padTop + innerH} L${points[0][0]},${padTop + innerH} Z`;
          return (
            <g key={i}>
              {(s.fill ?? true) && <path d={area} fill={`url(#area-${i})`} />}
              <path
                d={path}
                fill="none"
                stroke={COLORS[s.tone]}
                strokeWidth={1.8}
                strokeDasharray={s.dashed ? "5 4" : "0"}
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </g>
          );
        })}

        {/* X labels */}
        {labels && (
          <g>
            {labels.map((l, i) => {
              if (labels.length > 14 && i % Math.ceil(labels.length / 7) !== 0) return null;
              return (
                <text
                  key={i}
                  x={xAt(i, labels.length)}
                  y={height - 4}
                  textAnchor="middle"
                  fontSize="10"
                  className="num"
                  fill="var(--fg-faint)"
                >
                  {l}
                </text>
              );
            })}
          </g>
        )}
      </svg>
    </div>
  );
}
