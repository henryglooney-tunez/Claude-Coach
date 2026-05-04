"use client";

import * as React from "react";
import { AreaChart } from "@/components/viz/area-chart";
import { Badge } from "@/components/ui/badge";

interface Props {
  data: { date: string; ctl: number; atl: number; tsb: number }[];
}

/**
 * CTL/ATL/TSB visualization. The TSB band tells the story:
 *  - Negative TSB = "dug in" = high acute load.
 *  - Positive TSB = "fresh" = primed for performance.
 */
export function TrainingLoadCard({ data }: Props) {
  const last = data[data.length - 1];
  const ctlSeries = data.map((d) => d.ctl);
  const atlSeries = data.map((d) => d.atl);
  const labels = data.map((d) => {
    const day = new Date(d.date);
    return day.toLocaleDateString(undefined, { day: "numeric" });
  });

  const tsbState =
    last.tsb >= 5 ? "fresh" : last.tsb <= -15 ? "deep build" : last.tsb <= -5 ? "loaded" : "neutral";

  const tsbTone =
    tsbState === "fresh" ? "phosphor" : tsbState === "deep build" ? "crimson" : tsbState === "loaded" ? "ember" : "default";

  return (
    <div className="surface-card relative col-span-12 lg:col-span-5">
      <div className="px-5 pt-5 pb-2 flex items-start justify-between">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--fg-muted)]">
            Training load
          </div>
          <h3 className="text-[18px] font-semibold tracking-tight mt-1">
            Fitness · Fatigue · Form
          </h3>
        </div>
        <Badge tone={tsbTone as "phosphor" | "ember" | "crimson" | "default"}>
          {tsbState}
        </Badge>
      </div>

      <div className="px-5 pb-2">
        <AreaChart
          height={180}
          labels={labels}
          series={[
            { data: ctlSeries, tone: "phosphor", fill: false },
            { data: atlSeries, tone: "ember", fill: true },
          ]}
        />
      </div>

      <div className="grid grid-cols-3 border-t border-[var(--hairline-soft)] divide-x divide-[var(--hairline-soft)]">
        <Stat
          label="Fitness"
          value={last.ctl.toFixed(0)}
          tone="phosphor"
          caption="CTL · 42d EWMA"
        />
        <Stat
          label="Fatigue"
          value={last.atl.toFixed(0)}
          tone="ember"
          caption="ATL · 7d EWMA"
        />
        <Stat
          label="Form"
          value={(last.tsb >= 0 ? "+" : "") + last.tsb.toFixed(0)}
          tone={tsbTone === "default" ? "arc" : (tsbTone as "phosphor" | "ember" | "crimson")}
          caption="TSB · CTL − ATL"
        />
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  caption,
  tone,
}: {
  label: string;
  value: string | number;
  caption: string;
  tone: "phosphor" | "ember" | "arc" | "crimson";
}) {
  const colors = {
    phosphor: "var(--phosphor-bright)",
    ember: "var(--ember-bright)",
    arc: "var(--arc-bright)",
    crimson: "var(--crimson)",
  };
  return (
    <div className="px-4 py-3.5">
      <div className="flex items-center gap-1.5">
        <span
          className="size-1.5 rounded-full"
          style={{ background: colors[tone] }}
        />
        <span className="text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
          {label}
        </span>
      </div>
      <div className="num-display text-[24px] mt-1" style={{ color: colors[tone] }}>
        {value}
      </div>
      <div className="text-[10px] text-[var(--fg-faint)] mt-0.5">{caption}</div>
    </div>
  );
}
