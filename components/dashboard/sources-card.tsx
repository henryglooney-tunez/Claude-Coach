"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import type { SourceAccount } from "@/lib/types";
import { formatDistanceToNow } from "date-fns";

const SOURCE_LABEL: Record<string, string> = {
  whoop: "WHOOP",
  strava: "Strava",
  garmin: "Garmin",
  manual: "Manual",
};

const SOURCE_TONE: Record<string, string> = {
  whoop: "var(--phosphor)",
  strava: "var(--ember-bright)",
  garmin: "var(--arc-bright)",
  manual: "var(--fg-secondary)",
};

interface Props {
  accounts: SourceAccount[];
}

export function SourcesCard({ accounts }: Props) {
  return (
    <div className="surface-card col-span-12 lg:col-span-7">
      <div className="px-5 pt-5 pb-3 flex items-start justify-between">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--fg-muted)]">
            sources
          </div>
          <h3 className="text-[18px] font-semibold tracking-tight mt-1">Sync health</h3>
        </div>
        <Link
          href="/sources"
          className="text-[11px] text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
        >
          Manage →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[var(--hairline-soft)] border-t border-[var(--hairline-soft)]">
        {accounts.map((a) => {
          const StatusIcon =
            a.last_sync_status === "ok"
              ? CheckCircle2
              : a.last_sync_status === "warning"
              ? AlertTriangle
              : XCircle;
          const statusColor =
            a.last_sync_status === "ok"
              ? "var(--phosphor)"
              : a.last_sync_status === "warning"
              ? "var(--solar)"
              : "var(--crimson)";

          return (
            <div key={a.id} className="bg-[var(--bg-raised)] p-4">
              <div className="flex items-center gap-2">
                <span
                  className="size-2 rounded-full"
                  style={{ background: SOURCE_TONE[a.source] }}
                />
                <span className="text-[12px] font-medium text-[var(--fg-primary)]">
                  {SOURCE_LABEL[a.source]}
                </span>
                <StatusIcon
                  className="size-3.5 ml-auto"
                  style={{ color: statusColor }}
                />
              </div>
              <div className="mt-3 text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                {a.connected ? "Last sync" : "Not connected"}
              </div>
              <div className="num text-[12px] text-[var(--fg-primary)] mt-0.5">
                {a.last_sync_at
                  ? formatDistanceToNow(new Date(a.last_sync_at), { addSuffix: true })
                  : "—"}
              </div>
              {a.last_sync_message && (
                <p className="text-[10px] text-[var(--fg-faint)] mt-1.5 line-clamp-2">
                  {a.last_sync_message}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
