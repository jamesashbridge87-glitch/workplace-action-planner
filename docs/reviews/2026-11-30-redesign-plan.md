# Workplace Action Planner — Visual Redesign Plan (30 Nov 2026)

Matches James's 17 Aug 2026 **Product-UI palette** ruling (`Context/brand-voice.md`) and aligns with the upcoming Office Chat redesign. Changes the visual layer only: all 5 tabs, `localStorage` keys (`yau-*`), IDs, and behaviours stay identical.

## 1. Light Paper + Navy + Cyan Palette (One Accent)
Move off the dark `#0A090D` + 5-neon-accent social palette (which read like a dark fintech dashboard) to a warm, daylight-readable workbook surface:

| Role | Token | Value | Usage & Contrast |
| --- | --- | --- | --- |
| Paper base | `--color-paper` | `#F7F6F2` (`oklch(97.2% 0.006 85)`) | Page background (warm tinted paper, never `#FFFFFF`) |
| Recessed tint | `--color-paper-2` | `#EFECE6` (`oklch(94.5% 0.008 85)`) | Progress tracks, subtle chart slots, tip panels |
| Raised surface | `--color-surface-card` | `#FCFBF9` (`oklch(98.6% 0.004 85)`) | Mobile bottom nav, form inputs |
| Primary anchor | `--color-navy` | `#1A1A2E` (`oklch(22.2% 0.034 278)`) | Single hero card, desktop top bar, primary buttons, active tabs/pills, light-surface progress bars (15.8:1 on paper) |
| Single accent | `--color-accent` | `#11E8F6` (`oklch(85.1% 0.147 202)`) | Strictly on `#1A1A2E` Navy surfaces (11.3:1 contrast: hero progress bar, `%` unit, active desktop nav underline) and hover/focus highlights. Never body text on light backgrounds |
| Primary ink | `--color-ink` | `#141424` | Near-black body & headings (16.4:1 on paper) |
| Secondary ink | `--color-ink-secondary` | `#46465A` | Subtitles, counts (8.5:1 on paper) |
| Muted ink | `--color-ink-muted` | `#626276` | Helper text, 12 px labels, device note (5.6:1 on paper, AA pass) |
| Hairline rule | `--color-rule` | `#DFDDD5` | 1 px list & ledger dividers |
| Complete status | `--color-complete` / `-bg` | `#146348` / `#E4F2EC` | Muted forest green for "Complete" chips (7.1:1). Zero Lime `#D2FF42` or Hot Pink `#FF65BE` |

## 2. Typography & 12 px Minimum Floor
- Self-hosted `@fontsource-variable/fraunces` (display) + `@fontsource-variable/dm-sans` (body). Zero Google Fonts links (blocked in China).
- **Strict 12 px (`0.75rem`) floor** for every nav label, status chip, and chart axis tick (replacing `0.55rem`–`0.7rem` labels).
- Scale: `12px` (`--text-xs`) · `14px` (`--text-sm`) · `16px` (`--text-base`, body & inputs) · `18px` (`--text-lg`, section headings) · `24px`/`32px` (`--text-xl`/`--text-2xl`, page `<h1>`) · `clamp(2.75rem, 5vw, 3.75rem)` (`--text-hero`, single hero numeral).

## 3. Roman Headings Only (No Italics, No Gradient Text)
- `font-style: normal` on all headings, sub-heads, numbers, and progress messages. Delete `.font-display-italic` and `.gradient-text`.
- Emphasis comes from weight (`600`–`700`) and solid ink or Navy/Cyan contrast.

## 4. No Glows, Blobs, or Gradients
- Remove `<div className="glow" />`, `.card-glow`, `pulse-glow`, corner gradient blobs, decorative `<Sparkles />`, progress-bar blur tips, and coloured drop-shadows. Solid flat fills and 1 px hairline rules only.

## 5. Flat Lists & Dividers + One Hero Card
- Dashboard leads with **one solid Navy `#1A1A2E` Hero Card** (overall `%`, Cyan progress bar, James's encouragement message).
- Every other section sits directly on warm paper separated by `1px` `--color-rule` dividers: the 4-stat ledger (all 4 stats visible on mobile AND desktop), the 5-week breakdown list, and the proportioned Confidence over time bars.
- Remaining tabs (after approval) follow the same flat pattern: flat action checklist with plain tinted tip drawer, flat journal fields, flat prompt list.

## 6. Status Chips Instead of Side Stripes
- Replace thick 3 px neon left borders on week items with compact 12 px chips: `✓ Complete` (`bg-complete-bg text-complete`), `In progress · N%` (`bg-navy-tint text-navy`), and `Not started` (`text-ink-muted`).

## 7. Fewer Eyebrow Labels
- Remove decorative ALL-CAPS tracked labels (`OVERALL PROGRESS`, `WEEKLY PROGRESS`, `CONFIDENCE TREND`, `REFLECT`, `RESULTS`, `YOUR DIRECTION`).
- Use sentence-case `<h2>` headings and keep only genuine ordinal context (e.g. `Week 2 of 5` on Actions, at 13 px).

## 8. Calm Ease-Out Motion, No Bounce
- Exponential ease-out `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)` at `120ms` / `220ms` / `380ms` on explicit properties (`opacity`, `transform`, `background-color`, `border-color`, `color`, `width`, `height`).
- Remove `pop`, `celebrate`, `scale-105`, and `transition: all`. Keep `prefers-reduced-motion: reduce` and instant `:focus-visible` rings.

## 9. 1280 px Desktop Workbench Layout
- Expand main container from `960px` to `1120px` with an asymmetric 12-column workbench grid (`lg:grid-cols-12 lg:gap-12`):
  - **Dashboard**: 5-col sticky left summary (Navy Hero Card + 2×2 all-4-stats ledger + Confidence over time) beside 7-col right `Weekly breakdown` list (all 5 weeks visible above the fold). Single merged `<h1>` across mobile and desktop.
  - **Actions & Audit (after approval)**: 4-col left week/category rail + 8-col checklist/questions (fixing Audit's duplicate "See My Results" button).
  - **Journal (after approval)**: 7-col new reflection form + 5-col past reflections feed side by side.
  - **Goals (after approval)**: 5-col Belonging Vision + starter prompts beside 7-col Week 1–5 goal rows.
