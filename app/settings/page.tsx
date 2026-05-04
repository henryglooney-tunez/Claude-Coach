"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Topbar } from "@/components/shell/topbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Pin, Plus, Trash2 } from "lucide-react";
import { ATHLETE, COACH_MEMORY, RACE_GOALS } from "@/lib/mock-data";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();

  return (
    <>
      <Topbar
        title="Settings"
        subtitle="Athlete profile, coaching memory, and how the app should behave."
      />

      <div className="px-6 lg:px-10 py-6 lg:py-8 space-y-5">
        <div className="grid grid-cols-12 gap-5">
          {/* Athlete profile */}
          <Card className="col-span-12 lg:col-span-6">
            <CardHeader>
              <CardTitle>Athlete profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Field label="Display name" defaultValue={ATHLETE.display_name} />
              <div className="grid grid-cols-2 gap-3">
                <Field label="FTP" defaultValue={String(ATHLETE.ftp_watts ?? "")} unit="W" />
                <Field
                  label="Threshold HR"
                  defaultValue={String(ATHLETE.threshold_hr ?? "")}
                  unit="bpm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field
                  label="Max HR"
                  defaultValue={String(ATHLETE.max_hr ?? "")}
                  unit="bpm"
                />
                <Field
                  label="RHR baseline"
                  defaultValue={String(ATHLETE.resting_hr_baseline ?? "")}
                  unit="bpm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field
                  label="Threshold pace"
                  defaultValue={fmtPace(ATHLETE.threshold_pace_seconds_per_km)}
                  unit="/km"
                />
                <Field
                  label="Swim CSS"
                  defaultValue={fmtPace(ATHLETE.swim_css_seconds_per_100m)}
                  unit="/100m"
                />
              </div>
            </CardContent>
          </Card>

          {/* App preferences */}
          <Card className="col-span-12 lg:col-span-6">
            <CardHeader>
              <CardTitle>App preferences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Toggle
                label="Theme"
                description="Dark for race telemetry. Light for daytime review."
                options={[
                  { value: "dark", label: "Dark" },
                  { value: "light", label: "Light" },
                  { value: "system", label: "System" },
                ]}
                value={theme ?? "dark"}
                onChange={setTheme}
              />
              <Toggle
                label="Units"
                description="Used across distance and pace formatting."
                options={[
                  { value: "imperial", label: "Imperial" },
                  { value: "metric", label: "Metric" },
                ]}
                value={ATHLETE.units}
                onChange={() => {}}
              />
              <Toggle
                label="Sync cadence"
                description="How often connectors poll for new data."
                options={[
                  { value: "live", label: "Live (webhook)" },
                  { value: "15m", label: "15 min" },
                  { value: "1h", label: "1 hour" },
                ]}
                value="live"
                onChange={() => {}}
              />
            </CardContent>
          </Card>

          {/* Race goals */}
          <Card className="col-span-12">
            <CardHeader>
              <CardTitle>Race goals</CardTitle>
              <Button variant="primary" size="sm">
                <Plus className="size-3.5" /> Add race
              </Button>
            </CardHeader>
            <CardContent className="space-y-2">
              {RACE_GOALS.map((r) => (
                <div
                  key={r.id}
                  className="rounded-md border border-[var(--hairline-soft)] bg-[var(--bg-inset)] p-4 flex items-start gap-4"
                >
                  <div className="grid place-items-center size-12 rounded-md bg-[var(--bg-elevated)] border border-[var(--hairline)]">
                    <span className="text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                      {new Date(r.date).toLocaleDateString(undefined, { month: "short" })}
                    </span>
                    <span className="num text-[18px] -mt-1 text-[var(--fg-primary)]">
                      {new Date(r.date).getDate()}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[14px] font-medium text-[var(--fg-primary)]">
                        {r.name}
                      </span>
                      <Badge tone={r.priority === "A" ? "ember" : "default"}>
                        {r.priority}-race
                      </Badge>
                      <Badge tone="default">{r.distance}</Badge>
                    </div>
                    {r.notes && (
                      <p className="text-[11px] text-[var(--fg-muted)] mt-1 leading-snug">
                        {r.notes}
                      </p>
                    )}
                  </div>
                  <Button variant="ghost" size="icon-sm" title="Remove">
                    <Trash2 className="size-3.5" />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Coach memory */}
          <Card className="col-span-12">
            <CardHeader>
              <CardTitle>Coach memory</CardTitle>
              <Button variant="primary" size="sm">
                <Plus className="size-3.5" /> Add fact
              </Button>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {COACH_MEMORY.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-md border border-[var(--hairline-soft)] bg-[var(--bg-inset)] p-3 group"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      {m.pinned && (
                        <Pin
                          className="size-2.5 text-[var(--ember-bright)]"
                          fill="currentColor"
                        />
                      )}
                      <Badge tone="default">{m.category.replace("_", " ")}</Badge>
                      <span className="text-[10px] text-[var(--fg-faint)] num ml-auto">
                        {new Date(m.updated_at).toLocaleDateString(undefined, {
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                    <div className="text-[13px] font-medium text-[var(--fg-primary)] leading-snug">
                      {m.title}
                    </div>
                    <p className="text-[12px] text-[var(--fg-muted)] mt-1 leading-snug">
                      {m.body}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}

function Field({
  label,
  defaultValue,
  unit,
}: {
  label: string;
  defaultValue: string;
  unit?: string;
}) {
  return (
    <div>
      <label className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--fg-muted)]">
        {label}
      </label>
      <div className="relative mt-1">
        <Input defaultValue={defaultValue} className="num" />
        {unit && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-[var(--fg-muted)] num pointer-events-none">
            {unit}
          </span>
        )}
      </div>
    </div>
  );
}

function Toggle({
  label,
  description,
  options,
  value,
  onChange,
}: {
  label: string;
  description?: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[12px] font-medium text-[var(--fg-primary)]">{label}</div>
          {description && (
            <div className="text-[11px] text-[var(--fg-muted)] mt-0.5 leading-snug">
              {description}
            </div>
          )}
        </div>
        <div className="inline-flex rounded-full border border-[var(--hairline)] bg-[var(--bg-inset)] p-0.5">
          {options.map((o) => (
            <button
              key={o.value}
              onClick={() => onChange(o.value)}
              className={
                "text-[11px] font-medium px-3 py-1 rounded-full transition-colors " +
                (value === o.value
                  ? "bg-[var(--bg-elevated)] text-[var(--fg-primary)] shadow-[0_0_0_1px_var(--hairline-glow)]"
                  : "text-[var(--fg-muted)] hover:text-[var(--fg-primary)]")
              }
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function fmtPace(seconds?: number) {
  if (!seconds) return "—";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}
