"use client";

import * as React from "react";

const WEEKS = [
  { label: "W-3", planned: 11.4, actual: 11.0 },
  { label: "W-2", planned: 12.6, actual: 12.8 },
  { label: "W-1", planned: 13.5, actual: 13.1 },
  { label: "This", planned: 13.5, actual: 6.4 }, // partial
];

export function PlanVsActualChart() {
  const max = Math.max(...WEEKS.flatMap((w) => [w.planned, w.actual])) * 1.15;
  return (
    <div className="space-y-2.5">
      {WEEKS.map((w, i) => {
        const isThis = i === WEEKS.length - 1;
        return (
          <div key={w.label}>
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)] mb-1">
              <span>{w.label}</span>
              <span className="num">
                {w.actual.toFixed(1)} / {w.planned.toFixed(1)}h
              </span>
            </div>
            <div className="relative h-3 rounded-full bg-[var(--bg-inset)] overflow-hidden border border-[var(--hairline-soft)]">
              <div
                className="absolute inset-y-0 left-0 bg-[oklch(0.72_0.20_38_/_0.18)] border-r border-[var(--ember)]"
                style={{ width: `${(w.planned / max) * 100}%` }}
                title="Planned"
              />
              <div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{
                  width: `${(w.actual / max) * 100}%`,
                  background: isThis
                    ? "linear-gradient(90deg, var(--ember-bright), var(--ember))"
                    : "linear-gradient(90deg, var(--phosphor-bright), var(--phosphor))",
                  boxShadow: isThis
                    ? "0 0 12px oklch(0.72 0.20 38 / 0.5)"
                    : "0 0 12px oklch(0.82 0.22 145 / 0.4)",
                }}
                title="Actual"
              />
            </div>
          </div>
        );
      })}
      <div className="flex items-center gap-3 text-[10px] uppercase tracking-wider text-[var(--fg-muted)] mt-2">
        <span className="inline-flex items-center gap-1">
          <span className="size-2 rounded-sm bg-[var(--phosphor)]" /> on plan
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="size-2 rounded-sm bg-[var(--ember)]" /> in progress
        </span>
        <span className="inline-flex items-center gap-1 ml-auto">
          <span className="h-2 w-3 border-r-2 border-[var(--ember)] bg-[oklch(0.72_0.20_38_/_0.2)]" /> planned target
        </span>
      </div>
    </div>
  );
}
