"use client";

import * as React from "react";
import Link from "next/link";
import { AlertCircle, Eye, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { CoachInsight } from "@/lib/types";

interface Props {
  insights: CoachInsight[];
}

const SEVERITY: Record<
  CoachInsight["severity"],
  { tone: "phosphor" | "solar" | "crimson"; Icon: React.ComponentType<{ className?: string }> }
> = {
  info: { tone: "phosphor", Icon: Sparkles },
  watch: { tone: "solar", Icon: Eye },
  warn: { tone: "crimson", Icon: AlertCircle },
};

export function InsightsCard({ insights }: Props) {
  return (
    <div className="surface-card col-span-12 lg:col-span-12">
      <div className="px-5 pt-5 pb-3 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-1.5">
            <Sparkles className="size-3 text-[var(--ember-bright)]" />
            <span className="text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
              coach insights
            </span>
          </div>
          <h3 className="text-[18px] font-semibold tracking-tight mt-1">
            What your data is telling me
          </h3>
        </div>
        <Button asChild variant="secondary" size="sm">
          <Link href="/coach">Open coach</Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[var(--hairline-soft)] border-t border-[var(--hairline-soft)]">
        {insights.map((i) => {
          const { tone, Icon } = SEVERITY[i.severity];
          return (
            <div
              key={i.id}
              className="bg-[var(--bg-raised)] p-5 flex flex-col gap-2 hover:bg-[var(--bg-elevated)] transition-colors"
            >
              <div className="flex items-center gap-2">
                <Badge tone={tone}>
                  <Icon className="size-3" />
                  {i.scope}
                </Badge>
                <span className="text-[10px] text-[var(--fg-faint)] num ml-auto">
                  {new Date(i.emitted_at).toLocaleString(undefined, {
                    weekday: "short",
                    hour: "numeric",
                    minute: "2-digit",
                  })}
                </span>
              </div>
              <h4 className="text-[14px] font-medium text-[var(--fg-primary)] leading-snug">
                {i.title}
              </h4>
              <p className="text-[12px] text-[var(--fg-muted)] leading-snug">{i.body}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
