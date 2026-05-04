"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Bell, Moon, Search, Sun, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface TopbarProps {
  title: string;
  subtitle?: string;
  rightSlot?: React.ReactNode;
}

/**
 * Page-level topbar. Appears above the page body, not the global frame.
 * Pages render this so each can have a custom right-side action set.
 */
export function Topbar({ title, subtitle, rightSlot }: TopbarProps) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  const current = mounted ? (theme === "system" ? resolvedTheme : theme) : "dark";
  const next = current === "dark" ? "light" : "dark";

  return (
    <div
      className={cn(
        "sticky top-0 z-20 flex flex-col gap-3 border-b border-[var(--hairline)]",
        "bg-[var(--bg-base)]/80 backdrop-blur-xl px-6 lg:px-10 py-4 lg:py-5"
      )}
    >
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="size-1.5 rounded-full bg-[var(--phosphor)] live-dot" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)]">
              {new Date().toLocaleDateString(undefined, {
                weekday: "long",
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>
          <h1 className="text-[28px] lg:text-[32px] font-semibold tracking-tight text-[var(--fg-primary)] leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-[14px] text-[var(--fg-secondary)] mt-1 max-w-[68ch]">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          {rightSlot}
          <SearchInline />
          <Button variant="ghost" size="icon" aria-label="Sync" title="Sync sources">
            <RefreshCw className="size-4" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Notifications">
            <Bell className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle theme"
            onClick={() => setTheme(next)}
          >
            {current === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </Button>
        </div>
      </div>
    </div>
  );
}

function SearchInline() {
  return (
    <div className="hidden md:flex items-center h-9 px-3 gap-2 rounded-[10px] border border-[var(--hairline)] bg-[var(--bg-inset)] text-[12px] text-[var(--fg-muted)] focus-within:border-[var(--hairline-glow)]">
      <Search className="size-3.5" />
      <span>Search activities, sessions…</span>
      <kbd className="ml-2 rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 text-[10px] text-[var(--fg-faint)] num">
        ⌘K
      </kbd>
    </div>
  );
}
