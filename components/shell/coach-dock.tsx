"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Maximize2, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { COACH_MEMORY, COACH_INSIGHTS, getRecoveryToday } from "@/lib/mock-data";

const SUGGESTED_CHIPS = [
  "Should I push today or back off?",
  "Build my next 7 days for half Ironman prep",
  "How is my recovery affecting bike quality?",
  "Compare my planned vs actual training load",
  "Use my last 14 days and suggest this weekend's long session",
];

/**
 * Persistent floating coach dock.
 *  - Closed: a slim pill at bottom-right with a single input.
 *  - Expanded: a tall panel with quick-context, suggestions, and a "Open coach" link.
 *  - Visible on every page except /coach (where the full workspace lives).
 *
 * In Phase 5, the input wires through to the LLM stream endpoint and writes to
 * coach_messages with session continuity.
 */
export function CoachDock() {
  const [open, setOpen] = React.useState(false);
  const [draft, setDraft] = React.useState("");
  const inputRef = React.useRef<HTMLTextAreaElement>(null);
  const today = getRecoveryToday();
  const latestInsight = COACH_INSIGHTS[0];

  // Keyboard: Cmd/Ctrl+J toggles
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "j") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  React.useEffect(() => {
    if (open) requestAnimationFrame(() => inputRef.current?.focus());
  }, [open]);

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      <div className="fixed bottom-5 right-5 z-50 pointer-events-none">
        <div className="pointer-events-auto">
          <AnimatePresence mode="wait">
            {open ? (
              <motion.div
                key="expanded"
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="w-[420px] max-w-[calc(100vw-32px)] rounded-[20px] border border-[var(--hairline-glow)] bg-[var(--bg-raised)] shadow-[var(--shadow-pop)] overflow-hidden"
              >
                <CoachDockExpanded
                  draft={draft}
                  setDraft={setDraft}
                  inputRef={inputRef}
                  today={today.recovery_score}
                  latestInsight={latestInsight}
                  onClose={() => setOpen(false)}
                />
              </motion.div>
            ) : (
              <motion.button
                key="closed"
                onClick={() => setOpen(true)}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className={cn(
                  "group flex items-center gap-3 h-12 pl-3 pr-4 rounded-full",
                  "border border-[var(--hairline-glow)] bg-[var(--bg-raised)]/80 backdrop-blur-xl",
                  "shadow-[0_8px_24px_-8px_rgba(0,0,0,0.4),0_0_0_1px_var(--hairline)_inset]",
                  "transition-all hover:shadow-[var(--glow-ember)]"
                )}
              >
                <span className="grid place-items-center size-7 rounded-full bg-gradient-to-br from-[var(--ember)] to-[var(--ember-deep)] text-[oklch(0.13_0.01_260)]">
                  <Sparkles className="size-3.5" strokeWidth={2.5} />
                </span>
                <span className="text-[13px] font-medium text-[var(--fg-primary)]">
                  Ask coach
                </span>
                <span className="text-[11px] text-[var(--fg-muted)] hidden md:inline">
                  about today, this week, or your race plan
                </span>
                <kbd className="hidden md:inline ml-2 rounded bg-[var(--bg-elevated)] border border-[var(--hairline)] px-1.5 py-0.5 text-[10px] text-[var(--fg-faint)] num">
                  ⌘J
                </kbd>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}

function CoachDockExpanded({
  draft,
  setDraft,
  inputRef,
  today,
  latestInsight,
  onClose,
}: {
  draft: string;
  setDraft: (s: string) => void;
  inputRef: React.RefObject<HTMLTextAreaElement | null>;
  today: number;
  latestInsight: { title: string; body: string } | undefined;
  onClose: () => void;
}) {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--hairline)]">
        <div className="flex items-center gap-2.5">
          <span className="grid place-items-center size-7 rounded-md bg-gradient-to-br from-[var(--ember)] to-[var(--ember-deep)] text-[oklch(0.13_0.01_260)]">
            <Sparkles className="size-3.5" strokeWidth={2.5} />
          </span>
          <div>
            <div className="text-[13px] font-semibold text-[var(--fg-primary)] leading-tight">
              Coach
            </div>
            <div className="text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)] leading-tight mt-0.5">
              context-aware · streaming
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button asChild variant="ghost" size="icon-sm" title="Open full coach">
            <Link href="/coach">
              <Maximize2 className="size-3.5" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon-sm" onClick={onClose} title="Close">
            <X className="size-3.5" />
          </Button>
        </div>
      </div>

      {/* Quick context */}
      <div className="grid grid-cols-2 gap-px bg-[var(--hairline)] border-b border-[var(--hairline)]">
        <div className="bg-[var(--bg-raised)] px-4 py-3">
          <div className="text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
            Today
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="num-display text-[22px] text-[var(--fg-primary)]">{today}</span>
            <span className="text-[11px] text-[var(--fg-muted)]">% recovery</span>
          </div>
        </div>
        <div className="bg-[var(--bg-raised)] px-4 py-3">
          <div className="text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
            Memory
          </div>
          <div className="text-[12px] text-[var(--fg-primary)] mt-1 truncate">
            {COACH_MEMORY.length} pinned facts loaded
          </div>
        </div>
      </div>

      {/* Insight */}
      {latestInsight && (
        <div className="px-4 py-3 border-b border-[var(--hairline)]">
          <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--phosphor-bright)] mb-1.5">
            Latest insight
          </div>
          <div className="text-[13px] text-[var(--fg-primary)] leading-snug">
            {latestInsight.title}
          </div>
          <div className="text-[12px] text-[var(--fg-muted)] mt-1 leading-snug">
            {latestInsight.body}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="px-4 py-3">
        <div className="relative rounded-[14px] border border-[var(--hairline)] bg-[var(--bg-inset)] focus-within:border-[var(--hairline-glow)] transition-colors">
          <textarea
            ref={inputRef}
            rows={3}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="What should I do today? Plan tomorrow's session, review my last ride…"
            className="w-full resize-none bg-transparent px-3.5 pt-3 pb-10 text-[13px] text-[var(--fg-primary)] placeholder:text-[var(--fg-faint)] outline-none"
          />
          <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
            <span className="text-[10px] text-[var(--fg-faint)]">
              ⌘↵ to send · ⌘J to toggle
            </span>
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

      {/* Suggested */}
      <div className="px-4 pb-4">
        <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--fg-muted)] mb-2">
          Suggested
        </div>
        <div className="flex flex-wrap gap-1.5">
          {SUGGESTED_CHIPS.map((c) => (
            <button
              key={c}
              onClick={() => setDraft(c)}
              className="text-[11px] rounded-full px-2.5 py-1 bg-[var(--bg-elevated)] border border-[var(--hairline)] text-[var(--fg-secondary)] hover:border-[var(--hairline-glow)] hover:text-[var(--fg-primary)] transition-colors"
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
