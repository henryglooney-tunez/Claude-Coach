import * as React from "react";
import { cn } from "@/lib/utils";

interface ZoneBarProps {
  zones: Record<"z1" | "z2" | "z3" | "z4" | "z5", number>; // seconds
  className?: string;
  showLabels?: boolean;
}

const ZONE_TONES: Record<string, string> = {
  z1: "oklch(0.65 0.10 220)",
  z2: "oklch(0.75 0.18 145)",
  z3: "oklch(0.82 0.18 90)",
  z4: "oklch(0.75 0.20 38)",
  z5: "oklch(0.65 0.22 22)",
};

const ZONE_LABELS = ["Z1", "Z2", "Z3", "Z4", "Z5"];

export function ZoneBar({ zones, className, showLabels = true }: ZoneBarProps) {
  const total = Object.values(zones).reduce((a, b) => a + b, 0);
  if (total === 0) return null;

  return (
    <div className={cn("space-y-1.5", className)}>
      <div className="flex h-2 w-full overflow-hidden rounded-full border border-[var(--hairline-soft)]">
        {(["z1", "z2", "z3", "z4", "z5"] as const).map((z) => {
          const pct = (zones[z] / total) * 100;
          if (pct === 0) return null;
          return (
            <div
              key={z}
              style={{ width: `${pct}%`, background: ZONE_TONES[z] }}
              title={`${ZONE_LABELS[Number(z[1]) - 1]}: ${pct.toFixed(0)}%`}
            />
          );
        })}
      </div>
      {showLabels && (
        <div className="flex items-center justify-between text-[10px] text-[var(--fg-muted)] num">
          {(["z1", "z2", "z3", "z4", "z5"] as const).map((z, i) => (
            <span key={z} className="flex items-center gap-1">
              <span
                className="size-1.5 rounded-full"
                style={{ background: ZONE_TONES[z] }}
              />
              {ZONE_LABELS[i]}{" "}
              <span className="text-[var(--fg-faint)]">
                {((zones[z] / total) * 100).toFixed(0)}%
              </span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
