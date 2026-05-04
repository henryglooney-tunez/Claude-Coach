"use client";

import * as React from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { GaugeRing } from "@/components/viz/gauge-ring";
import { Sparkline } from "@/components/viz/sparkline";
import { Button } from "@/components/ui/button";
import { recoveryColor } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface RecoveryCardProps {
  score: number;
  hrv: number;
  hrvSeries: number[];
  rhr: number;
  rhrSeries: number[];
  recoveryHistory: number[];
}

export function RecoveryCard({
  score,
  hrv,
  hrvSeries,
  rhr,
  rhrSeries,
  recoveryHistory,
}: RecoveryCardProps) {
  const tone =
    score >= 67 ? "phosphor" : score >= 34 ? "solar" : "crimson";

  return (
    <div className="surface-card relative overflow-hidden col-span-12 lg:col-span-7">
      {/* Ambient wash */}
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          background: `radial-gradient(60% 70% at 30% 0%, ${recoveryColor(score)} 0%, transparent 55%)`,
          mixBlendMode: "overlay",
        }}
      />
      <div className="relative p-6 flex flex-col gap-6 h-full">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-[var(--phosphor)] live-dot" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)]">
                today · whoop
              </span>
            </div>
            <h2 className="mt-2 text-[22px] font-semibold tracking-tight">
              Recovery
            </h2>
            <p className="text-[13px] text-[var(--fg-secondary)] mt-1 max-w-md">
              Body's ready for {score >= 67 ? "high quality" : score >= 34 ? "moderate" : "easy aerobic"} work.
              {" "}
              {score >= 67
                ? "Push the planned tempo block."
                : score >= 34
                ? "Hold target intensity but cap the duration."
                : "Drop intensity. Z2 only — protect the next 24h."}
            </p>
          </div>
          <Button asChild variant="ghost" size="sm" className="text-[11px]">
            <Link href="/coach">
              Ask coach <MessageCircle className="size-3" />
            </Link>
          </Button>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-6 lg:gap-10">
          <GaugeRing value={score} tone={tone} label="Recovery" sublabel="vs 14d baseline" size={196} />

          <div className="flex-1 grid grid-cols-2 gap-3 w-full">
            <MiniStat
              label="HRV"
              value={hrv}
              unit="ms"
              series={hrvSeries}
              tone="phosphor"
              delta={hrvSeries[hrvSeries.length - 1] - hrvSeries[0]}
              deltaUnit="ms"
              hint="Vagal tone trending up — autonomic load is recovering."
            />
            <MiniStat
              label="Resting HR"
              value={rhr}
              unit="bpm"
              series={rhrSeries}
              tone="arc"
              delta={rhrSeries[rhrSeries.length - 1] - rhrSeries[0]}
              deltaUnit="bpm"
              invert
              hint="RHR returned to your 49 baseline."
            />
            <MiniStat
              label="Recovery, 28d"
              value={Math.round(recoveryHistory.slice(-7).reduce((a, b) => a + b, 0) / 7)}
              unit="avg"
              series={recoveryHistory}
              tone="phosphor"
              delta={
                recoveryHistory[recoveryHistory.length - 1] -
                recoveryHistory[recoveryHistory.length - 7]
              }
              deltaUnit="pt"
              hint="7-day rebound after the build push."
            />
            <MiniStat
              label="Sleep debt"
              value="-1h 14m"
              unit="3d"
              tone="plasma"
              hint="Catchable in one solid 8h night."
            />
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Badge tone="phosphor">Green light · quality day</Badge>
          <Badge tone="default">HRV +12ms</Badge>
          <Badge tone="default">RHR -4bpm vs 7d</Badge>
        </div>
      </div>
    </div>
  );
}

function MiniStat({
  label,
  value,
  unit,
  series,
  tone,
  delta,
  deltaUnit,
  hint,
  invert,
}: {
  label: string;
  value: string | number;
  unit?: string;
  series?: number[];
  tone: "ember" | "phosphor" | "arc" | "plasma" | "solar";
  delta?: number;
  deltaUnit?: string;
  hint?: string;
  invert?: boolean;
}) {
  const goodWhenUp = !invert;
  const isPositive = delta !== undefined && delta > 0;
  const isGood =
    delta === undefined || delta === 0 ? null : (goodWhenUp ? isPositive : !isPositive);

  return (
    <div className="rounded-[14px] border border-[var(--hairline-soft)] bg-[var(--bg-inset)] p-3">
      <div className="flex items-center justify-between">
        <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--fg-muted)]">
          {label}
        </div>
        {delta !== undefined && delta !== 0 && (
          <div
            className={
              "text-[10px] num font-medium " +
              (isGood
                ? "text-[var(--phosphor-bright)]"
                : "text-[var(--crimson)]")
            }
          >
            {delta > 0 ? "+" : ""}
            {delta.toFixed(0)}
            {deltaUnit}
          </div>
        )}
      </div>
      <div className="flex items-baseline gap-1 mt-1">
        <span className="num-display text-[24px] text-[var(--fg-primary)]">{value}</span>
        {unit && <span className="text-[11px] text-[var(--fg-muted)]">{unit}</span>}
      </div>
      {series && (
        <div className="mt-1 -mx-1">
          <Sparkline data={series} width={180} height={28} tone={tone} />
        </div>
      )}
      {hint && (
        <div className="mt-2 text-[11px] text-[var(--fg-faint)] leading-snug">{hint}</div>
      )}
    </div>
  );
}
