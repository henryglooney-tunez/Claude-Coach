import { Topbar } from "@/components/shell/topbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ChevronLeft, ChevronRight, MessageCircle, Plus } from "lucide-react";
import { WeekGrid } from "@/components/plan/week-grid";
import { PlanVsActualChart } from "@/components/plan/plan-vs-actual";
import {
  ACTIVITIES,
  PLANNED_WORKOUTS,
  RACE_GOALS,
  TRAINING_BLOCKS,
  getWeekDates,
} from "@/lib/mock-data";

export default function PlanPage() {
  const block = TRAINING_BLOCKS[0];
  const aRace = RACE_GOALS.find((r) => r.priority === "A");
  const week = getWeekDates(0);
  const next = getWeekDates(1);

  const weekPlanned = PLANNED_WORKOUTS.filter((w) => week.includes(w.date));
  const completed = weekPlanned.filter((w) => w.status === "completed");
  const totalPlannedHours = weekPlanned.reduce((s, w) => s + w.target_duration_seconds / 3600, 0);

  return (
    <>
      <Topbar
        title="Training plan"
        subtitle={`${block.name} · ${aRace ? `${daysTo(aRace.date)} days to ${aRace.name}` : "no A-race set"}`}
        rightSlot={
          <>
            <Button asChild variant="ghost" size="sm">
              <Link href="/coach">
                <MessageCircle className="size-3.5" />
                Ask coach about this week
              </Link>
            </Button>
            <Button variant="primary" size="sm">
              <Plus className="size-3.5" /> Add workout
            </Button>
          </>
        }
      />

      <div className="px-6 lg:px-10 py-6 lg:py-8 space-y-5">
        <div className="grid grid-cols-12 gap-5">
          <Card className="col-span-12 lg:col-span-3">
            <CardHeader>
              <CardTitle>Current block</CardTitle>
              <Badge tone="ember">{block.phase}</Badge>
            </CardHeader>
            <CardContent>
              <div className="text-[14px] font-medium text-[var(--fg-primary)]">{block.name}</div>
              <div className="text-[11px] text-[var(--fg-muted)] mt-1 num">
                {new Date(block.start_date).toLocaleDateString(undefined, { month: "short", day: "numeric" })} —{" "}
                {new Date(block.end_date).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Stat label="Volume" value={`${block.weekly_volume_hours}h`} />
                <Stat label="A-race" value={aRace?.name ?? "—"} small />
              </div>
            </CardContent>
          </Card>

          <Card className="col-span-12 lg:col-span-5">
            <CardHeader>
              <CardTitle>This week</CardTitle>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon-sm"><ChevronLeft className="size-3.5" /></Button>
                <span className="text-[11px] text-[var(--fg-muted)] num min-w-[110px] text-center">
                  {fmtRange(week)}
                </span>
                <Button variant="ghost" size="icon-sm"><ChevronRight className="size-3.5" /></Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3">
                <Stat label="Planned" value={`${totalPlannedHours.toFixed(1)}h`} />
                <Stat label="Completed" value={`${completed.length}/${weekPlanned.length}`} />
                <Stat label="On target" value="92%" tone="phosphor" />
              </div>
            </CardContent>
          </Card>

          <Card className="col-span-12 lg:col-span-4">
            <CardHeader>
              <CardTitle>Planned vs actual</CardTitle>
            </CardHeader>
            <CardContent>
              <PlanVsActualChart />
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>This week</CardTitle>
          </CardHeader>
          <CardContent>
            <WeekGrid days={week} planned={PLANNED_WORKOUTS} activities={ACTIVITIES} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Next week — preview</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link href="/coach">
                <MessageCircle className="size-3.5" />
                Have coach build it
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <WeekGrid days={next} planned={PLANNED_WORKOUTS} activities={ACTIVITIES} preview />
          </CardContent>
        </Card>
      </div>
    </>
  );
}

function Stat({
  label,
  value,
  tone,
  small,
}: {
  label: string;
  value: string;
  tone?: "phosphor" | "ember" | "arc";
  small?: boolean;
}) {
  const c =
    tone === "phosphor"
      ? "text-[var(--phosphor-bright)]"
      : tone === "ember"
      ? "text-[var(--ember-bright)]"
      : tone === "arc"
      ? "text-[var(--arc-bright)]"
      : "text-[var(--fg-primary)]";
  return (
    <div className="rounded-[10px] border border-[var(--hairline-soft)] bg-[var(--bg-inset)] p-3">
      <div className="text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
        {label}
      </div>
      <div className={`num-display ${small ? "text-[14px]" : "text-[22px]"} mt-1 ${c}`}>
        {value}
      </div>
    </div>
  );
}

function fmtRange(week: string[]) {
  const s = new Date(week[0]);
  const e = new Date(week[6]);
  return `${s.toLocaleDateString(undefined, { month: "short", day: "numeric" })} – ${e.toLocaleDateString(undefined, { month: "short", day: "numeric" })}`;
}

function daysTo(d: string) {
  return Math.max(0, Math.ceil((new Date(d).getTime() - Date.now()) / (24 * 3600 * 1000)));
}
