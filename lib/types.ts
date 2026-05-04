// Shared domain types. These are used by the UI today (mock data) and will
// hydrate from Supabase + provider connectors in Phases 2–3.

export type DataSource = "whoop" | "strava" | "garmin" | "manual";

export type SportType =
  | "run"
  | "trail_run"
  | "ride"
  | "virtual_ride"
  | "swim"
  | "open_water_swim"
  | "brick"
  | "strength"
  | "yoga"
  | "walk"
  | "hike"
  | "other";

export interface Activity {
  id: string;
  source: DataSource;
  source_id: string;
  sport_type: SportType;
  title: string;
  start_time: string; // ISO
  duration_seconds: number;
  distance_meters?: number;
  elevation_gain_meters?: number;
  avg_hr?: number;
  max_hr?: number;
  avg_power?: number; // watts
  max_power?: number;
  normalized_power?: number;
  avg_cadence?: number; // rpm or spm
  calories?: number;
  perceived_effort?: number; // 1–10
  training_load?: number; // TSS-equivalent
  zone_distribution?: Record<"z1" | "z2" | "z3" | "z4" | "z5", number>; // seconds
  notes?: string;
}

export interface DailyRecovery {
  date: string; // YYYY-MM-DD
  source: DataSource;
  recovery_score: number; // 0-100
  hrv_ms: number;
  resting_hr: number;
  skin_temp_c?: number;
  spo2?: number;
  respiratory_rate?: number;
}

export interface SleepSession {
  id: string;
  date: string; // sleep "for" date
  source: DataSource;
  start_time: string;
  end_time: string;
  total_in_bed_seconds: number;
  total_asleep_seconds: number;
  rem_seconds: number;
  deep_seconds: number;
  light_seconds: number;
  awake_seconds: number;
  efficiency_pct: number; // 0-100
  performance_pct: number; // 0-100 (need vs got)
  consistency_pct: number; // 0-100
  disturbances: number;
}

export interface DailyStrain {
  date: string;
  strain: number; // 0-21
  avg_hr: number;
  max_hr: number;
  kilojoules: number;
}

export type WorkoutKind =
  | "easy_run"
  | "long_run"
  | "tempo_run"
  | "intervals_run"
  | "easy_ride"
  | "long_ride"
  | "tempo_ride"
  | "vo2_ride"
  | "threshold_ride"
  | "swim_endurance"
  | "swim_threshold"
  | "swim_technique"
  | "brick"
  | "strength"
  | "mobility"
  | "rest";

export interface PlannedWorkout {
  id: string;
  date: string;
  sport_type: SportType;
  kind: WorkoutKind;
  title: string;
  description: string;
  target_duration_seconds: number;
  target_distance_meters?: number;
  target_power_watts?: number;
  target_pace_seconds_per_km?: number;
  target_hr_zone?: 1 | 2 | 3 | 4 | 5;
  status: "scheduled" | "completed" | "missed" | "moved";
  completed_activity_id?: string;
}

export interface TrainingBlock {
  id: string;
  name: string;
  phase: "base" | "build" | "peak" | "taper" | "recovery";
  start_date: string;
  end_date: string;
  weekly_volume_hours: number;
  primary_event?: string;
}

export interface RaceGoal {
  id: string;
  name: string;
  date: string;
  distance: "sprint" | "olympic" | "70.3" | "140.6" | "marathon" | "half_marathon" | "custom";
  target_time_seconds?: number;
  priority: "A" | "B" | "C";
  notes?: string;
}

export type CoachRole = "user" | "assistant" | "system";

export interface CoachMessage {
  id: string;
  session_id: string;
  role: CoachRole;
  content: string;
  created_at: string;
  attachments?: Array<{
    kind: "activity" | "recovery" | "sleep" | "week" | "memory";
    ref_id: string;
    label: string;
  }>;
}

export interface CoachSession {
  id: string;
  title: string;
  created_at: string;
  updated_at: string;
  pinned?: boolean;
  preview?: string;
}

export interface CoachMemory {
  id: string;
  category:
    | "race_goal"
    | "phase"
    | "volume"
    | "constraint"
    | "preference"
    | "pacing"
    | "power"
    | "swim_note"
    | "bike_note"
    | "run_note"
    | "rule";
  title: string;
  body: string;
  pinned?: boolean;
  updated_at: string;
}

export interface CoachInsight {
  id: string;
  scope: "today" | "week" | "block";
  severity: "info" | "watch" | "warn";
  title: string;
  body: string;
  emitted_at: string;
}

export interface SourceAccount {
  id: string;
  source: DataSource;
  connected: boolean;
  connected_at?: string;
  last_sync_at?: string;
  last_sync_status?: "ok" | "warning" | "error";
  last_sync_message?: string;
  scope?: string[];
}

export interface AthleteProfile {
  display_name: string;
  units: "metric" | "imperial";
  ftp_watts?: number;
  threshold_hr?: number;
  max_hr?: number;
  resting_hr_baseline?: number;
  threshold_pace_seconds_per_km?: number;
  swim_css_seconds_per_100m?: number;
}
