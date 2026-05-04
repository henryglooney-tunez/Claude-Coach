import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDuration(seconds: number) {
  if (!seconds && seconds !== 0) return "—";
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function formatPace(secondsPerKm: number, units: "metric" | "imperial" = "metric") {
  if (!secondsPerKm) return "—";
  const target = units === "imperial" ? secondsPerKm * 1.609 : secondsPerKm;
  const m = Math.floor(target / 60);
  const s = Math.floor(target % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function formatDistance(meters: number, units: "metric" | "imperial" = "metric") {
  if (units === "imperial") {
    const miles = meters / 1609.34;
    return miles >= 10 ? miles.toFixed(1) : miles.toFixed(2);
  }
  const km = meters / 1000;
  return km >= 10 ? km.toFixed(1) : km.toFixed(2);
}

export function distanceUnit(units: "metric" | "imperial" = "metric") {
  return units === "imperial" ? "mi" : "km";
}

export function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function relativeDay(date: Date | string) {
  const d = typeof date === "string" ? new Date(date) : date;
  const now = new Date();
  const diffMs = d.getTime() - now.setHours(0, 0, 0, 0);
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return "Today";
  if (diffDays === -1) return "Yesterday";
  if (diffDays === 1) return "Tomorrow";
  if (diffDays < 0 && diffDays >= -6) return `${Math.abs(diffDays)}d ago`;
  if (diffDays > 0 && diffDays <= 6) return `In ${diffDays}d`;
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

/** Recovery palette: <34% red, 34-67% amber, ≥67% green. */
export function recoveryTone(pct: number): "red" | "amber" | "green" {
  if (pct >= 67) return "green";
  if (pct >= 34) return "amber";
  return "red";
}

export function recoveryColor(pct: number) {
  const tone = recoveryTone(pct);
  if (tone === "green") return "var(--phosphor)";
  if (tone === "amber") return "var(--solar)";
  return "var(--crimson)";
}

/** Strain palette: 0-9.9 cool, 10-13.9 mid, 14-17.9 high, 18+ all-out */
export function strainTone(strain: number): "cool" | "mid" | "high" | "max" {
  if (strain >= 18) return "max";
  if (strain >= 14) return "high";
  if (strain >= 10) return "mid";
  return "cool";
}
