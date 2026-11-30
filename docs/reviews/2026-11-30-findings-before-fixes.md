# Workplace Action Planner — combined review findings (for final check)

App: "/Users/james/Developer/Apps/practice/Workplace Action Planner". Lint clean, build passes.

## Code review
C1 (med) Stale localStorage IDs inflate progress. f8c1bcd removed w2-7 and reused w1-x..w4-x IDs for new actions. App.jsx:26 + Dashboard.jsx:7-8 count Object.values(completedActions).filter(Boolean) without checking current IDs → 103% / "-1 remaining" possible; old ticks show as ticked on unrelated new actions.
C2 (med) useLocalStorage.js:7 — valid JSON of wrong type ("null", "{}" for an array) crashes app (white screen); no error boundary.
C3 (med) useLocalStorage.js:13-21 — functional update applied to closure storedValue, not latest state → rapid updates can be lost.
C4 (med) Google Fonts @import at index.css:2 after @import "tailwindcss" → dropped from built CSS (0 googleapis refs in dist). Fonts never load. Moving it to the top would stall the page in mainland China; self-host instead.
C5 (med) Journal.jsx:4-5,13-18 — currentWeek frozen in useState; double tap during 2 s "Saved!" duplicates entry; timeout not cleared.
C6 (med) CultureAudit.jsx:103 — progress bar formula assumes categories done in order.
C7 (low-med) Goals.jsx — drafts lost on tab switch; old 4-slot weeklyGoals leaves 5th input undefined.
C8 (low) Navigation.jsx dead + undefined classes; scrollbar-hide undefined; a11y gaps (score buttons unlabeled, labels lack htmlFor, outline:none on inputs); text-tertiary ~3:1 contrast; no meta description/OG tags; npm audit 6 dev-only vulns; no cross-tab storage sync; Safari private-mode silent save failure; audit score floor 20%.

## Hallmark design audit (screenshots in scratchpad/hallmark/)
D1 (critical) App.jsx:~89-98 — content[activeTab] rendered in BOTH desktop <main> and mobile div (CSS-hidden) → two copies of Journal/Goals local state, duplicate headings for screen readers.
D2 (critical) Dashboard.jsx:144-157 — Confidence Trend bars invisible (percentage height on child with no definite height).
D3 (critical) Gradient text on key numbers + pink→cyan gradient in every progress bar (index.css:94-99,171).
D4 (critical) Italic display headers (Dashboard.jsx:36, .font-display-italic in 4 components).
D5 (major) Six accent colours; James's rule = one accent.
D6 (major) Glows, blobs, pulsing fixed blob not reduced-motion safe.
D7 (major) Card-in-card, uniform rounded cards everywhere; 2 stats hidden on mobile.
D8 (major) Side-stripe status borders.
D9 (major) .check is a clickable <div> (no keyboard/role), 28px target; score buttons no aria-pressed; no focus rings.
D10 (major) Small low-contrast uppercase labels (0.6–0.7rem, tertiary #5C5A66).
D11 (major) Eyebrow label on every section.
D12 (major) Emoji icons mixed with Lucide.
D13 (major) Bounce/overshoot easings, transition: all.
D14 (minor) idioms for ESL readers ("You legend!", "g'day"), disabled "Answer all questions" dead end, placeholders cut off on mobile, theme-color mismatch, sparse 1280 layout.
Lead addition L1: Dashboard subtitle "30 days to workplace confidence" vs a 5-week plan.
