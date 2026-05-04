import { Topbar } from "@/components/shell/topbar";
import { ActivitiesTable } from "@/components/activities/activities-table";
import { ActivityVolumeChart } from "@/components/activities/activity-volume-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ACTIVITIES, ATHLETE } from "@/lib/mock-data";

export default function ActivitiesPage() {
  const totalDuration = ACTIVITIES.reduce((s, a) => s + a.duration_seconds, 0);
  const totalDistance = ACTIVITIES.reduce(
    (s, a) => s + (a.distance_meters ?? 0),
    0
  );
  const totalLoad = ACTIVITIES.reduce(
    (s, a) => s + (a.training_load ?? 0),
    0
  );
  const totalElev = ACTIVITIES.reduce(
    (s, a) => s + (a.elevation_gain_meters ?? 0),
    0
  );

  return (
    <>
      <Topbar
        title="Activities"
        subtitle="Every session — synced, normalized, and queryable. Filter, drill in, or send any of it to Coach."
      />

      <div className="px-6 lg:px-10 py-6 lg:py-8 space-y-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <SummaryStat label="Sessions" value={ACTIVITIES.length} />
          <SummaryStat
            label="Time"
            value={formatHrs(totalDuration)}
            unit="h"
          />
          <SummaryStat
            label="Distance"
            value={
              ATHLETE.units === "imperial"
                ? (totalDistance / 1609.34).toFixed(1)
                : (totalDistance / 1000).toFixed(1)
            }
            unit={ATHLETE.units === "imperial" ? "mi" : "km"}
          />
          <SummaryStat label="Load" value={totalLoad} unit="TSS" />
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Training volume — last 30 days</CardTitle>
          </CardHeader>
          <CardContent>
            <ActivityVolumeChart activities={ACTIVITIES} />
          </CardContent>
        </Card>

        <ActivitiesTable activities={ACTIVITIES} units={ATHLETE.units} />
      </div>
    </>
  );
}

function SummaryStat({
  label,
  value,
  unit,
}: {
  label: string;
  value: string | number;
  unit?: string;
}) {
  return (
    <div className="surface-card p-4">
      <div className="text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
        {label}
      </div>
      <div className="flex items-baseline gap-1.5 mt-1">
        <span className="num-display text-[28px] text-[var(--fg-primary)]">{value}</span>
        {unit && <span className="text-xs text-[var(--fg-muted)]">{unit}</span>}
      </div>
    </div>
  );
}

function formatHrs(seconds: number) {
  return (seconds / 3600).toFixed(1);
}
