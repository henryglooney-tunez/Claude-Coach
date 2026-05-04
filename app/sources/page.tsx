import { Topbar } from "@/components/shell/topbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  RefreshCw,
  XCircle,
} from "lucide-react";
import { SOURCE_ACCOUNTS } from "@/lib/mock-data";
import { formatDistanceToNow } from "date-fns";

const SOURCE_META: Record<
  string,
  { label: string; tone: string; description: string }
> = {
  whoop: {
    label: "WHOOP",
    tone: "var(--phosphor)",
    description: "Recovery, sleep, cycles, and workouts. OAuth via developer.whoop.com.",
  },
  strava: {
    label: "Strava",
    tone: "var(--ember-bright)",
    description: "Activities with power, cadence, HR, GPS, and zone streams.",
  },
  garmin: {
    label: "Garmin",
    tone: "var(--arc-bright)",
    description:
      "Connector abstraction in place. Health/Activity API integration ships in a later phase.",
  },
};

export default function SourcesPage() {
  return (
    <>
      <Topbar
        title="Sources"
        subtitle="Connect, monitor, and sync the wearables and platforms feeding your training memory."
        rightSlot={
          <Button variant="primary" size="sm">
            <RefreshCw className="size-3.5" /> Sync all
          </Button>
        }
      />

      <div className="px-6 lg:px-10 py-6 lg:py-8 space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {SOURCE_ACCOUNTS.map((a) => {
            const meta = SOURCE_META[a.source];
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
              <Card key={a.id}>
                <CardHeader>
                  <div className="flex items-center gap-2.5">
                    <span
                      className="grid place-items-center size-9 rounded-[10px] border border-[var(--hairline-glow)] bg-[var(--bg-elevated)]"
                      style={{ boxShadow: `inset 0 0 0 1px ${meta.tone}30` }}
                    >
                      <span
                        className="size-3 rounded-sm"
                        style={{ background: meta.tone }}
                      />
                    </span>
                    <div>
                      <CardTitle className="text-[14px] tracking-normal normal-case font-semibold text-[var(--fg-primary)]">
                        {meta.label}
                      </CardTitle>
                      <div className="flex items-center gap-1 mt-0.5">
                        <StatusIcon
                          className="size-3"
                          style={{ color: statusColor }}
                        />
                        <span
                          className="text-[10px] uppercase tracking-wider"
                          style={{ color: statusColor }}
                        >
                          {a.connected ? a.last_sync_status : "disconnected"}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-[12px] text-[var(--fg-muted)] leading-snug">
                    {meta.description}
                  </p>

                  {a.connected ? (
                    <>
                      <div className="rounded-md border border-[var(--hairline-soft)] bg-[var(--bg-inset)] p-3 space-y-2">
                        <Row
                          label="Connected"
                          value={
                            a.connected_at
                              ? new Date(a.connected_at).toLocaleDateString(undefined, {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                })
                              : "—"
                          }
                        />
                        <Row
                          label="Last sync"
                          value={
                            a.last_sync_at
                              ? formatDistanceToNow(new Date(a.last_sync_at), {
                                  addSuffix: true,
                                })
                              : "—"
                          }
                        />
                        {a.last_sync_message && (
                          <div className="text-[11px] text-[var(--fg-muted)] leading-snug pt-1 border-t border-[var(--hairline-soft)]">
                            {a.last_sync_message}
                          </div>
                        )}
                      </div>
                      {a.scope && (
                        <div className="flex flex-wrap gap-1">
                          {a.scope.map((s) => (
                            <Badge key={s} tone="default">
                              {s}
                            </Badge>
                          ))}
                        </div>
                      )}
                      <div className="flex gap-2">
                        <Button variant="secondary" size="sm" className="flex-1">
                          <RefreshCw className="size-3.5" />
                          Sync now
                        </Button>
                        <Button variant="ghost" size="sm">
                          Disconnect
                        </Button>
                      </div>
                    </>
                  ) : (
                    <Button variant="primary" size="sm" className="w-full">
                      Connect {meta.label} <ChevronRight className="size-3.5" />
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Sync log</CardTitle>
            <Badge tone="phosphor">Healthy</Badge>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {[
                { src: "whoop", at: "07:13", msg: "Cycle + sleep + recovery synced", ok: true },
                { src: "strava", at: "06:58", msg: "10 activities up to date", ok: true },
                { src: "whoop", at: "Yesterday 23:14", msg: "Workout webhook received", ok: true },
                { src: "strava", at: "Yesterday 17:02", msg: "Brick run synced (act-2)", ok: true },
                { src: "garmin", at: "—", msg: "Not connected. Connector ready.", ok: false },
              ].map((l, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 px-3 py-2 rounded-md border border-[var(--hairline-soft)] bg-[var(--bg-inset)]"
                >
                  <Badge tone={l.src === "whoop" ? "phosphor" : l.src === "strava" ? "ember" : "arc"}>
                    {l.src}
                  </Badge>
                  <span className="text-[12px] text-[var(--fg-primary)] flex-1">{l.msg}</span>
                  <span className="text-[10px] text-[var(--fg-muted)] num">{l.at}</span>
                  {l.ok ? (
                    <CheckCircle2 className="size-3.5 text-[var(--phosphor-bright)]" />
                  ) : (
                    <XCircle className="size-3.5 text-[var(--fg-faint)]" />
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
        {label}
      </span>
      <span className="text-[12px] num text-[var(--fg-primary)]">{value}</span>
    </div>
  );
}
