"use client";

import * as React from "react";
import {
  Bike,
  CheckCircle2,
  Circle,
  Dumbbell,
  Footprints,
  type LucideIcon,
  MessageCircle,
  Waves,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Activity, PlannedWorkout } from "@/lib/types";
import { cn, formatDuration } from "@/lib/utils";
import { todayKey } from "@/lib/mock-data";

const SPORT_ICON: Record<string, LucideIcon> = {
  ride: Bike,
  run: Footprints,
  swim: Waves,
  strength: Dumbbell,
};

interface Props {
  days: string[];
  planned: PlannedWorkout[];
  activities: Activity[];
  preview?: boolean;
}

export function WeekGrid({ days, planned, activities, preview }: Props) {
  const today = todayKey();
  return (
    <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
      {days.map((d) => {
        const dayPlanned = planned.filter((w) => w.date === d);
        const isToday = d === today;
        const date = new Date(d);
        return (
          <div
            key={d}
            className={cn(
              "rounded-[14px] border p-3 min-h-[260px] flex flex-col gap-2 transition-colors",
              "bg-[var(--bg-inset)]",
              isToday
                ? "border-[var(--ember)] shadow-[0_0_0_1px_var(--ember)_inset,0_8px_24px_-12px_oklch(0.72_0.20_38_/_0.4)]"
                : "border-[var(--hairline-soft)]",
              preview && "opacity-90"
            )}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                  {date.toLocaleDateString(undefined, { weekday: "short" })}
                </div>
                <div className="num text-[14px] font-medium text-[var(--fg-primary)]">
                  {date.getDate()}
                </div>
              </div>
              {isToday && <Badge tone="ember">today</Badge>}
            </div>

            <div className="flex flex-col gap-2 flex-1">
              {dayPlanned.length === 0 && (
                <div className="text-[11px] text-[var(--fg-faint)] italic mt-2">
                  Rest day
                </div>
              )}
              {dayPlanned.map((w) => {
                const Icon = SPORT_ICON[w.sport_type] ?? Dumbbell;
                const Status = w.status === "completed" ? CheckCircle2 : Circle;
                const completed = w.status === "completed";
                const linked = activities.find((a) => a.id === w.completed_activity_id);
                return (
                  <div
                    key={w.id}
                    className={cn(
                      "rounded-[10px] border p-2.5 group relative transition-colors",
                      completed
                        ? "border-[oklch(0.82_0.22_145_/_0.45)] bg-[oklch(0.82_0.22_145_/_0.06)]"
                        : "border-[var(--hairline)] bg-[var(--bg-raised)] hover:border-[var(--hairline-glow)]"
                    )}
                  >
                    <div className="flex items-start gap-2">
                      <Icon
                        className={cn(
                          "size-3.5 mt-0.5 shrink-0",
                          completed ? "text-[var(--phosphor-bright)]" : "text-[var(--ember-bright)]"
                        )}
                        strokeWidth={2.2}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-[12px] font-medium text-[var(--fg-primary)] leading-snug">
                          {w.title}
                        </div>
                        <div className="text-[10px] text-[var(--fg-muted)] num mt-0.5">
                          {formatDuration(w.target_duration_seconds)}
                          {w.target_power_watts && <span> · {w.target_power_watts}W</span>}
                        </div>
                      </div>
                      <Status
                        className={cn(
                          "size-3.5 shrink-0",
                          completed ? "text-[var(--phosphor-bright)]" : "text-[var(--fg-faint)]"
                        )}
                      />
                    </div>
                    {linked && (
                      <div className="text-[9px] text-[var(--fg-faint)] mt-1.5 num">
                        ✓ {linked.title}
                      </div>
                    )}
                    <Link
                      href="/coach"
                      title="Ask coach"
                      className="absolute top-1.5 right-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Button variant="ghost" size="icon-sm" className="size-5">
                        <MessageCircle className="size-3" />
                      </Button>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
