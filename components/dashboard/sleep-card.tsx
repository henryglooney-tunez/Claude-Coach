"use client";

import * as React from "react";
import { Moon, Bed } from "lucide-react";
import { Sparkline } from "@/components/viz/sparkline";
import type { SleepSession } from "@/lib/types";
import { formatDuration } from "@/lib/utils";

interface Props {
  sleep: SleepSession;
  performanceSeries: number[];
}

export function SleepCard({ sleep, performanceSeries }: Props) {
  const total = sleep.total_asleep_seconds;
  const segments = [
    { label: "REM", seconds: sleep.rem_seconds, color: "var(--plasma)" },
    { label: "Deep", seconds: sleep.deep_seconds, color: "var(--arc)" },
    { label: "Light", seconds: sleep.light_seconds, color: "var(--arc-bright)" },
    { label: "Awake", seconds: sleep.awake_seconds, color: "var(--ember-bright)" },
  ];
  const totalAll = segments.reduce((s, p) => s + p.seconds, 0);

  return (
    <div className="surface-card col-span-12 md:col-span-6 lg:col-span-5">
      <div className="px-5 pt-5 pb-3 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-1.5">
            <Moon className="size-3 text-[var(--arc-bright)]" />
            <span className="text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
              last night
            </span>
          </div>
          <h3 className="text-[18px] font-semibold tracking-tight mt-1">Sleep</h3>
        </div>
        <div className="text-right">
          <div className="text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
            Performance
          </div>
          <div className="num-display text-[24px] mt-0.5 text-[var(--arc-bright)]">
            {sleep.performance_pct}<span className="text-sm text-[var(--fg-muted)]">%</span>
          </div>
        </div>
      </div>

      <div className="px-5 pb-2">
        <div className="flex items-baseline gap-2 mb-3">
          <Bed className="size-4 text-[var(--fg-muted)]" />
          <span className="num-display text-[26px] text-[var(--fg-primary)]">
            {formatDuration(sleep.total_asleep_seconds)}
          </span>
          <span className="text-[12px] text-[var(--fg-muted)]">asleep</span>
          <span className="text-[11px] text-[var(--fg-faint)] ml-auto">
            {Math.round(sleep.efficiency_pct)}% efficient
          </span>
        </div>

        {/* Stage strip */}
        <div className="flex h-3 w-full overflow-hidden rounded-full border border-[var(--hairline-soft)]">
          {segments.map((s) => (
            <div
              key={s.label}
              style={{ width: `${(s.seconds / totalAll) * 100}%`, background: s.color }}
              title={`${s.label}: ${formatDuration(s.seconds)}`}
            />
          ))}
        </div>

        <div className="grid grid-cols-4 gap-2 mt-3">
          {segments.map((s) => (
            <div key={s.label} className="rounded-md bg-[var(--bg-inset)] px-2 py-1.5 border border-[var(--hairline-soft)]">
              <div className="flex items-center gap-1 text-[9px] uppercase tracking-wider text-[var(--fg-muted)]">
                <span className="size-1 rounded-full" style={{ background: s.color }} />
                {s.label}
              </div>
              <div className="num text-[12px] text-[var(--fg-primary)] mt-0.5">
                {formatDuration(s.seconds)}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="px-5 pb-5 mt-2">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
            14-day performance
          </span>
          <span className="text-[10px] text-[var(--fg-faint)] num">
            avg{" "}
            {Math.round(
              performanceSeries.reduce((a, b) => a + b, 0) / performanceSeries.length
            )}
            %
          </span>
        </div>
        <Sparkline data={performanceSeries} width={420} height={42} tone="arc" />
      </div>
    </div>
  );
}
