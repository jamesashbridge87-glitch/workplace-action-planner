# Workplace Action Planner — handover to Antigravity (30 Nov 2026)

Claude Code reviewed the planner and shipped the bug, accessibility and font fixes LIVE in commit `3d3394b`.
The review used Sonnet reviewers, a Hallmark design audit and a Fable check. This file holds the
paste-ready prompt for Antigravity to finish the three open items.

Review notes:
- `docs/reviews/2026-11-30-design-review.md`
- `docs/reviews/2026-11-30-findings-before-fixes.md`
- `docs/reviews/screens-2026-11-30/`

---

## Paste this into Antigravity

```
You're finishing a review of the Workplace Action Planner, a LIVE free practice app. Work in:
"/Users/james/Developer/Apps/practice/Workplace Action Planner"   (quote the path: it has spaces)

Read these first, in order:
1. HANDOVER-workplace-action-planner.md (this file)
2. docs/reviews/2026-11-30-design-review.md
3. docs/reviews/2026-11-30-findings-before-fixes.md (for background; most of it is fixed)
4. /Users/james/Developer/Context/brand-voice.md: the voice rules, and the "Product-UI palette" ruling
   in the brand colours section

WHAT THE APP IS
A 5-week planner for professionals new to Australia. Many are Chinese-speaking with English as a second
language, and most use phones. It has five tabs: Dashboard, Actions (5 weeks × 6 actions), Audit (15
questions scored 1–5), Journal and Goals.
- There is no backend. Everything is saved in the browser's localStorage.
- Built with Vite 7, React 19 and Tailwind v4. Vercel deploys every push to main to
  https://planner.youraussieuncle.com.au
- James is a solo dev and commits straight to main.

ALREADY DONE (commit 3d3394b). Don't redo or undo it:
- The active tab renders once, not twice.
- Journal and Goals drafts are saved as you type ('yau-journal-draft', 'yau-goals-draft').
- useLocalStorage applies updates to the latest state. A value of the wrong shape falls back in memory
  and is NEVER written back to storage.
- getProgress() counts only current action IDs.
- The Journal can't double-save.
- The audit progress is answered/total.
- The chart bars render.
- Fonts are self-hosted with @fontsource-variable (DM Sans + Fraunces). There must be NO
  fonts.googleapis.com link: it's blocked in China.
- Inputs are 16 px (no iOS zoom). Focus rings are in place, tertiary text contrast is 5.3:1, and there
  is a prefers-reduced-motion block.
- The whole action row is a 44 px+ checkbox button.
- Audit advice says "Week N" and matches src/data/weeklyActions.js.
- Meta and OG tags are in place, and there is a "saved on this device only" note.

HARD RULES
- NEVER rename, reshape, clear or overwrite the saved keys: yau-actions, yau-audit, yau-journal,
  yau-goals, yau-journal-draft, yau-goals-draft. Students' progress lives only in their browser. A
  mistake there wipes it for good.
- Don't change any action ID or audit question/category ID.
- No course or sales CTA anywhere ("Take the full course", offer links). This app is used by
  students inside the course.
- Australian spelling ("practise" as the verb, "colour", "organise"). Plain English for ESL readers:
  short sentences, no idioms, warm, never corporate.
- The Aussie phrases the app TEACHES are the lesson and must stay, for example 'G'day' and 'How's it going?'
  in weeklyActions.js. Only YOUR explanatory copy must be idiom-free.
- `npm run lint` and `npm run build` must pass before every commit.
- One commit per task. End each commit message with "Co-Authored-By: Antigravity".
- Before you call a UI task done, look at it in a real browser at 320, 375 and 414 px wide AND on
  desktop, using screenshots, with test data loaded in localStorage. Check that nothing scrolls
  sideways.

TASKS, IN THIS ORDER

1. Plain-English copy pass (small). You may push when it's done.
   Rewrite the idioms in the app's own explanatory copy. Known ones:
   - src/data/auditQuestions.js about lines 108, 109, 123 and 124: "picking up the vibe", "reading the room",
     "the feedback dance", "like a pro", "safest bet".
   - src/components/WeeklyActions.jsx about line 80: "You legend!"
   - The Dashboard progress messages.
   Read every string in src/data/auditQuestions.js, the components and the Dashboard messages; there may
   be more. Keep the warmth and the emoji that are already there. Don't touch the taught phrases inside
   weeklyActions.js action text. Give James a before → after table in your report.

2. Old ticks from March (report only, no code unless James says yes).
   On 10 Mar 2026 (commit f8c1bcd) the plan changed from 25 actions to 30. IDs w1-1 to w4-6 were reused for
   DIFFERENT actions, and w2-7 was removed. Anyone who ticked actions between 6 and 10 Mar 2026 may now
   see unrelated new actions already ticked. Their totals are correct, because getProgress filters out
   removed IDs.
   The saved data has no version marker, so an old user can't be reliably told apart from a new one. Write
   James 2–3 short options with the trade-offs, for example:
   - Leave it. The group is tiny: one live week in March.
   - A one-off "Reset my ticks" button in Actions.
   - A heuristic based on 'w2-7' being present (it only catches some old users).
   Recommend one and explain why. Never auto-wipe anything.

3. Visual redesign (large). STOP: GET JAMES'S APPROVAL BEFORE BUILDING.
   Every open item is listed in docs/reviews/2026-11-30-design-review.md. Hallmark verdict: it looks like a
   generic dark fintech dashboard, not a warm Aussie-uncle practice tool.
   The app runs the pink/cyan/lime/orange content/social palette, plus gradients, italics and glows. James's
   ruling (brand-voice.md, 17 Aug 2026) says practice apps use the Product-UI palette:
   - Navy #1A1A2E primary.
   - Cyan #11E8F6 for hovers and accents only, never body text on light backgrounds.
   - Near-black text on light backgrounds.
   - Lime never used as text or buttons on light UI.
   brand-voice.md also notes that the live YAU sites don't all match the ruling yet. Office Chat is getting
   the same Navy + Cyan move (see ../Office Chat/HANDOVER-office-chat.md task 4). Keep the two apps
   consistent.
   (a) Write a one-page design plan covering:
       - The palette tokens (one accent), and whether the app becomes light or stays dark.
       - The type scale, with a 12 px minimum for labels.
       - Roman headings only: no italic headers, no gradient text.
       - No glows or blobs.
       - Flat lists and dividers, with one hero card.
       - Status chips instead of side stripes.
       - Fewer eyebrow labels.
       - Calm ease-out motion with no bounce.
       - A plan for the 1280 px desktop layout.
   (b) Build ONE screen (Dashboard) as a mock-up. Show James screenshots at phone and desktop sizes.
   (c) Ask James to approve or amend it. He decides in seconds. Give him clear options, with your
       recommended one first and why. Only then build the rest.
   Keep every feature, tab and behaviour. This changes how the app looks, not how it works. Don't push
   until James has seen the finished screens.
   You may use the Hallmark skill if your setup has it (`hallmark redesign`). Its rules match the list above.

AFTER EACH PUSH
- Wait until the live site's CSS/JS bundle name changes.
- Load the live site on a phone-sized viewport and tick one action. Switch tabs and confirm it's still
  ticked.
- Report what you saw.

WHEN YOU FINISH, report to James in plain English:
- What changed, per task.
- What you checked live.
- What's still waiting on him.
Then add a line to the status log at the bottom of this file.
```

---

## Status log
- 30 Nov 2026 — Claude Code: review + fixes LIVE (`3d3394b`), live bundle and self-hosted font verified. Tasks 1–3 above handed to Antigravity.
- 30 Nov 2026 — Antigravity: all 3 tasks complete. Task 1 plain-English copy pass LIVE (`0165051`); Task 2 March ticks closed as leave-as-is per James's ruling; Task 3 Warm Light Paper + Navy (`#1A1A2E`) + Cyan (`#11E8F6`) redesign approved and LIVE (`dca2cc5`, `assets/index-ltpO_9-W.js` + `assets/index-bbxcGpZF.css`), verified on `375×812` live phone tick + tab switch.
