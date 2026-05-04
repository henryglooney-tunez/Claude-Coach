"use client";

import * as React from "react";
import {
  Bike,
  Dumbbell,
  Flame,
  Footprints,
  type LucideIcon,
  MessageCircle,
  MountainSnow,
  Search,
  Waves,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ZoneBar } from "@/components/viz/zone-bar";
import type { Activity } from "@/lib/types";
import { formatDistance, formatDuration } from "@/lib/utils";
import Link from "next/link";

const SPORT_ICON: Record<string, LucideIcon> = {
  ride: Bike,
  virtual_ride: Bike,
  run: Footprints,
  trail_run: MountainSnow,
  swim: Waves,
  open_water_swim: Waves,
  brick: Flame,
  strength: Dumbbell,
};

const SOURCE_TONE: Record<string, "phosphor" | "ember" | "arc" | "default"> = {
  whoop: "phosphor",
  strava: "ember",
  garmin: "arc",
  manual: "default",
};

interface Props {
  activities: Activity[];
  units?: "metric" | "imperial";
}

export function ActivitiesTable({ activities, units = "imperial" }: Props) {
  const [query, setQuery] = React.useState("");
  const [sport, setSport] = React.useState<"all" | Activity["sport_type"]>("all");
  const [expanded, setExpanded] = React.useState<string | null>(null);

  const filtered = activities.filter((a) => {
    if (sport !== "all" && a.sport_type !== sport) return false;
    if (query && !a.title.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  const sportFilters = ["all", "ride", "run", "swim", "strength", "brick"] as const;

  return (
    <div className="surface-card overflow-hidden">
      <div className="px-5 pt-4 pb-3 flex items-center gap-3 border-b border-[var(--hairline-soft)]">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-[var(--fg-muted)]" />
          <Input
            placeholder="Search title, notes…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9 h-9"
          />
        </div>
        <div className="flex items-center gap-1 ml-auto flex-wrap">
          {sportFilters.map((s) => (
            <button
              key={s}
              onClick={() => setSport(s as typeof sport)}
              className={`text-[11px] px-2.5 py-1 rounded-full border transition-colors ${
                sport === s
                  ? "bg-[var(--bg-elevated)] border-[var(--hairline-glow)] text-[var(--fg-primary)]"
                  : "border-[var(--hairline-soft)] text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-[var(--hairline-soft)]">
        {filtered.length === 0 && (
          <div className="px-5 py-12 text-center">
            <div className="text-[13px] text-[var(--fg-secondary)]">No matches.</div>
            <div className="text-[11px] text-[var(--fg-muted)] mt-1">
              Try another sport or clear the search.
            </div>
          </div>
        )}
        {filtered.map((a) => {
          const Icon = SPORT_ICON[a.sport_type] ?? Flame;
          const isOpen = expanded === a.id;
          return (
            <div key={a.id} className="group">
              <button
                onClick={() => setExpanded(isOpen ? null : a.id)}
                className="w-full flex items-center gap-4 px-5 py-3.5 text-left hover:bg-[var(--bg-raised)] transition-colors"
              >
                <div className="grid place-items-center size-9 rounded-[8px] bg-[var(--bg-elevated)] border border-[var(--hairline)]">
                  <Icon className="size-4 text-[var(--ember-bright)]" strokeWidth={2} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[13px] font-medium text-[var(--fg-primary)] truncate">
                      {a.title}
                    </span>
                    <Badge tone={SOURCE_TONE[a.source]}>{a.source}</Badge>
                  </div>
                  <div className="text-[11px] text-[var(--fg-muted)] mt-0.5 num">
                    {new Date(a.start_time).toLocaleDateString(undefined, {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </div>
                </div>
                <div className="hidden md:flex items-center gap-5 num text-[12px] text-[var(--fg-secondary)]">
                  <Cell label="time" value={formatDuration(a.duration_seconds)} />
                  {a.distance_meters && (
                    <Cell
                      label="dist"
                      value={`${formatDistance(a.distance_meters, units)}${units === "imperial" ? "mi" : "km"}`}
                    />
                  )}
                  {a.avg_power && <Cell label="pwr" value={`${a.avg_power}W`} />}
                  {a.avg_hr && <Cell label="hr" value={`${a.avg_hr}`} />}
                  {a.training_load && <Cell label="load" value={`${a.training_load}`} />}
                </div>
              </button>

              {isOpen && (
                <div className="px-5 pb-5 grid grid-cols-1 lg:grid-cols-2 gap-4 bg-[var(--bg-inset)]">
                  <div className="space-y-3 pt-3">
                    {a.notes && (
                      <p className="text-[13px] text-[var(--fg-secondary)] leading-snug">
                        {a.notes}
                      </p>
                    )}
                    <div className="grid grid-cols-3 gap-2">
                      {a.normalized_power && <Detail label="NP" value={`${a.normalized_power}W`} />}
                      {a.max_power && <Detail label="Peak W" value={a.max_power} />}
                      {a.max_hr && <Detail label="Max HR" value={a.max_hr} />}
                      {a.avg_cadence && (
                        <Detail
                          label="Cadence"
                          value={a.avg_cadence}
                          unit={a.sport_type === "run" ? "spm" : "rpm"}
                        />
                      )}
                      {a.elevation_gain_meters !== undefined && (
                        <Detail
                          label="Elevation"
                          value={Math.round(
                            units === "imperial"
                              ? a.elevation_gain_meters * 3.281
                              : a.elevation_gain_meters
                          )}
                          unit={units === "imperial" ? "ft" : "m"}
                        />
                      )}
                      {a.calories && <Detail label="Calories" value={a.calories} />}
                    </div>
                    <Button
                      asChild
                      variant="secondary"
                      size="sm"
                      className="w-fit"
                    >
                      <Link href="/coach">
                        <MessageCircle className="size-3.5" />
                        Send to coach
                      </Link>
                    </Button>
                  </div>
                  {a.zone_distribution && (
                    <div className="pt-3">
                      <div className="text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)] mb-2">
                        HR zone distribution
                      </div>
                      <ZoneBar zones={a.zone_distribution} />
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Cell({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="hidden lg:flex flex-col items-end min-w-[60px]">
      <span className="text-[9px] uppercase tracking-wider text-[var(--fg-faint)]">
        {label}
      </span>
      <span className="num text-[13px] text-[var(--fg-primary)]">{value}</span>
    </div>
  );
}

function Detail({ label, value, unit }: { label: string; value: string | number; unit?: string }) {
  return (
    <div className="rounded-md border border-[var(--hairline-soft)] bg-[var(--bg-raised)] p-2">
      <div className="text-[9px] uppercase tracking-wider text-[var(--fg-muted)]">
        {label}
      </div>
      <div className="num text-[14px] text-[var(--fg-primary)] mt-0.5">
        {value}
        {unit && <span className="text-[10px] text-[var(--fg-faint)] ml-0.5">{unit}</span>}
      </div>
    </div>
  );
}
