# Workplace Action Planner — Hallmark design audit (30 Nov 2026)

Read-only Hallmark audit of the live app, with screenshots at 375 px and 1280 px and test data loaded.
Fable re-checked each item against the code. Items marked ✅ were fixed in commit `3d3394b`. Everything
else is still OPEN and belongs to the Batch 3 redesign.

Six-axis score before the fixes: Philosophy 3 · Hierarchy 3 · Execution 2 · Specificity 2 · Restraint 2 · Variety 2.
Verdict: it reads as a generic dark fintech dashboard, not a warm Aussie-uncle practice tool.

Screenshots after the fixes (mobile): `screens-2026-11-30/`.

## Fixed in 3d3394b (don't redo)
- ✅ The active tab was rendered twice, once for mobile and once for desktop. It now renders once.
- ✅ The Confidence Trend bars were invisible. They now render, showing the last 5 entries.
- ✅ Google Fonts were dropped from the build. DM Sans and Fraunces are now self-hosted with
  `@fontsource-variable`. **Never add a fonts.googleapis.com link: it's blocked in China.**
- ✅ Tap targets and focus:
  - The whole action row is a `<button role="checkbox">`, at least 44 px.
  - Focus rings are in place.
  - Score buttons have `aria-pressed`.
- ✅ Tertiary text contrast went from 2.9:1 to 5.3:1 (`#85838F`). Inputs are 16 px. There is a
  `prefers-reduced-motion` block.

## OPEN: visual redesign (Batch 3)
1. **Gradient text** on the key numbers, plus a pink→cyan gradient in every progress bar.
   - `index.css` `.gradient-text` and `.progress-bar`.
   - Used in `Dashboard.jsx` (title and %) and `CultureAudit.jsx` (score).
   - Fix: solid colour.
2. **Italic display headers and sub-heads.**
   - "Action Planner" on the Dashboard.
   - `.font-display-italic` in WeeklyActions, CultureAudit, Journal, Goals and Dashboard.
   - Fix: roman type, with emphasis carried by weight or colour.
3. **Palette.** Five accents are in use (pink, cyan, orange, lime, success). This conflicts with the
   brand ruling: practice apps use the **Product-UI palette** (`Context/brand-voice.md`, ruling 17 Aug 2026):
   - Navy `#1A1A2E` primary.
   - Cyan `#11E8F6` for accents and hovers only.
   - Lime never as text or buttons on light UI.
   James's own pattern is one accent, consistent across apps.
4. **Glow and blob decoration.**
   - `.card-glow`.
   - Thumb and check glows.
   - The pulsing fixed `.glow` blob.
   - Corner gradient blobs on the Dashboard hero card.
   - Fix: flat surfaces with hairline borders.
5. **Every section is the same rounded card,** and there is card-in-card:
   - Journal past-entry boxes.
   - The tip box inside the action card.
   - Goals prompt buttons.
   Nothing leads. Fix: lists and dividers, with one hero card.
6. **Side-stripe status borders** on the week cards (`Dashboard.jsx`, `WeeklyActions.jsx`). Fix: a status
   tick or chip.
7. **Eyebrow labels on every section.** They are tiny, uppercase and widely tracked ("OVERALL PROGRESS",
   "WEEKLY PROGRESS", "CONFIDENCE TREND"). Keep only the ones that carry information, such as "Week 2 of 5".
   Minimum 12 px.
8. **Emoji as icons next to Lucide icons.**
   - The audit category emoji and the journal section emoji.
   - Keep emoji where they carry feeling, such as the confidence emoji. James likes warmth, so don't strip them all.
9. **Bounce and overshoot easings.**
   - The `pop` and `celebrate` keyframes.
   - `scale-105` on the audit buttons.
   - `transition: all`.
   - Fix: short ease-out on specific properties.
10. **Desktop.** At 1280 px it is a centred 960 px column on an empty page. The Dashboard stats row hides 2 stats on mobile.
11. The Dashboard has separate mobile and desktop `<h1>`s, with one hidden by CSS. Merge them during the redesign.
12. When every question is answered and the user is on the last category, "See My Results" shows twice, at the top and the bottom.
