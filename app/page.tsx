import { Topbar } from "@/components/shell/topbar";
import { RecoveryCard } from "@/components/dashboard/recovery-card";
import { TrainingLoadCard } from "@/components/dashboard/training-load-card";
import { LastWorkoutCard } from "@/components/dashboard/last-workout-card";
import { SleepCard } from "@/components/dashboard/sleep-card";
import { TodayPlanCard } from "@/components/dashboard/today-plan-card";
import { InsightsCard } from "@/components/dashboard/insights-card";
import { StrainCard } from "@/components/dashboard/strain-card";
import { SourcesCard } from "@/components/dashboard/sources-card";
import { Button } from "@/components/ui/button";
import {
  ACTIVITIES,
  ATHLETE,
  COACH_INSIGHTS,
  PLANNED_WORKOUTS,
  RACE_GOALS,
  RECOVERY,
  SLEEP,
  SOURCE_ACCOUNTS,
  STRAIN,
  rollingTrainingLoad,
  todayKey,
} from "@/lib/mock-data";

export default function DashboardPage() {
  const today = RECOVERY[RECOVERY.length - 1];
  const hrvSeries = RECOVERY.slice(-14).map((r) => r.hrv_ms);
  const rhrSeries = RECOVERY.slice(-14).map((r) => r.resting_hr);
  const recoveryHistory = RECOVERY.map((r) => r.recovery_score);
  const lastWorkout = ACTIVITIES[0];
  const lastSleep = SLEEP[SLEEP.length - 1];
  const sleepPerf = SLEEP.map((s) => s.performance_pct);
  const todays = PLANNED_WORKOUTS.filter((p) => p.date === todayKey());
  const ctlData = rollingTrainingLoad();
  const aRace = RACE_GOALS.find((r) => r.priority === "A");

  const greeting = greet();
  const subtitle = aRace
    ? `${greeting}, ${ATHLETE.display_name}. You're ${daysTo(aRace.date)} days from ${aRace.name}. Recovery's ${describeRecovery(today.recovery_score)} — here's the read.`
    : `${greeting}, ${ATHLETE.display_name}.`;

  return (
    <>
      <Topbar
        title="Command"
        subtitle={subtitle}
        rightSlot={<Button variant="primary" size="sm">Sync now</Button>}
      />

      <div className="px-6 lg:px-10 py-6 lg:py-8 space-y-5">
        <div className="grid grid-cols-12 gap-5 auto-rows-min">
          <RecoveryCard
            score={today.recovery_score}
            hrv={today.hrv_ms}
            hrvSeries={hrvSeries}
            rhr={today.resting_hr}
            rhrSeries={rhrSeries}
            recoveryHistory={recoveryHistory}
          />
          <TrainingLoadCard data={ctlData} />
          <SleepCard sleep={lastSleep} performanceSeries={sleepPerf} />
          <LastWorkoutCard activity={lastWorkout} units={ATHLETE.units} />
          <TodayPlanCard workouts={todays} />
          <StrainCard
            recoveryHistory={RECOVERY.map((r) => ({
              date: r.date,
              recovery_score: r.recovery_score,
            }))}
            strainHistory={STRAIN.map((s) => ({ date: s.date, strain: s.strain }))}
          />
          <SourcesCard accounts={SOURCE_ACCOUNTS} />
          <InsightsCard insights={COACH_INSIGHTS} />
        </div>
      </div>
    </>
  );
}

function greet() {
  const h = new Date().getHours();
  if (h < 5) return "Late one";
  if (h < 12) return "Morning";
  if (h < 17) return "Afternoon";
  if (h < 21) return "Evening";
  return "Night";
}

function daysTo(dateStr: string) {
  return Math.max(
    0,
    Math.ceil((new Date(dateStr).getTime() - Date.now()) / (24 * 3600 * 1000))
  );
}

function describeRecovery(score: number) {
  if (score >= 80) return "in the green and stacking";
  if (score >= 67) return "fully back online";
  if (score >= 50) return "moderate, manageable";
  if (score >= 34) return "below baseline — be careful";
  return "in the red — protect the day";
}
