import { Topbar } from "@/components/shell/topbar";
import { CoachWorkspace } from "@/components/coach/coach-workspace";
import {
  COACH_INSIGHTS,
  COACH_MEMORY,
  COACH_MESSAGES,
  COACH_SESSIONS,
  RACE_GOALS,
  TRAINING_BLOCKS,
  getRecoveryToday,
} from "@/lib/mock-data";

export default function CoachPage() {
  const today = getRecoveryToday();
  const block = TRAINING_BLOCKS[0];
  const aRace = RACE_GOALS.find((r) => r.priority === "A");

  return (
    <>
      <Topbar
        title="Coach"
        subtitle="Persistent context. Streaming replies. Pinned memory. Your training partner that actually knows your data."
      />

      <div className="px-6 lg:px-10 py-6 lg:py-8">
        <CoachWorkspace
          sessions={COACH_SESSIONS}
          messages={COACH_MESSAGES}
          memory={COACH_MEMORY}
          insights={COACH_INSIGHTS}
          context={{
            recovery: today.recovery_score,
            hrv: today.hrv_ms,
            rhr: today.resting_hr,
            block: block.name,
            phase: block.phase,
            race: aRace?.name,
            daysToRace: aRace
              ? Math.max(
                  0,
                  Math.ceil(
                    (new Date(aRace.date).getTime() - Date.now()) /
                      (24 * 3600 * 1000)
                  )
                )
              : null,
          }}
        />
      </div>
    </>
  );
}
