import type {
  Activity,
  AthleteProfile,
  CoachInsight,
  CoachMemory,
  CoachMessage,
  CoachSession,
  DailyRecovery,
  DailyStrain,
  PlannedWorkout,
  RaceGoal,
  SleepSession,
  SourceAccount,
  TrainingBlock,
} from "./types";

/**
 * Deterministic mock data so the UI feels real on first load.
 * All "today" dates are computed from a fixed anchor so the UI is reproducible
 * during development. In Phase 4, this file is replaced by Supabase queries.
 */

const TODAY = new Date();
TODAY.setHours(7, 0, 0, 0);

function shift(days: number, hours = 0): string {
  const d = new Date(TODAY);
  d.setDate(d.getDate() + days);
  d.setHours(d.getHours() + hours);
  return d.toISOString();
}

function dateKey(days: number): string {
  const d = new Date(TODAY);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

// ─── Athlete profile ──────────────────────────────────────────────────────────
export const ATHLETE: AthleteProfile = {
  display_name: "Henry",
  units: "imperial",
  ftp_watts: 268,
  threshold_hr: 168,
  max_hr: 188,
  resting_hr_baseline: 49,
  threshold_pace_seconds_per_km: 248, // ~6:39/mi
  swim_css_seconds_per_100m: 95,
};

// ─── Race goals ───────────────────────────────────────────────────────────────
export const RACE_GOALS: RaceGoal[] = [
  {
    id: "race-1",
    name: "Oceanside 70.3",
    date: dateKey(58),
    distance: "70.3",
    target_time_seconds: 5 * 3600 + 5 * 60,
    priority: "A",
    notes: "Hilly bike, technical run. Goal: sub-5:05.",
  },
  {
    id: "race-2",
    name: "Wildflower Olympic",
    date: dateKey(28),
    distance: "olympic",
    target_time_seconds: 2 * 3600 + 40 * 60,
    priority: "B",
    notes: "Tune-up race. Test bike pacing.",
  },
  {
    id: "race-3",
    name: "Ironman Arizona",
    date: dateKey(206),
    distance: "140.6",
    priority: "A",
    notes: "Fall A-race. Build through summer.",
  },
];

// ─── Training blocks ──────────────────────────────────────────────────────────
export const TRAINING_BLOCKS: TrainingBlock[] = [
  {
    id: "block-1",
    name: "Build 2 — 70.3 specific",
    phase: "build",
    start_date: dateKey(-14),
    end_date: dateKey(28),
    weekly_volume_hours: 13.5,
    primary_event: "Oceanside 70.3",
  },
];

// ─── Recovery (last 28 days) ──────────────────────────────────────────────────
export const RECOVERY: DailyRecovery[] = Array.from({ length: 28 }).map((_, i) => {
  const day = -27 + i;
  const phase = i / 27;
  // Simulate a wave with a tough block dip and a recovery rebound at the end
  const base = 64 + 16 * Math.sin(phase * Math.PI * 1.7);
  const fatigue = i > 18 && i < 24 ? -22 : 0;
  const rebound = i >= 24 ? 12 : 0;
  const noise = ((i * 31) % 11) - 5;
  const recovery = Math.max(8, Math.min(99, Math.round(base + fatigue + rebound + noise)));
  const hrv = Math.round(58 + (recovery - 65) * 0.42 + ((i * 17) % 7));
  const rhr = Math.round(53 - (recovery - 65) * 0.08 + ((i * 13) % 4));
  return {
    date: dateKey(day),
    source: "whoop",
    recovery_score: recovery,
    hrv_ms: hrv,
    resting_hr: rhr,
    skin_temp_c: 33.6 + (((i * 7) % 8) - 4) * 0.05,
    spo2: 96 + ((i * 11) % 4),
    respiratory_rate: 14.2 + (((i * 3) % 10) - 5) * 0.05,
  };
});

// ─── Strain (last 28 days) ────────────────────────────────────────────────────
export const STRAIN: DailyStrain[] = Array.from({ length: 28 }).map((_, i) => {
  const day = -27 + i;
  const isLong = i % 7 === 5; // Sat long
  const isQuality = i % 7 === 2 || i % 7 === 4; // Tue/Thu
  const isRest = i % 7 === 0; // Sun off-ish
  let strain = 8 + ((i * 19) % 5);
  if (isQuality) strain += 5;
  if (isLong) strain += 8;
  if (isRest) strain -= 5;
  strain = Math.max(2, Math.min(20.5, strain));
  return {
    date: dateKey(day),
    strain: Math.round(strain * 10) / 10,
    avg_hr: 118 + ((i * 7) % 18),
    max_hr: 158 + ((i * 11) % 22),
    kilojoules: Math.round(1200 + strain * 110),
  };
});

// ─── Sleep (last 14 nights) ───────────────────────────────────────────────────
export const SLEEP: SleepSession[] = Array.from({ length: 14 }).map((_, i) => {
  const day = -13 + i;
  const inBed = 7 * 3600 + 12 * 60 + ((i * 17) % 90) * 60;
  const efficiency = 88 + ((i * 11) % 9);
  const asleep = Math.round(inBed * (efficiency / 100));
  const rem = Math.round(asleep * (0.21 + ((i * 5) % 7) * 0.005));
  const deep = Math.round(asleep * (0.18 + ((i * 7) % 5) * 0.005));
  const light = asleep - rem - deep;
  const awake = inBed - asleep;
  const start = new Date(`${dateKey(day - 1)}T22:48:00.000Z`);
  start.setMinutes(start.getMinutes() + ((i * 13) % 70));
  const end = new Date(start.getTime() + inBed * 1000);
  return {
    id: `sleep-${i}`,
    date: dateKey(day),
    source: "whoop",
    start_time: start.toISOString(),
    end_time: end.toISOString(),
    total_in_bed_seconds: inBed,
    total_asleep_seconds: asleep,
    rem_seconds: rem,
    deep_seconds: deep,
    light_seconds: light,
    awake_seconds: awake,
    efficiency_pct: efficiency,
    performance_pct: 78 + ((i * 13) % 18),
    consistency_pct: 72 + ((i * 17) % 23),
    disturbances: 1 + ((i * 5) % 4),
  };
});

// ─── Activities (recent ~30 days) ─────────────────────────────────────────────
export const ACTIVITIES: Activity[] = [
  {
    id: "act-1",
    source: "strava",
    source_id: "s-12000001",
    sport_type: "ride",
    title: "70.3 sim — 56mi @ race effort",
    start_time: shift(-1, -3),
    duration_seconds: 9120,
    distance_meters: 90123,
    elevation_gain_meters: 1180,
    avg_hr: 152,
    max_hr: 174,
    avg_power: 232,
    max_power: 612,
    normalized_power: 244,
    avg_cadence: 88,
    calories: 2480,
    perceived_effort: 7,
    training_load: 168,
    zone_distribution: { z1: 720, z2: 4200, z3: 2900, z4: 1100, z5: 200 },
    notes: "Felt strong through 40mi, last hour was a grind. NP creep was minimal.",
  },
  {
    id: "act-2",
    source: "strava",
    source_id: "s-12000002",
    sport_type: "run",
    title: "Brick run off the bike — 6mi",
    start_time: shift(-1, -1),
    duration_seconds: 2820,
    distance_meters: 9656,
    elevation_gain_meters: 38,
    avg_hr: 161,
    max_hr: 173,
    avg_cadence: 178,
    calories: 740,
    perceived_effort: 7,
    training_load: 62,
    zone_distribution: { z1: 280, z2: 600, z3: 1500, z4: 380, z5: 60 },
    notes: "Legs woke up around mile 2. Cadence stayed locked.",
  },
  {
    id: "act-3",
    source: "whoop",
    source_id: "w-99001",
    sport_type: "strength",
    title: "Hip + posterior chain",
    start_time: shift(-2),
    duration_seconds: 2700,
    avg_hr: 118,
    max_hr: 142,
    calories: 320,
    perceived_effort: 6,
    training_load: 28,
  },
  {
    id: "act-4",
    source: "strava",
    source_id: "s-12000003",
    sport_type: "swim",
    title: "Threshold swim — 3.2k",
    start_time: shift(-3),
    duration_seconds: 3120,
    distance_meters: 3200,
    avg_hr: 138,
    max_hr: 156,
    avg_cadence: 32,
    calories: 540,
    perceived_effort: 7,
    training_load: 54,
  },
  {
    id: "act-5",
    source: "strava",
    source_id: "s-12000004",
    sport_type: "ride",
    title: "Z2 endurance — flat valley loop",
    start_time: shift(-4),
    duration_seconds: 5400,
    distance_meters: 52600,
    elevation_gain_meters: 320,
    avg_hr: 138,
    max_hr: 152,
    avg_power: 198,
    max_power: 422,
    normalized_power: 205,
    avg_cadence: 92,
    calories: 1380,
    perceived_effort: 4,
    training_load: 78,
    zone_distribution: { z1: 1200, z2: 3700, z3: 400, z4: 90, z5: 10 },
  },
  {
    id: "act-6",
    source: "strava",
    source_id: "s-12000005",
    sport_type: "run",
    title: "Tempo intervals — 4x6min",
    start_time: shift(-5),
    duration_seconds: 3600,
    distance_meters: 11400,
    elevation_gain_meters: 60,
    avg_hr: 158,
    max_hr: 175,
    avg_cadence: 182,
    calories: 880,
    perceived_effort: 8,
    training_load: 92,
    zone_distribution: { z1: 360, z2: 720, z3: 900, z4: 1380, z5: 240 },
  },
  {
    id: "act-7",
    source: "strava",
    source_id: "s-12000006",
    sport_type: "swim",
    title: "Easy aerobic swim — 2.4k",
    start_time: shift(-6),
    duration_seconds: 2400,
    distance_meters: 2400,
    avg_hr: 124,
    max_hr: 138,
    calories: 380,
    perceived_effort: 4,
    training_load: 32,
  },
  {
    id: "act-8",
    source: "strava",
    source_id: "s-12000007",
    sport_type: "ride",
    title: "VO2 ride — 6x3min @ 320W",
    start_time: shift(-7),
    duration_seconds: 4200,
    distance_meters: 38000,
    elevation_gain_meters: 540,
    avg_hr: 154,
    max_hr: 184,
    avg_power: 245,
    max_power: 568,
    normalized_power: 268,
    avg_cadence: 94,
    calories: 1280,
    perceived_effort: 9,
    training_load: 118,
    zone_distribution: { z1: 540, z2: 1800, z3: 700, z4: 720, z5: 440 },
  },
  {
    id: "act-9",
    source: "strava",
    source_id: "s-12000008",
    sport_type: "run",
    title: "Easy shake-out",
    start_time: shift(-8),
    duration_seconds: 1980,
    distance_meters: 6200,
    elevation_gain_meters: 22,
    avg_hr: 132,
    avg_cadence: 174,
    calories: 460,
    perceived_effort: 3,
    training_load: 28,
  },
  {
    id: "act-10",
    source: "strava",
    source_id: "s-12000009",
    sport_type: "ride",
    title: "Long ride — 70mi w/ 4 race-pace blocks",
    start_time: shift(-9, -4),
    duration_seconds: 13320,
    distance_meters: 112700,
    elevation_gain_meters: 1640,
    avg_hr: 145,
    max_hr: 178,
    avg_power: 218,
    max_power: 685,
    normalized_power: 235,
    avg_cadence: 89,
    calories: 3320,
    perceived_effort: 7,
    training_load: 218,
    notes: "Race blocks were solid — held 250W NP comfortably.",
  },
];

// ─── Source accounts ──────────────────────────────────────────────────────────
export const SOURCE_ACCOUNTS: SourceAccount[] = [
  {
    id: "src-whoop",
    source: "whoop",
    connected: true,
    connected_at: shift(-92),
    last_sync_at: shift(0, -1),
    last_sync_status: "ok",
    last_sync_message: "Synced 1 cycle, 1 sleep, 1 recovery.",
    scope: ["read:recovery", "read:sleep", "read:cycles", "read:workouts"],
  },
  {
    id: "src-strava",
    source: "strava",
    connected: true,
    connected_at: shift(-218),
    last_sync_at: shift(0, -2),
    last_sync_status: "ok",
    last_sync_message: "10 activities up to date.",
    scope: ["read", "activity:read_all"],
  },
  {
    id: "src-garmin",
    source: "garmin",
    connected: false,
    last_sync_status: "warning",
    last_sync_message: "Not connected. Garmin connector is in placeholder state.",
  },
];

// ─── Planned workouts (current + next two weeks) ──────────────────────────────
export const PLANNED_WORKOUTS: PlannedWorkout[] = [
  // Yesterday
  {
    id: "pw-y1",
    date: dateKey(-1),
    sport_type: "ride",
    kind: "long_ride",
    title: "70.3 race-pace simulation — 56mi",
    description: "Race effort. NP target 240–250W. Ride into a brick run.",
    target_duration_seconds: 9000,
    target_distance_meters: 90000,
    target_power_watts: 245,
    status: "completed",
    completed_activity_id: "act-1",
  },
  {
    id: "pw-y2",
    date: dateKey(-1),
    sport_type: "run",
    kind: "brick",
    title: "Brick run — 6mi steady",
    description: "Off the bike. Cadence > 175. Settle into half-marathon pace.",
    target_duration_seconds: 2700,
    target_distance_meters: 9650,
    target_pace_seconds_per_km: 280,
    status: "completed",
    completed_activity_id: "act-2",
  },
  // Today
  {
    id: "pw-t1",
    date: dateKey(0),
    sport_type: "swim",
    kind: "swim_technique",
    title: "Recovery swim — 2k aerobic + drills",
    description: "Easy. Bilateral breathing. CSS not required.",
    target_duration_seconds: 1800,
    target_distance_meters: 2000,
    status: "scheduled",
  },
  {
    id: "pw-t2",
    date: dateKey(0),
    sport_type: "strength",
    kind: "mobility",
    title: "Mobility + activation",
    description: "20m hip + posterior chain. Skip if HRV is low.",
    target_duration_seconds: 1200,
    status: "scheduled",
  },
  // Tomorrow
  {
    id: "pw-t3",
    date: dateKey(1),
    sport_type: "ride",
    kind: "tempo_ride",
    title: "Sweet spot — 3x15min @ 88–94% FTP",
    description: "Cadence 88–92. 6m easy between. NP target 235–250W.",
    target_duration_seconds: 5400,
    target_power_watts: 240,
    status: "scheduled",
  },
  // 2d
  {
    id: "pw-t4",
    date: dateKey(2),
    sport_type: "run",
    kind: "intervals_run",
    title: "VO2 — 5x4min @ 5k pace",
    description: "3m jog recovery. Last interval should not slow.",
    target_duration_seconds: 3900,
    target_pace_seconds_per_km: 230,
    status: "scheduled",
  },
  // 3d
  {
    id: "pw-t5",
    date: dateKey(3),
    sport_type: "swim",
    kind: "swim_threshold",
    title: "CSS set — 8x150 @ CSS",
    description: "20s rest. Hold form on last 4.",
    target_duration_seconds: 3000,
    target_distance_meters: 2800,
    status: "scheduled",
  },
  {
    id: "pw-t5b",
    date: dateKey(3),
    sport_type: "run",
    kind: "easy_run",
    title: "Easy 5mi shake-out",
    description: "All Z2. Strict HR cap 142.",
    target_duration_seconds: 2700,
    target_distance_meters: 8000,
    status: "scheduled",
  },
  // 4d
  {
    id: "pw-t6",
    date: dateKey(4),
    sport_type: "strength",
    kind: "strength",
    title: "Single-leg + core",
    description: "RDLs, split squats, anti-rotation core.",
    target_duration_seconds: 2700,
    status: "scheduled",
  },
  // 5d — long ride sat
  {
    id: "pw-t7",
    date: dateKey(5),
    sport_type: "ride",
    kind: "long_ride",
    title: "Long ride — 4hr w/ race-pace blocks",
    description: "Hold 220W avg. Insert 3x20min @ 245W in second half.",
    target_duration_seconds: 4 * 3600,
    target_power_watts: 220,
    status: "scheduled",
  },
  {
    id: "pw-t7b",
    date: dateKey(5),
    sport_type: "run",
    kind: "brick",
    title: "Brick run — 4mi off the bike",
    description: "First mile relaxed, last 3 at HM pace.",
    target_duration_seconds: 1860,
    target_distance_meters: 6400,
    status: "scheduled",
  },
  // 6d — long run sun
  {
    id: "pw-t8",
    date: dateKey(6),
    sport_type: "run",
    kind: "long_run",
    title: "Long run — 12mi w/ 6mi @ HM pace",
    description: "Negative split. Cadence > 178.",
    target_duration_seconds: 5400,
    target_distance_meters: 19300,
    target_pace_seconds_per_km: 268,
    status: "scheduled",
  },
];

// ─── Coach memory (seed) ──────────────────────────────────────────────────────
export const COACH_MEMORY: CoachMemory[] = [
  {
    id: "mem-1",
    category: "race_goal",
    title: "A-race: Oceanside 70.3",
    body: "Hilly bike, run is rolling. Goal sub-5:05. Currently in Build 2 (70.3-specific block).",
    pinned: true,
    updated_at: shift(-3),
  },
  {
    id: "mem-2",
    category: "race_goal",
    title: "Late-season A-race: Ironman Arizona",
    body: "Build through summer. Volume ramps after Oceanside recovery. Aim sub-11:00.",
    pinned: true,
    updated_at: shift(-3),
  },
  {
    id: "mem-3",
    category: "phase",
    title: "Current phase: Build 2 — race-specific",
    body: "Volume ~13.5h/wk. Focus on race-pace bike + brick durability. Quality on Tue/Thu, long days Sat/Sun.",
    pinned: true,
    updated_at: shift(-7),
  },
  {
    id: "mem-4",
    category: "power",
    title: "Bike thresholds",
    body: "FTP 268W. 70.3 IF target 0.81–0.84 (NP ≈ 218–225W avg, 240–250W on hills).",
    updated_at: shift(-14),
  },
  {
    id: "mem-5",
    category: "pacing",
    title: "Run pacing",
    body: "Threshold pace ~6:39/mi. 70.3 run target 7:25–7:40/mi off a controlled bike. Strict cadence > 178.",
    updated_at: shift(-14),
  },
  {
    id: "mem-6",
    category: "swim_note",
    title: "Swim CSS",
    body: "CSS 1:35/100m. Open-water sighting every 5–7 strokes. Wetsuit-legal expected at Oceanside.",
    updated_at: shift(-14),
  },
  {
    id: "mem-7",
    category: "rule",
    title: "Recovery-driven adjustments",
    body: "If recovery < 33%, swap quality for Z2 of equal duration. If HRV trend down 3 days, cut next quality 25%.",
    pinned: true,
    updated_at: shift(-21),
  },
  {
    id: "mem-8",
    category: "constraint",
    title: "Right hip flexor — manage",
    body: "Old flare. Keep activation work pre-run. Skip plyos if tightness > 4/10.",
    updated_at: shift(-30),
  },
  {
    id: "mem-9",
    category: "preference",
    title: "Schedule preference",
    body: "Prefer hard days Tue/Thu/Sat. Sun long run. Mondays are recovery — easy swim or full off.",
    updated_at: shift(-30),
  },
];

// ─── Coach insights ───────────────────────────────────────────────────────────
export const COACH_INSIGHTS: CoachInsight[] = [
  {
    id: "ins-1",
    scope: "today",
    severity: "info",
    title: "Recovery rebounded — green light for tempo Tuesday.",
    body: "HRV +12ms over 3-day baseline; RHR back to 49 from 53. Yesterday's 70.3-sim load is metabolizing well.",
    emitted_at: shift(0, -1),
  },
  {
    id: "ins-2",
    scope: "week",
    severity: "watch",
    title: "Run cadence dipped on long ride brick.",
    body: "Brick cadence avg 178 — below your 180 target. Cue: shorter steps off the dismount, count for 60s.",
    emitted_at: shift(-1, 4),
  },
  {
    id: "ins-3",
    scope: "block",
    severity: "info",
    title: "Bike NP creep is flat — efficiency holding.",
    body: "Across last 4 long rides, last-hour NP is within 3% of first hour. Pacing discipline is on track for 70.3.",
    emitted_at: shift(-2),
  },
];

// ─── Coach sessions / messages ────────────────────────────────────────────────
export const COACH_SESSIONS: CoachSession[] = [
  {
    id: "sess-1",
    title: "Plan this week — Oceanside build",
    created_at: shift(-2),
    updated_at: shift(0, -2),
    pinned: true,
    preview: "Recovery looks back online. Locking in tempo + sweet spot midweek and a 4hr long ride…",
  },
  {
    id: "sess-2",
    title: "70.3 race-pace bike strategy",
    created_at: shift(-9),
    updated_at: shift(-7),
    preview: "For Oceanside's hills, hold 0.83 IF average. Cap surges at 320W on the climbs and don't…",
  },
  {
    id: "sess-3",
    title: "Why was Saturday's long ride flat?",
    created_at: shift(-12),
    updated_at: shift(-12),
    preview: "Sleep debt was 3.4h coming in and HRV had been below baseline for 4 days…",
  },
  {
    id: "sess-4",
    title: "Hip flexor flare — modify Thursday VO2?",
    created_at: shift(-19),
    updated_at: shift(-19),
    preview: "Swap the run intervals for an easy Z2 spin. Keep the stimulus low-impact for 48h…",
  },
];

export const COACH_MESSAGES: CoachMessage[] = [
  {
    id: "msg-1",
    session_id: "sess-1",
    role: "user",
    content: "Build my next 7 days. I just finished a 70.3-sim bike + brick yesterday. How do I structure the week?",
    created_at: shift(0, -3),
  },
  {
    id: "msg-2",
    session_id: "sess-1",
    role: "assistant",
    content:
      "Recovery's back to green (78%) and HRV is +12ms — your body absorbed yesterday well. We're 8 weeks out from Oceanside, so this is still **build, not taper**. Here's the week:\n\n- **Today (Mon):** Recovery swim 2k + 20m mobility. No run.\n- **Tue:** Bike sweet spot — 3x15m @ 240W. Save legs for Thu.\n- **Wed:** Easy swim CSS technique. Optional Z2 spin 45m.\n- **Thu:** Run VO2 — 5x4m @ 5k. This is your hardest run of the week.\n- **Fri:** Mobility + strength. Full off legs.\n- **Sat:** Long ride 4h with 3x20m @ 245W in second half + brick run 4mi.\n- **Sun:** Long run 12mi with 6mi @ HM pace.\n\nTotal ~13.5h. The Saturday block is the key session — that's your 70.3 race-pace dress rehearsal.",
    created_at: shift(0, -2),
    attachments: [
      { kind: "week", ref_id: "this-week", label: "This week's plan" },
      { kind: "recovery", ref_id: dateKey(0), label: "Today's recovery" },
    ],
  },
  {
    id: "msg-3",
    session_id: "sess-1",
    role: "user",
    content: "Should I swap Saturday's brick for a longer standalone ride? I'm worried about the run volume on the back of it.",
    created_at: shift(0, -2),
  },
  {
    id: "msg-4",
    session_id: "sess-1",
    role: "assistant",
    content:
      "I'd keep the brick. Your run cadence dropped to 178 off the bike yesterday (target 180+) — that's exactly the durability you need to train. 4 miles is short enough that it won't dent Sunday's long run if you keep the bike block disciplined.\n\nIf Sunday morning HRV comes in low, we can cap the long run at 9mi with the HM-pace block intact. Want me to add a flag for that?",
    created_at: shift(0, -2),
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
export function getRecoveryToday(): DailyRecovery {
  return RECOVERY[RECOVERY.length - 1];
}

export function getStrainToday(): DailyStrain {
  return STRAIN[STRAIN.length - 1];
}

export function getSleepLast(): SleepSession {
  return SLEEP[SLEEP.length - 1];
}

export function getActivityById(id: string) {
  return ACTIVITIES.find((a) => a.id === id);
}

export function getPlannedForDate(date: string) {
  return PLANNED_WORKOUTS.filter((w) => w.date === date);
}

export function getWeekDates(weekOffset = 0): string[] {
  const days: string[] = [];
  const monday = new Date(TODAY);
  const dow = (monday.getDay() + 6) % 7; // Mon=0
  monday.setDate(monday.getDate() - dow + weekOffset * 7);
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(d.getDate() + i);
    days.push(d.toISOString().slice(0, 10));
  }
  return days;
}

export function todayKey() {
  return dateKey(0);
}

/** Rolling 7-day training load (CTL-style smoothing approximation). */
export function rollingTrainingLoad(): { date: string; ctl: number; atl: number; tsb: number }[] {
  const result: { date: string; ctl: number; atl: number; tsb: number }[] = [];
  let ctl = 60;
  let atl = 60;
  STRAIN.forEach((s) => {
    const tss = s.strain * 9;
    ctl = ctl * 0.9756 + tss * 0.0244;
    atl = atl * 0.857 + tss * 0.143;
    result.push({ date: s.date, ctl, atl, tsb: ctl - atl });
  });
  return result;
}
