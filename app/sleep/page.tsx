import { Topbar } from "@/components/shell/topbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GaugeRing } from "@/components/viz/gauge-ring";
import { AreaChart } from "@/components/viz/area-chart";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { SLEEP } from "@/lib/mock-data";
import { formatDuration } from "@/lib/utils";

export default function SleepPage() {
  const last = SLEEP[SLEEP.length - 1];
  const last14 = SLEEP;
  const labels = last14.map((s) =>
    new Date(s.date).toLocaleDateString(undefined, { day: "numeric" })
  );
  const totalNeed = 8 * 3600;
  const debt = last14.slice(-3).reduce(
    (s, n) => s + Math.max(0, totalNeed - n.total_asleep_seconds),
    0
  );

  return (
    <>
      <Topbar
        title="Sleep"
        subtitle="The single biggest training input. Track performance vs need, debt, consistency, and stage architecture."
        rightSlot={
          <Button asChild variant="ghost" size="sm">
            <Link href="/coach">
              <MessageCircle className="size-3.5" />
              Ask coach
            </Link>
          </Button>
        }
      />

      <div className="px-6 lg:px-10 py-6 lg:py-8 space-y-5">
        <div className="grid grid-cols-12 gap-5">
          <Card className="col-span-12 md:col-span-4">
            <CardContent className="pt-6 flex flex-col items-center gap-3">
              <GaugeRing
                value={last.performance_pct}
                tone="arc"
                label="Performance"
                sublabel="need vs got"
                size={196}
              />
              <div className="flex gap-2 flex-wrap justify-center">
                <Badge tone="arc">{formatDuration(last.total_asleep_seconds)} asleep</Badge>
                <Badge tone="default">{Math.round(last.efficiency_pct)}% efficient</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="col-span-12 md:col-span-4">
            <CardHeader>
              <CardTitle>3-day sleep debt</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="num-display text-[44px] text-[var(--ember-bright)]">
                  -{Math.floor(debt / 3600)}h{" "}
                  <span className="text-[20px]">{Math.floor((debt % 3600) / 60)}m</span>
                </span>
              </div>
              <p className="text-[12px] text-[var(--fg-muted)] mt-2 leading-snug">
                You're carrying short nights into the build. One 8h+ session resets the bank — keep
                Friday relaxed and target lights-out by 22:30.
              </p>
            </CardContent>
          </Card>

          <Card className="col-span-12 md:col-span-4">
            <CardHeader>
              <CardTitle>Consistency</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="num-display text-[44px] text-[var(--phosphor-bright)]">
                  {Math.round(last.consistency_pct)}<span className="text-xl">%</span>
                </span>
              </div>
              <p className="text-[12px] text-[var(--fg-muted)] mt-2 leading-snug">
                Sleep timing within ±30 min of your average. Higher consistency drives better deep
                sleep and recovery scores.
              </p>
            </CardContent>
          </Card>

          <Card className="col-span-12 lg:col-span-8">
            <CardHeader>
              <CardTitle>Performance — 14 nights</CardTitle>
            </CardHeader>
            <CardContent>
              <AreaChart
                height={220}
                labels={labels}
                series={[{ data: last14.map((s) => s.performance_pct), tone: "arc" }]}
                yMin={0}
                yMax={100}
              />
            </CardContent>
          </Card>

          <Card className="col-span-12 lg:col-span-4">
            <CardHeader>
              <CardTitle>Stage breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <StageBar label="REM" seconds={last.rem_seconds} total={last.total_asleep_seconds} color="var(--plasma)" />
              <StageBar label="Deep" seconds={last.deep_seconds} total={last.total_asleep_seconds} color="var(--arc)" />
              <StageBar label="Light" seconds={last.light_seconds} total={last.total_asleep_seconds} color="var(--arc-bright)" />
              <StageBar label="Awake" seconds={last.awake_seconds} total={last.total_in_bed_seconds} color="var(--ember-bright)" />
            </CardContent>
          </Card>

          <Card className="col-span-12">
            <CardHeader>
              <CardTitle>Nightly log</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-[12px]">
                  <thead className="text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                    <tr className="border-b border-[var(--hairline-soft)]">
                      <th className="text-left py-2">Night</th>
                      <th className="text-right">In bed</th>
                      <th className="text-right">Asleep</th>
                      <th className="text-right">Eff.</th>
                      <th className="text-right">REM</th>
                      <th className="text-right">Deep</th>
                      <th className="text-right">Perf.</th>
                      <th className="text-right">Cons.</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--hairline-soft)]">
                    {last14
                      .slice()
                      .reverse()
                      .map((s) => (
                        <tr key={s.id} className="hover:bg-[var(--bg-raised)]">
                          <td className="py-2 num text-[var(--fg-primary)]">
                            {new Date(s.date).toLocaleDateString(undefined, {
                              weekday: "short",
                              month: "short",
                              day: "numeric",
                            })}
                          </td>
                          <td className="text-right num text-[var(--fg-secondary)]">
                            {formatDuration(s.total_in_bed_seconds)}
                          </td>
                          <td className="text-right num text-[var(--fg-primary)]">
                            {formatDuration(s.total_asleep_seconds)}
                          </td>
                          <td className="text-right num text-[var(--fg-secondary)]">
                            {Math.round(s.efficiency_pct)}%
                          </td>
                          <td className="text-right num text-[var(--fg-secondary)]">
                            {formatDuration(s.rem_seconds)}
                          </td>
                          <td className="text-right num text-[var(--fg-secondary)]">
                            {formatDuration(s.deep_seconds)}
                          </td>
                          <td className="text-right num text-[var(--arc-bright)]">
                            {Math.round(s.performance_pct)}%
                          </td>
                          <td className="text-right num text-[var(--phosphor-bright)]">
                            {Math.round(s.consistency_pct)}%
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}

function StageBar({ label, seconds, total, color }: { label: string; seconds: number; total: number; color: string }) {
  const pct = (seconds / total) * 100;
  return (
    <div>
      <div className="flex items-center justify-between text-[12px] mb-1">
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full" style={{ background: color }} />
          <span className="text-[var(--fg-secondary)]">{label}</span>
        </span>
        <span className="num text-[var(--fg-primary)]">
          {formatDuration(seconds)}
          <span className="text-[var(--fg-faint)] ml-2">{Math.round(pct)}%</span>
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-[var(--bg-inset)] overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, background: color, boxShadow: `0 0 8px ${color}` }}
        />
      </div>
    </div>
  );
}
