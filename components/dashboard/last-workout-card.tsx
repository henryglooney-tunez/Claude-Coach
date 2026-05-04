"use client";

import * as React from "react";
import Link from "next/link";
import { Bike, ChevronRight, Flame, Footprints, type LucideIcon, Waves } from "lucide-react";
import { ZoneBar } from "@/components/viz/zone-bar";
import { Sparkline } from "@/components/viz/sparkline";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Activity } from "@/lib/types";
import { formatDistance, formatDuration } from "@/lib/utils";

interface Props {
  activity: Activity;
  units?: "metric" | "imperial";
}

const SPORT_ICON: Record<string, LucideIcon> = {
  ride: Bike,
  virtual_ride: Bike,
  run: Footprints,
  trail_run: Footprints,
  swim: Waves,
  open_water_swim: Waves,
  brick: Flame,
  strength: Flame,
};

export function LastWorkoutCard({ activity, units = "imperial" }: Props) {
  const Icon = SPORT_ICON[activity.sport_type] ?? Flame;
  const distance = activity.distance_meters
    ? `${formatDistance(activity.distance_meters, units)}${units === "imperial" ? "mi" : "km"}`
    : null;

  // Simulated HR curve from zone distribution for the visual
  const hrSeries = simulateCurve(activity.zone_distribution, activity.avg_hr ?? 140, activity.max_hr ?? 170);

  return (
    <div className="surface-card col-span-12 lg:col-span-7">
      <div className="px-5 pt-5 pb-3 flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div className="grid place-items-center size-10 rounded-[10px] bg-[var(--bg-elevated)] border border-[var(--hairline-glow)]">
            <Icon className="size-5 text-[var(--ember-bright)]" strokeWidth={2} />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--fg-muted)]">
              Last workout · {new Date(activity.start_time).toLocaleDateString(undefined, { weekday: "short" })}{" "}
              {new Date(activity.start_time).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}
            </div>
            <h3 className="text-[18px] font-semibold tracking-tight mt-0.5 truncate">
              {activity.title}
            </h3>
            {activity.notes && (
              <p className="text-[12px] text-[var(--fg-secondary)] mt-1 line-clamp-2">
                {activity.notes}
              </p>
            )}
          </div>
        </div>
        <Button asChild variant="ghost" size="sm" className="text-[11px]">
          <Link href={`/activities/${activity.id}`}>
            Detail <ChevronRight className="size-3" />
          </Link>
        </Button>
      </div>

      {/* HR shape visualization */}
      <div className="px-5">
        <Sparkline data={hrSeries} width={720} height={64} tone="ember" fill />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[var(--hairline-soft)] mt-2 border-t border-[var(--hairline-soft)]">
        <Metric label="Duration" value={formatDuration(activity.duration_seconds)} />
        {distance && <Metric label="Distance" value={distance} unit={units === "imperial" ? "mi" : "km"} />}
        {activity.avg_power && (
          <Metric label="Avg Power" value={activity.avg_power} unit="W" />
        )}
        {activity.normalized_power && (
          <Metric label="NP" value={activity.normalized_power} unit="W" />
        )}
        {activity.avg_hr && (
          <Metric label="Avg HR" value={activity.avg_hr} unit="bpm" />
        )}
        {activity.avg_cadence && (
          <Metric label="Cadence" value={activity.avg_cadence} unit={activity.sport_type === "run" || activity.sport_type === "trail_run" ? "spm" : "rpm"} />
        )}
        {activity.training_load && (
          <Metric label="Load" value={activity.training_load} unit="TSS" />
        )}
        {activity.elevation_gain_meters && (
          <Metric
            label="Elevation"
            value={Math.round(units === "imperial" ? activity.elevation_gain_meters * 3.281 : activity.elevation_gain_meters)}
            unit={units === "imperial" ? "ft" : "m"}
          />
        )}
      </div>

      {activity.zone_distribution && (
        <div className="px-5 py-4">
          <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--fg-muted)] mb-2">
            HR zone distribution
          </div>
          <ZoneBar zones={activity.zone_distribution} />
        </div>
      )}

      <div className="px-5 pb-5 flex items-center gap-2 flex-wrap">
        <Badge tone={activity.source === "strava" ? "ember" : activity.source === "whoop" ? "phosphor" : "arc"}>
          {activity.source}
        </Badge>
        {activity.perceived_effort && (
          <Badge tone="default">RPE {activity.perceived_effort}/10</Badge>
        )}
        <Badge tone="outline">vs plan: on target</Badge>
      </div>
    </div>
  );
}

function Metric({ label, value, unit }: { label: string; value: string | number; unit?: string }) {
  return (
    <div className="bg-[var(--bg-raised)] px-4 py-3">
      <div className="text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">{label}</div>
      <div className="flex items-baseline gap-1 mt-0.5">
        <span className="num-display text-[19px] text-[var(--fg-primary)]">{value}</span>
        {unit && <span className="text-[10px] text-[var(--fg-muted)]">{unit}</span>}
      </div>
    </div>
  );
}

function simulateCurve(
  zones: Activity["zone_distribution"],
  avg: number,
  max: number,
): number[] {
  const out: number[] = [];
  const z1 = (zones?.z1 ?? 0) / 60;
  const z2 = (zones?.z2 ?? 0) / 60;
  const z3 = (zones?.z3 ?? 0) / 60;
  const z4 = (zones?.z4 ?? 0) / 60;
  const z5 = (zones?.z5 ?? 0) / 60;
  const segments: { mins: number; v: number }[] = [
    { mins: z1, v: avg - 30 },
    { mins: z2, v: avg - 12 },
    { mins: z3, v: avg + 4 },
    { mins: z4, v: avg + 18 },
    { mins: z5, v: max },
    { mins: z2 / 2, v: avg - 8 },
  ];
  segments.forEach((s) => {
    const steps = Math.max(2, Math.round(s.mins / 2));
    for (let i = 0; i < steps; i++) {
      const noise = ((i * 17) % 7) - 3;
      out.push(Math.max(80, s.v + noise));
    }
  });
  if (out.length === 0) {
    for (let i = 0; i < 30; i++) {
      out.push(avg + Math.sin(i / 4) * 8 + ((i * 7) % 5) - 2);
    }
  }
  return out;
}
