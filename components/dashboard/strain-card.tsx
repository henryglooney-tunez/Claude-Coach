"use client";

import * as React from "react";
import { HeatmapStrip } from "@/components/viz/heatmap-strip";
import { Sparkline } from "@/components/viz/sparkline";

interface Props {
  recoveryHistory: { date: string; recovery_score: number }[];
  strainHistory: { date: string; strain: number }[];
}

export function StrainCard({ recoveryHistory, strainHistory }: Props) {
  const last7 = strainHistory.slice(-7);
  const totalStrain = last7.reduce((s, d) => s + d.strain, 0);
  const avg = totalStrain / last7.length;

  return (
    <div className="surface-card col-span-12 lg:col-span-5">
      <div className="px-5 pt-5 pb-3 flex items-start justify-between">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--fg-muted)]">
            7-day strain
          </div>
          <h3 className="text-[18px] font-semibold tracking-tight mt-1">
            How hard you've trained
          </h3>
        </div>
        <div className="text-right">
          <div className="num-display text-[24px] text-[var(--ember-bright)]">
            {avg.toFixed(1)}
          </div>
          <div className="text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
            avg
          </div>
        </div>
      </div>

      <div className="px-5 pb-3">
        <Sparkline
          data={strainHistory.slice(-14).map((s) => s.strain)}
          width={420}
          height={56}
          tone="ember"
        />
      </div>

      <div className="px-5 pb-5">
        <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--fg-muted)] mb-2">
          14-day recovery
        </div>
        <HeatmapStrip
          values={recoveryHistory.slice(-14).map((d) => ({
            date: d.date,
            value: d.recovery_score,
          }))}
          scale="recovery"
          cellSize={20}
          gap={5}
        />
      </div>
    </div>
  );
}
