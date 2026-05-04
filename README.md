# Claude Coach

A private, single-user **athletic performance OS** — combining WHOOP recovery & sleep, Strava activity data, Garmin (planned), and a persistent embedded **AI coaching assistant** that knows your training memory.

This is not a generic admin dashboard. It's a high-end command center for endurance training, recovery, and race planning — built for one operator. Dark-first race-telemetry aesthetic, custom design language, custom SVG visualizations.

![status](https://img.shields.io/badge/phase-1%20complete-ember?style=flat-square&color=ff6b1a)
![next](https://img.shields.io/badge/next-15-black?style=flat-square)
![tw](https://img.shields.io/badge/tailwind-4-38bdf8?style=flat-square)
![ts](https://img.shields.io/badge/typescript-strict-3178c6?style=flat-square)

---

## Status

**Phase 1 — App shell, design system, all 8 pages with realistic mock data.** ✅
TypeScript clean, production build verified (`next build` ✓).

| Phase | Scope | Status |
| --- | --- | --- |
| 1 | App shell · design system · all pages · mock data | ✅ shipped |
| 2 | Supabase schema + migrations + typed queries | next |
| 3 | WHOOP + Strava OAuth + sync; Garmin connector abstraction | planned |
| 4 | Replace mock data with live queries | planned |
| 5 | Live coaching (Anthropic SDK streaming + memory retrieval) | planned |
| 6 | Plan engine (drag-reschedule, auto-link completed → planned) | planned |
| 7 | Polish (skeletons, mobile detail polish, webhook live updates) | planned |

---

## Quickstart

Requires **Node 20+** and **npm** (or pnpm/bun — `package-lock.json` is npm).

```bash
git clone <this-repo>
cd Claude-Coach
cp .env.example .env.local      # leave blank values where each phase needs them
npm install
npm run dev
```

Open <http://localhost:3000>. Press **⌘J** (or **Ctrl+J**) anywhere to toggle the persistent Coach dock.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server with Turbopack |
| `npm run build` | Production build (Phase 1 build verified clean) |
| `npm run start` | Start the production server |
| `npm run typecheck` | `tsc --noEmit` — catches type drift before commit |
| `npm run lint` | Next.js linter |

---

## Stack

- **Next.js 15** (App Router) + **React 19**
- **TypeScript** strict mode
- **Tailwind CSS v4** (custom token system, `@theme` + `@utility`)
- **Radix UI** primitives, heavily customized — not stock shadcn
- **Framer Motion** for purposeful motion (gauge sweeps, message entry, dock expansion)
- **Custom SVG charts** — gauge ring, sparkline, area chart, heat strip, zone bar (no recharts on hot pages, keeps the visual identity tight)
- **Supabase Postgres** for persistence (Phase 2)
- **next-themes** for dark/light, dark-first
- **Anthropic SDK** for the embedded coach (Phase 5)

---

## Design language

Intentionally not a generic Tailwind theme. See [`app/globals.css`](app/globals.css).

| Token | Use |
| --- | --- |
| `--ember` | Strain · intensity · power · A-race accents |
| `--phosphor` | Recovery · readiness · positive deltas |
| `--arc` | HRV · cool data · sleep quality |
| `--plasma` | REM sleep, secondary signals |
| `--solar` | Pacing · in-zone targets |
| `--crimson` | Alerts · regressions · low-recovery |

- **Numerics** are tabular monospace (`JetBrains Mono`) with negative letter-spacing — every count, pace, watt, and bpm reads like a HUD.
- **Surfaces** sit on a graphite-to-onyx ambient with a radial ember/arc wash and 2.5% film grain for a hardware-display feel.
- **Motion** is reserved for state changes that matter — gauge ring sweeps, KPI count-ups, message slide-ins, dock expansion. No decoration motion.
- **Vignette** at viewport edges in dark mode for that contained "instrument" feel.

---

## Project structure

```
app/
├── layout.tsx              # Root: theme + sidebar + topbar host + mobile nav + persistent CoachDock
├── globals.css             # Design tokens (dark + light), motion, surfaces, utilities
├── page.tsx                # Dashboard
├── activities/
│   ├── page.tsx            # Searchable, filterable session log
│   └── [id]/page.tsx       # Activity detail
├── recovery/page.tsx       # HRV, RHR, recovery trends, heat strips
├── sleep/page.tsx          # Performance, debt, consistency, stage architecture
├── plan/page.tsx           # Current block, this/next week, plan vs actual
├── coach/page.tsx          # Full coaching workspace
├── sources/page.tsx        # WHOOP/Strava/Garmin connectors + sync log
└── settings/page.tsx       # Profile, race goals, coach memory, prefs

components/
├── shell/                  # Sidebar, topbar, coach dock, mobile nav, theme provider
├── ui/                     # Button, card, badge, input, tooltip
├── viz/                    # Custom SVG charts (gauge, sparkline, area, heatmap, zone bar) + metric tile
├── dashboard/              # Per-card components for the Dashboard
├── activities/             # Activities table + volume chart
├── plan/                   # Week grid + plan-vs-actual chart
└── coach/                  # Coach workspace (sessions + thread + context panel)

lib/
├── types.ts                # Shared domain types (used by mock now, Supabase later)
├── mock-data.ts            # Realistic seed data — 28d recovery, 14 nights, 10 activities, plan, coach
└── utils.ts                # cn(), formatters, recovery tone helpers
```

---

## Embedded coach

The Coach is a **first-class citizen**, not an add-on:

- **Persistent dock** — pill at the bottom-right on every page, expandable into a full input panel with quick-context (today's recovery, pinned memory count), latest insight, and suggested prompts. **⌘J** to toggle.
- **Full coach workspace** at `/coach` — three-pane layout (sessions · thread · context+memory+insights).
- **Long-term memory** — pinned facts (race goals, phases, FTP, paces, constraints, rules) editable on the Settings page and surfaced in every conversation.
- **Markdown-rendered streaming replies** with bullet support, attachment chips, copy/regenerate actions.
- **Suggested prompt chips** seed the conversation: race pacing, recovery-driven adjustments, planned vs actual analysis, weekly building.

The UI is wired against `coach_sessions`, `coach_messages`, `coach_memory`, `coach_insights` shapes (see [`lib/types.ts`](lib/types.ts)). In Phase 5 the composer streams to the Anthropic SDK with the context block + retrieved memory + the last 14d of telemetry as system context.

---

## Environment variables

Copy `.env.example` to `.env.local`. Phase 1 runs entirely on mock data — no keys required.

| Variable | Phase | Notes |
| --- | --- | --- |
| `APP_PASSWORD` | any | Optional single-user password gate |
| `NEXT_PUBLIC_SUPABASE_URL` / `_ANON_KEY` / `SUPABASE_SERVICE_ROLE_KEY` | 2+ | Database |
| `WHOOP_CLIENT_ID` / `_SECRET` / `_REDIRECT_URI` | 3+ | Register at developer.whoop.com |
| `STRAVA_CLIENT_ID` / `_SECRET` / `_REDIRECT_URI` | 3+ | strava.com/settings/api |
| `GARMIN_*` | 3+ | Placeholder until partner program access |
| `ANTHROPIC_API_KEY` | 5+ | The coaching assistant |

`.env.local` is git-ignored. Provider tokens will live server-side in Supabase, encrypted by RLS.

---

## Auth & privacy

Single user. No multi-tenant. No team features. No billing.

For v1 a simple env-driven password gate is sufficient (`APP_PASSWORD`). All provider tokens live server-side in Supabase, encrypted by RLS policies tied to the single owner row.

---

## Conventions

- All numerics use `.num` or `.num-display` for tabular monospace.
- Cards use `surface-card` for the standard glass + ambient look.
- Color decisions are **semantic** — never use `green-500`; use `var(--phosphor)`. This is what keeps the look cohesive across charts, gauges, and badges.
- Coach actions ("Ask coach", "Send to coach") appear contextually next to any workout, recovery card, or training week.

---

## Deployment

Vercel-friendly out of the box. Set the env vars in the Vercel project settings and connect to GitHub for auto-deploy.

---

## License

Private. For one user only.
