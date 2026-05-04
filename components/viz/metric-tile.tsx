"use client";

import * as React from "react";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Sparkline } from "./sparkline";

interface MetricTileProps {
  label: string;
  value: string | number;
  unit?: string;
  delta?: number;
  deltaUnit?: string;
  deltaTone?: "auto-positive" | "auto-negative" | "neutral";
  series?: number[];
  tone?: "ember" | "phosphor" | "arc" | "plasma" | "solar" | "crimson";
  caption?: string;
  className?: string;
}

/**
 * Compact metric for KPI strips. Sparkline + delta + label.
 * deltaTone determines how a positive number is colored:
 *   auto-positive → up = good = phosphor (e.g. HRV)
 *   auto-negative → up = bad = crimson  (e.g. RHR)
 */
export function MetricTile({
  label,
  value,
  unit,
  delta,
  deltaUnit,
  deltaTone = "auto-positive",
  series,
  tone = "ember",
  caption,
  className,
}: MetricTileProps) {
  let deltaColor = "text-[var(--fg-muted)]";
  let DeltaIcon = Minus;

  if (delta !== undefined && delta !== 0 && deltaTone !== "neutral") {
    const isUp = delta > 0;
    DeltaIcon = isUp ? ArrowUpRight : ArrowDownRight;
    const isGood = (deltaTone === "auto-positive" && isUp) || (deltaTone === "auto-negative" && !isUp);
    deltaColor = isGood ? "text-[var(--phosphor-bright)]" : "text-[var(--crimson)]";
  }

  return (
    <div className={cn("surface-card p-4 flex flex-col gap-2.5", className)}>
      <div className="flex items-center justify-between">
        <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--fg-muted)]">
          {label}
        </div>
        {delta !== undefined && (
          <div className={cn("flex items-center gap-0.5 text-[11px] font-medium num", deltaColor)}>
            <DeltaIcon className="size-3" strokeWidth={2.5} />
            {Math.abs(delta).toFixed(delta % 1 === 0 ? 0 : 1)}
            {deltaUnit ?? ""}
          </div>
        )}
      </div>
      <div className="flex items-baseline gap-1.5">
        <span className="num-display text-[28px] leading-none text-[var(--fg-primary)]">
          {value}
        </span>
        {unit && <span className="text-xs text-[var(--fg-muted)] num">{unit}</span>}
      </div>
      {series && (
        <div className="-mx-1">
          <Sparkline data={series} width={220} height={36} tone={tone} showLast />
        </div>
      )}
      {caption && (
        <div className="text-[11px] text-[var(--fg-faint)]">{caption}</div>
      )}
    </div>
  );
}
