"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  CalendarDays,
  Compass,
  Gauge,
  Heart,
  type LucideIcon,
  MessageCircle,
  Moon,
  Plug2,
  Settings2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ATHLETE, RACE_GOALS, TRAINING_BLOCKS } from "@/lib/mock-data";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  hint?: string;
}

const NAV: NavItem[] = [
  { href: "/", label: "Dashboard", icon: Gauge, hint: "Today's command view" },
  { href: "/activities", label: "Activities", icon: Activity, hint: "Workouts & sessions" },
  { href: "/recovery", label: "Recovery", icon: Heart, hint: "HRV, RHR, strain" },
  { href: "/sleep", label: "Sleep", icon: Moon, hint: "Performance & debt" },
  { href: "/plan", label: "Training Plan", icon: CalendarDays, hint: "This week & next" },
  { href: "/coach", label: "Coach", icon: MessageCircle, hint: "Your AI training partner" },
  { href: "/sources", label: "Sources", icon: Plug2, hint: "Connectors & sync" },
  { href: "/settings", label: "Settings", icon: Settings2 },
];

export function Sidebar() {
  const pathname = usePathname();
  const aRace = RACE_GOALS.find((r) => r.priority === "A");
  const block = TRAINING_BLOCKS[0];

  const daysToRace = aRace
    ? Math.max(0, Math.ceil((new Date(aRace.date).getTime() - Date.now()) / (24 * 3600 * 1000)))
    : null;

  return (
    <aside
      className={cn(
        "hidden lg:flex w-[252px] shrink-0 flex-col gap-1.5",
        "border-r border-[var(--hairline)] bg-[var(--bg-base)]/70 backdrop-blur-xl",
        "h-screen sticky top-0 z-30",
        "px-3 py-4"
      )}
    >
      {/* Brand */}
      <Link href="/" className="group flex items-center gap-2.5 px-2.5 py-2 mb-2">
        <BrandMark />
        <div className="flex flex-col leading-tight">
          <span className="text-[15px] font-semibold tracking-tight text-[var(--fg-primary)]">
            Claude Coach
          </span>
          <span className="text-[10px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
            performance OS
          </span>
        </div>
      </Link>

      {/* Race countdown card */}
      {aRace && (
        <div className="mx-2 mb-3 rounded-[14px] border border-[var(--hairline)] bg-[var(--bg-inset)] p-3 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-30 pointer-events-none"
            style={{
              background:
                "radial-gradient(60% 80% at 100% 0%, oklch(0.72 0.20 38 / 0.4), transparent 65%)",
            }}
          />
          <div className="relative">
            <div className="flex items-center gap-1.5">
              <Compass className="size-3 text-[var(--ember-bright)]" strokeWidth={2.2} />
              <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--ember-bright)]">
                A-Race
              </span>
            </div>
            <div className="mt-1.5 text-[13px] font-medium text-[var(--fg-primary)] truncate">
              {aRace.name}
            </div>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="num-display text-2xl text-[var(--fg-primary)]">{daysToRace}</span>
              <span className="text-[11px] text-[var(--fg-muted)]">days</span>
            </div>
            <div className="mt-2 text-[10px] uppercase tracking-wider text-[var(--fg-faint)]">
              {block.name}
            </div>
          </div>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 flex flex-col gap-0.5">
        {NAV.map((item) => {
          const active =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 rounded-[10px] px-3 py-2 text-[13px] font-medium",
                "transition-all duration-200",
                active
                  ? "bg-[var(--bg-elevated)] text-[var(--fg-primary)]"
                  : "text-[var(--fg-muted)] hover:bg-[var(--bg-raised)] hover:text-[var(--fg-primary)]"
              )}
            >
              {active && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[2.5px] rounded-r-full bg-[var(--ember)] shadow-[0_0_8px_oklch(0.72_0.20_38_/_0.6)]" />
              )}
              <Icon
                className={cn(
                  "size-[16px] shrink-0 transition-colors",
                  active ? "text-[var(--ember-bright)]" : "text-[var(--fg-muted)] group-hover:text-[var(--fg-secondary)]"
                )}
                strokeWidth={2}
              />
              <span className="flex-1 truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Athlete chip */}
      <div className="mx-2 rounded-[12px] border border-[var(--hairline)] bg-[var(--bg-raised)] p-2.5">
        <div className="flex items-center gap-2.5">
          <div className="size-8 rounded-full bg-[var(--bg-elevated)] border border-[var(--hairline-glow)] grid place-items-center text-[12px] font-semibold text-[var(--fg-primary)]">
            {ATHLETE.display_name.slice(0, 1).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[12px] font-medium text-[var(--fg-primary)] truncate">
              {ATHLETE.display_name}
            </div>
            <div className="text-[10px] text-[var(--fg-muted)] flex items-center gap-1">
              <span className="size-1.5 rounded-full bg-[var(--phosphor)] live-dot" />
              live
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

function BrandMark() {
  return (
    <span className="relative grid place-items-center size-9 rounded-[10px] bg-[var(--bg-elevated)] border border-[var(--hairline-glow)] overflow-hidden">
      <span
        className="absolute inset-0 opacity-80"
        style={{
          background:
            "conic-gradient(from 220deg at 50% 50%, oklch(0.72 0.20 38) 0deg, oklch(0.85 0.18 90) 90deg, oklch(0.82 0.22 145) 180deg, oklch(0.78 0.15 220) 270deg, oklch(0.72 0.20 38) 360deg)",
          mask: "radial-gradient(closest-side, transparent 38%, black 40%)",
          WebkitMask: "radial-gradient(closest-side, transparent 38%, black 40%)",
        }}
      />
      <span className="relative size-2 rounded-full bg-[var(--fg-primary)]" />
    </span>
  );
}
