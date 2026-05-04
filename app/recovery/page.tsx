import { Topbar } from "@/components/shell/topbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GaugeRing } from "@/components/viz/gauge-ring";
import { AreaChart } from "@/components/viz/area-chart";
import { HeatmapStrip } from "@/components/viz/heatmap-strip";
import { Sparkline } from "@/components/viz/sparkline";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { COACH_INSIGHTS, RECOVERY, STRAIN } from "@/lib/mock-data";

export default function RecoveryPage() {
  const today = RECOVERY[RECOVERY.length - 1];
  const last14 = RECOVERY.slice(-14);
  const last28 = RECOVERY;
  const hrvSeries = last28.map((r) => r.hrv_ms);
  const rhrSeries = last28.map((r) => r.resting_hr);
  const labels = last28.map((r) =>
    new Date(r.date).toLocaleDateString(undefined, { day: "numeric" })
  );
  const avg14 = Math.round(
    last14.reduce((s, r) => s + r.recovery_score, 0) / last14.length
  );

  return (
    <>
      <Topbar
        title="Recovery"
        subtitle="The autonomic story behind today. HRV is your daily readiness; RHR is your weekly trend; the heat strip is your month."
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
          <Card className="col-span-12 lg:col-span-5">
            <CardContent className="pt-6 flex flex-col items-center gap-4">
              <GaugeRing
                value={today.recovery_score}
                tone="auto"
                label="Today"
                sublabel={`14d avg ${avg14}%`}
                size={220}
              />
              <div className="flex gap-2 flex-wrap justify-center">
                <Badge tone="phosphor">HRV {today.hrv_ms}ms</Badge>
                <Badge tone="arc">RHR {today.resting_hr}bpm</Badge>
                {today.spo2 && <Badge tone="default">SpO₂ {today.spo2}%</Badge>}
                {today.respiratory_rate && (
                  <Badge tone="default">RR {today.respiratory_rate.toFixed(1)}</Badge>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="col-span-12 lg:col-span-7">
            <CardHeader>
              <CardTitle>Recovery — 28 days</CardTitle>
            </CardHeader>
            <CardContent>
              <AreaChart
                height={220}
                labels={labels}
                series={[{ data: last28.map((r) => r.recovery_score), tone: "phosphor" }]}
                yMin={0}
                yMax={100}
              />
            </CardContent>
          </Card>

          <Card className="col-span-12 md:col-span-6">
            <CardHeader>
              <CardTitle>HRV trend</CardTitle>
              <Badge tone="phosphor">+{hrvSeries[hrvSeries.length - 1] - hrvSeries[0]}ms</Badge>
            </CardHeader>
            <CardContent>
              <AreaChart
                height={180}
                labels={labels}
                series={[{ data: hrvSeries, tone: "phosphor" }]}
              />
              <p className="text-[12px] text-[var(--fg-muted)] mt-3 leading-snug">
                Vagal tone trends correlate with sleep quality and prior-day strain. Sustained
                week-over-week declines are the earliest signal of accumulating fatigue.
              </p>
            </CardContent>
          </Card>

          <Card className="col-span-12 md:col-span-6">
            <CardHeader>
              <CardTitle>Resting HR</CardTitle>
              <Badge tone="arc">{today.resting_hr} bpm</Badge>
            </CardHeader>
            <CardContent>
              <AreaChart
                height={180}
                labels={labels}
                series={[{ data: rhrSeries, tone: "arc" }]}
              />
              <p className="text-[12px] text-[var(--fg-muted)] mt-3 leading-snug">
                A multi-day RHR drift up of 3+ bpm often precedes illness or overreach. Your last-14d
                average is {Math.round(rhrSeries.slice(-14).reduce((a,b) => a+b, 0)/14)} bpm.
              </p>
            </CardContent>
          </Card>

          <Card className="col-span-12">
            <CardHeader>
              <CardTitle>Recovery vs strain — last 28 days</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div>
                <div className="text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)] mb-2">
                  Recovery
                </div>
                <HeatmapStrip
                  values={last28.map((r) => ({ date: r.date, value: r.recovery_score }))}
                  scale="recovery"
                  cellSize={18}
                  gap={4}
                  showLabels={false}
                />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)] mb-2">
                  Strain
                </div>
                <HeatmapStrip
                  values={STRAIN.map((s) => ({ date: s.date, value: s.strain }))}
                  scale="strain"
                  cellSize={18}
                  gap={4}
                  showLabels={false}
                />
              </div>
              <div className="rounded-md bg-[var(--bg-inset)] border border-[var(--hairline-soft)] p-3 flex items-center gap-3">
                <Sparkline data={hrvSeries.slice(-7)} width={120} height={32} tone="phosphor" />
                <p className="text-[12px] text-[var(--fg-secondary)] leading-snug">
                  Pattern: high strain on Tuesday, Thursday, and Saturday is followed by recovery
                  scores in the green by the next morning. That's the signature of a well-pitched
                  build block.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="col-span-12">
            <CardHeader>
              <CardTitle>Coach notes on recovery</CardTitle>
              <Button asChild variant="ghost" size="sm">
                <Link href="/coach">Open thread</Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-2">
              {COACH_INSIGHTS.map((i) => (
                <div
                  key={i.id}
                  className="rounded-md border border-[var(--hairline-soft)] bg-[var(--bg-inset)] p-3"
                >
                  <div className="text-[12px] font-medium text-[var(--fg-primary)]">{i.title}</div>
                  <div className="text-[12px] text-[var(--fg-muted)] mt-1 leading-snug">{i.body}</div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
