"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Copy,
  MoreHorizontal,
  Paperclip,
  Pin,
  Plus,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type {
  CoachInsight,
  CoachMemory,
  CoachMessage,
  CoachSession,
} from "@/lib/types";

interface ContextSnapshot {
  recovery: number;
  hrv: number;
  rhr: number;
  block: string;
  phase: string;
  race?: string;
  daysToRace: number | null;
}

interface Props {
  sessions: CoachSession[];
  messages: CoachMessage[];
  memory: CoachMemory[];
  insights: CoachInsight[];
  context: ContextSnapshot;
}

const SUGGESTED = [
  "Should I push today or back off?",
  "Build my next 7 days for half Ironman prep",
  "How is my recovery affecting bike quality?",
  "Compare my planned vs actual training load",
  "What should my race-pace brick look like?",
  "Use my last 14 days and suggest this weekend's long session",
];

export function CoachWorkspace({
  sessions,
  messages,
  memory,
  insights,
  context,
}: Props) {
  const [activeId, setActiveId] = React.useState(sessions[0].id);
  const [draft, setDraft] = React.useState("");
  const threadMessages = messages.filter((m) => m.session_id === activeId);
  const activeSession = sessions.find((s) => s.id === activeId)!;

  return (
    <div className="grid grid-cols-12 gap-5 h-[calc(100vh-180px)] min-h-[640px]">
      {/* Sessions */}
      <aside className="hidden md:flex col-span-3 surface-card flex-col overflow-hidden">
        <div className="px-4 py-3 border-b border-[var(--hairline-soft)] flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--fg-muted)]">
            sessions
          </span>
          <Button variant="ghost" size="icon-sm" title="New session">
            <Plus className="size-3.5" />
          </Button>
        </div>
        <div className="flex-1 overflow-y-auto">
          {sessions.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveId(s.id)}
              className={cn(
                "w-full text-left px-4 py-3 border-b border-[var(--hairline-soft)] hover:bg-[var(--bg-elevated)] transition-colors",
                activeId === s.id && "bg-[var(--bg-elevated)]"
              )}
            >
              <div className="flex items-center gap-1.5 mb-1">
                {s.pinned && (
                  <Pin className="size-2.5 text-[var(--ember-bright)]" fill="currentColor" />
                )}
                <span className="text-[12px] font-medium text-[var(--fg-primary)] truncate flex-1">
                  {s.title}
                </span>
              </div>
              {s.preview && (
                <p className="text-[11px] text-[var(--fg-muted)] line-clamp-2 leading-snug">
                  {s.preview}
                </p>
              )}
              <div className="text-[10px] text-[var(--fg-faint)] num mt-1">
                {new Date(s.updated_at).toLocaleString(undefined, {
                  month: "short",
                  day: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                })}
              </div>
            </button>
          ))}
        </div>
      </aside>

      {/* Thread */}
      <main className="col-span-12 md:col-span-6 surface-card flex flex-col overflow-hidden">
        <div className="px-5 py-3 border-b border-[var(--hairline-soft)] flex items-center justify-between">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="grid place-items-center size-6 rounded-md bg-gradient-to-br from-[var(--ember)] to-[var(--ember-deep)]">
                <Sparkles className="size-3 text-[oklch(0.13_0.01_260)]" />
              </span>
              <span className="text-[13px] font-semibold text-[var(--fg-primary)] truncate">
                {activeSession.title}
              </span>
            </div>
            <div className="text-[10px] text-[var(--fg-muted)] num mt-0.5 ml-8">
              {threadMessages.length} messages · context loaded
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon-sm" title="Regenerate">
              <RefreshCw className="size-3.5" />
            </Button>
            <Button variant="ghost" size="icon-sm" title="More">
              <MoreHorizontal className="size-3.5" />
            </Button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          {threadMessages.map((m, i) => (
            <Message key={m.id} message={m} index={i} />
          ))}
        </div>

        {/* Composer */}
        <div className="border-t border-[var(--hairline-soft)] p-4">
          <div className="flex flex-wrap gap-1.5 mb-3">
            {SUGGESTED.slice(0, 4).map((s) => (
              <button
                key={s}
                onClick={() => setDraft(s)}
                className="text-[11px] rounded-full px-2.5 py-1 bg-[var(--bg-elevated)] border border-[var(--hairline)] text-[var(--fg-secondary)] hover:border-[var(--hairline-glow)] hover:text-[var(--fg-primary)] transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
          <div className="rounded-[14px] border border-[var(--hairline)] bg-[var(--bg-inset)] focus-within:border-[var(--hairline-glow)] transition-colors">
            <textarea
              rows={3}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ask about today, this week, your last ride, your race plan…"
              className="w-full resize-none bg-transparent px-4 pt-3 text-[13px] text-[var(--fg-primary)] placeholder:text-[var(--fg-faint)] outline-none"
            />
            <div className="flex items-center justify-between px-3 pb-2 pt-1">
              <Button variant="ghost" size="icon-sm" title="Attach context">
                <Paperclip className="size-3.5" />
              </Button>
              <div className="flex items-center gap-2 text-[10px] text-[var(--fg-faint)]">
                <span>Attach: today, this week, last ride, memory</span>
                <Button
                  variant="primary"
                  size="sm"
                  disabled={!draft.trim()}
                  className="h-7 px-3 rounded-full text-[11px]"
                >
                  Send <ArrowUpRight className="size-3" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Context panel */}
      <aside className="hidden lg:flex col-span-3 flex-col gap-4 overflow-y-auto">
        <ContextCard context={context} />

        <div className="surface-card overflow-hidden">
          <div className="px-4 py-3 border-b border-[var(--hairline-soft)] flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--fg-muted)]">
              pinned memory
            </span>
            <span className="text-[10px] text-[var(--fg-faint)] num">
              {memory.filter((m) => m.pinned).length}
            </span>
          </div>
          <div className="divide-y divide-[var(--hairline-soft)]">
            {memory.filter((m) => m.pinned).map((m) => (
              <div key={m.id} className="px-4 py-3">
                <div className="flex items-center gap-1.5 mb-1">
                  <Pin
                    className="size-2.5 text-[var(--ember-bright)]"
                    fill="currentColor"
                  />
                  <span className="text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                    {m.category.replace("_", " ")}
                  </span>
                </div>
                <div className="text-[12px] font-medium text-[var(--fg-primary)] leading-snug">
                  {m.title}
                </div>
                <p className="text-[11px] text-[var(--fg-muted)] mt-1 leading-snug">
                  {m.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-card overflow-hidden">
          <div className="px-4 py-3 border-b border-[var(--hairline-soft)]">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--fg-muted)]">
              insights from your data
            </span>
          </div>
          <div className="divide-y divide-[var(--hairline-soft)]">
            {insights.map((i) => (
              <div key={i.id} className="px-4 py-3">
                <Badge tone={i.severity === "info" ? "phosphor" : i.severity === "watch" ? "solar" : "crimson"}>
                  {i.scope}
                </Badge>
                <div className="text-[12px] font-medium text-[var(--fg-primary)] mt-2 leading-snug">
                  {i.title}
                </div>
                <p className="text-[11px] text-[var(--fg-muted)] mt-1 leading-snug">
                  {i.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}

function Message({ message, index }: { message: CoachMessage; index: number }) {
  const isUser = message.role === "user";
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, delay: index * 0.02, ease: [0.16, 1, 0.3, 1] }}
      className={cn("flex gap-3", isUser && "flex-row-reverse")}
    >
      <div
        className={cn(
          "shrink-0 size-7 rounded-md grid place-items-center text-[11px] font-semibold",
          isUser
            ? "bg-[var(--bg-elevated)] border border-[var(--hairline-glow)] text-[var(--fg-primary)]"
            : "bg-gradient-to-br from-[var(--ember)] to-[var(--ember-deep)] text-[oklch(0.13_0.01_260)]"
        )}
      >
        {isUser ? "H" : <Sparkles className="size-3.5" />}
      </div>
      <div
        className={cn(
          "rounded-[14px] px-4 py-3 max-w-[80%] text-[13px] leading-relaxed",
          isUser
            ? "bg-[var(--bg-elevated)] border border-[var(--hairline)] text-[var(--fg-primary)]"
            : "bg-[var(--bg-inset)] border border-[var(--hairline-soft)] text-[var(--fg-primary)]"
        )}
      >
        <Markdown content={message.content} />
        {message.attachments && message.attachments.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-[var(--hairline-soft)]">
            {message.attachments.map((a, i) => (
              <Badge key={i} tone="default">
                <Paperclip className="size-2.5" />
                {a.label}
              </Badge>
            ))}
          </div>
        )}
        {!isUser && (
          <div className="flex items-center gap-1 mt-2 -mb-1 -ml-1">
            <Button variant="ghost" size="icon-sm" title="Copy">
              <Copy className="size-3" />
            </Button>
            <Button variant="ghost" size="icon-sm" title="Regenerate">
              <RefreshCw className="size-3" />
            </Button>
            <span className="text-[10px] text-[var(--fg-faint)] num ml-1">
              {new Date(message.created_at).toLocaleTimeString(undefined, {
                hour: "numeric",
                minute: "2-digit",
              })}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function ContextCard({ context }: { context: ContextSnapshot }) {
  return (
    <div className="surface-card p-4 relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(60% 80% at 100% 0%, oklch(0.82 0.22 145 / 0.4), transparent 60%)",
        }}
      />
      <div className="relative">
        <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--fg-muted)]">
          context loaded
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Mini label="Recovery" value={`${context.recovery}%`} tone="phosphor" />
          <Mini label="HRV" value={`${context.hrv}ms`} />
          <Mini label="RHR" value={`${context.rhr} bpm`} />
          <Mini label="Phase" value={context.phase} small />
        </div>
        <div className="mt-3 rounded-md bg-[var(--bg-inset)] border border-[var(--hairline-soft)] p-2.5">
          <div className="text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
            current block
          </div>
          <div className="text-[12px] text-[var(--fg-primary)] mt-0.5">{context.block}</div>
        </div>
        {context.race && (
          <div className="mt-2 rounded-md bg-[oklch(0.72_0.20_38_/_0.08)] border border-[oklch(0.72_0.20_38_/_0.4)] p-2.5">
            <div className="text-[10px] uppercase tracking-wider text-[var(--ember-bright)]">
              A-race
            </div>
            <div className="text-[12px] text-[var(--fg-primary)] mt-0.5">{context.race}</div>
            <div className="text-[10px] text-[var(--fg-muted)] num mt-0.5">
              {context.daysToRace} days
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Mini({
  label,
  value,
  tone,
  small,
}: {
  label: string;
  value: string;
  tone?: "phosphor" | "ember" | "arc";
  small?: boolean;
}) {
  const c =
    tone === "phosphor"
      ? "text-[var(--phosphor-bright)]"
      : tone === "ember"
      ? "text-[var(--ember-bright)]"
      : tone === "arc"
      ? "text-[var(--arc-bright)]"
      : "text-[var(--fg-primary)]";
  return (
    <div className="rounded-md bg-[var(--bg-inset)] border border-[var(--hairline-soft)] px-2.5 py-2">
      <div className="text-[9px] uppercase tracking-wider text-[var(--fg-muted)]">
        {label}
      </div>
      <div className={cn("num-display mt-0.5", small ? "text-[12px]" : "text-[16px]", c)}>
        {value}
      </div>
    </div>
  );
}

/**
 * Tiny markdown rendering — bold + bullet lists are all the coach actually
 * uses today. Replaced with a real parser when the LLM ships in Phase 5.
 */
function Markdown({ content }: { content: string }) {
  const blocks: React.ReactNode[] = [];
  const lines = content.split("\n");
  let listBuf: string[] = [];

  const flushList = () => {
    if (listBuf.length) {
      blocks.push(
        <ul key={blocks.length} className="list-none my-2 space-y-1.5">
          {listBuf.map((l, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 size-1 rounded-full bg-[var(--ember)] shrink-0" />
              <span dangerouslySetInnerHTML={{ __html: bold(l) }} />
            </li>
          ))}
        </ul>
      );
      listBuf = [];
    }
  };

  lines.forEach((line, i) => {
    if (/^[-*]\s+/.test(line)) {
      listBuf.push(line.replace(/^[-*]\s+/, ""));
    } else if (line.trim() === "") {
      flushList();
    } else {
      flushList();
      blocks.push(
        <p key={i} className="my-1.5" dangerouslySetInnerHTML={{ __html: bold(line) }} />
      );
    }
  });
  flushList();
  return <div className="prose-coach">{blocks}</div>;
}

function bold(s: string) {
  return s
    .replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-[var(--fg-primary)]">$1</strong>')
    .replace(/`([^`]+)`/g, '<code class="num text-[var(--ember-bright)] bg-[var(--bg-inset)] px-1 rounded">$1</code>');
}
