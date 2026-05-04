"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GaugeRingProps {
  value: number; // 0-100
  size?: number;
  strokeWidth?: number;
  tone?: "ember" | "phosphor" | "arc" | "plasma" | "solar" | "crimson" | "auto";
  label?: string;
  unit?: string;
  sublabel?: string;
  className?: string;
}

/**
 * Premium telemetry ring. Used for Recovery, Sleep performance, etc.
 * Animated draw on mount. Subtle glow filter.
 * Auto-tone is recovery-style: <34 crimson, <67 solar, ≥67 phosphor.
 */
export function GaugeRing({
  value,
  size = 168,
  strokeWidth = 10,
  tone = "auto",
  label,
  unit = "%",
  sublabel,
  className,
}: GaugeRingProps) {
  const clamped = Math.max(0, Math.min(100, value));
  const r = (size - strokeWidth) / 2;
  const c = 2 * Math.PI * r;
  const dashOffset = c - (clamped / 100) * c;

  const resolvedTone =
    tone === "auto"
      ? clamped >= 67
        ? "phosphor"
        : clamped >= 34
        ? "solar"
        : "crimson"
      : tone;

  const colorMap: Record<string, { stroke: string; glow: string; track: string }> = {
    ember:    { stroke: "var(--ember)",    glow: "oklch(0.72 0.20 38 / 0.5)",  track: "oklch(0.72 0.20 38 / 0.10)" },
    phosphor: { stroke: "var(--phosphor)", glow: "oklch(0.82 0.22 145 / 0.5)", track: "oklch(0.82 0.22 145 / 0.10)" },
    arc:      { stroke: "var(--arc)",      glow: "oklch(0.78 0.15 220 / 0.5)", track: "oklch(0.78 0.15 220 / 0.10)" },
    plasma:   { stroke: "var(--plasma)",   glow: "oklch(0.70 0.22 305 / 0.5)", track: "oklch(0.70 0.22 305 / 0.10)" },
    solar:    { stroke: "var(--solar)",    glow: "oklch(0.85 0.18 90 / 0.5)",  track: "oklch(0.85 0.18 90 / 0.10)" },
    crimson:  { stroke: "var(--crimson)",  glow: "oklch(0.65 0.22 22 / 0.5)",  track: "oklch(0.65 0.22 22 / 0.10)" },
  };
  const c0 = colorMap[resolvedTone] ?? colorMap.phosphor;

  return (
    <div
      className={cn("relative inline-flex items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="gauge-ring">
        <defs>
          <linearGradient id={`grad-${resolvedTone}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={c0.stroke} stopOpacity="1" />
            <stop offset="100%" stopColor={c0.stroke} stopOpacity="0.6" />
          </linearGradient>
          <filter id={`glow-${resolvedTone}`}>
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Tick marks for telemetry feel */}
        <g opacity="0.18">
          {Array.from({ length: 60 }).map((_, i) => {
            const angle = (i / 60) * 2 * Math.PI - Math.PI / 2;
            const inner = r - strokeWidth / 2 - 6;
            const outer = r - strokeWidth / 2 - 2;
            const x1 = size / 2 + Math.cos(angle) * inner;
            const y1 = size / 2 + Math.sin(angle) * inner;
            const x2 = size / 2 + Math.cos(angle) * outer;
            const y2 = size / 2 + Math.sin(angle) * outer;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="var(--fg-faint)"
                strokeWidth={i % 5 === 0 ? 1.2 : 0.6}
              />
            );
          })}
        </g>

        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={c0.track}
          strokeWidth={strokeWidth}
        />

        {/* Value */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`url(#grad-${resolvedTone})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={c}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: dashOffset }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          filter={`url(#glow-${resolvedTone})`}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {label && (
          <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--fg-muted)]">
            {label}
          </div>
        )}
        <div className="flex items-baseline gap-1 mt-1">
          <AnimatedNumber
            value={clamped}
            className="num-display text-[44px] leading-none text-[var(--fg-primary)]"
          />
          <span className="text-sm text-[var(--fg-muted)] num">{unit}</span>
        </div>
        {sublabel && (
          <div className="text-[11px] text-[var(--fg-muted)] mt-1.5">{sublabel}</div>
        )}
      </div>
    </div>
  );
}

function AnimatedNumber({ value, className }: { value: number; className?: string }) {
  const [display, setDisplay] = React.useState(0);
  React.useEffect(() => {
    let raf: number;
    const start = performance.now();
    const duration = 1200;
    const from = display;
    const to = value;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(from + (to - from) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return <span className={className}>{display}</span>;
}
