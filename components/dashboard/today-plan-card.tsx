"use client";

import * as React from "react";
import Link from "next/link";
import {
  Bike,
  CalendarDays,
  Dumbbell,
  Footprints,
  type LucideIcon,
  MessageCircle,
  Waves,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { PlannedWorkout } from "@/lib/types";
import { formatDuration } from "@/lib/utils";

const KIND_ICON: Record<string, LucideIcon> = {
  ride: Bike,
  run: Footprints,
  swim: Waves,
  strength: Dumbbell,
};

interface Props {
  workouts: PlannedWorkout[];
}

export function TodayPlanCard({ workouts }: Props) {
  return (
    <div className="surface-card col-span-12 md:col-span-6 lg:col-span-7">
      <div className="px-5 pt-5 pb-3 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-1.5">
            <CalendarDays className="size-3 text-[var(--ember-bright)]" />
            <span className="text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
              today's plan
            </span>
          </div>
          <h3 className="text-[18px] font-semibold tracking-tight mt-1">
            Locked in for today
          </h3>
        </div>
        <Button asChild variant="ghost" size="sm" className="text-[11px]">
          <Link href="/plan">
            Full week
          </Link>
        </Button>
      </div>

      <div className="px-5 pb-3 space-y-2">
        {workouts.length === 0 && (
          <div className="rounded-[14px] border border-dashed border-[var(--hairline)] bg-[var(--bg-inset)] p-6 text-center">
            <div className="text-[13px] text-[var(--fg-secondary)]">
              Rest day. Recovery is the workout.
            </div>
            <div className="text-[11px] text-[var(--fg-muted)] mt-1">
              Walk, mobility, hydration. Skip the strain.
            </div>
          </div>
        )}
        {workouts.map((w) => {
          const Icon = KIND_ICON[w.sport_type] ?? Dumbbell;
          return (
            <div
              key={w.id}
              className="group rounded-[14px] border border-[var(--hairline-soft)] bg-[var(--bg-inset)] hover:border-[var(--hairline-glow)] transition-colors p-4 flex items-start gap-3"
            >
              <div className="grid place-items-center size-9 rounded-[8px] bg-[var(--bg-elevated)] border border-[var(--hairline)]">
                <Icon className="size-4 text-[var(--ember-bright)]" strokeWidth={2} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[13px] font-medium text-[var(--fg-primary)]">
                    {w.title}
                  </span>
                  <Badge tone="default">{formatDuration(w.target_duration_seconds)}</Badge>
                  {w.target_power_watts && (
                    <Badge tone="ember">{w.target_power_watts}W</Badge>
                  )}
                  {w.target_pace_seconds_per_km && (
                    <Badge tone="phosphor">
                      {Math.floor(w.target_pace_seconds_per_km / 60)}:
                      {String(w.target_pace_seconds_per_km % 60).padStart(2, "0")}/km
                    </Badge>
                  )}
                </div>
                <p className="text-[12px] text-[var(--fg-muted)] mt-1 leading-snug">
                  {w.description}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon-sm"
                className="opacity-0 group-hover:opacity-100 transition-opacity"
                title="Ask coach about this"
                asChild
              >
                <Link href="/coach">
                  <MessageCircle className="size-3.5" />
                </Link>
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
