import { useMemo } from 'react'
import { Check } from 'lucide-react'
import { weeklyActions } from '../data/weeklyActions'
import { getProgress } from '../hooks/useLocalStorage'

export default function Dashboard({ completedActions, journalEntries }) {
  const { totalActions, completedCount, percent: pct } = getProgress(completedActions)

  const weeks = weeklyActions.map(week => {
    const done = week.actions.filter(a => completedActions[a.id]).length
    return { ...week, done, total: week.actions.length, pct: Math.round((done / week.actions.length) * 100) }
  })

  const weeksDone = weeks.filter(w => w.pct === 100).length

  const confidenceTrend = useMemo(() => {
    if (!journalEntries?.length) return []
    return journalEntries.filter(e => e.confidence).map(e => ({ week: e.week, val: e.confidence })).slice(-5)
  }, [journalEntries])

  const msg = pct === 0
    ? "Ready to start? Pick one small action from Week 1."
    : pct < 25 ? "Good start. Keep going, one small action at a time. 🌱"
    : pct < 50 ? "You're making steady progress. Well done."
    : pct < 75 ? "You're over halfway there. Great work."
    : pct < 100 ? "Almost finished. You're doing really well."
    : "You did it! You belong here. 🎉"

  return (
    <div className="space-y-8 lg:space-y-10">
      {/* ── Single Page Header (one <h1> across mobile + desktop) ── */}
      <div className="flex items-center gap-3.5">
        <div className="w-11 h-11 rounded-xl bg-navy p-1.5 flex items-center justify-center shrink-0 md:hidden">
          <img
            src="/yau-logo.png"
            alt="Your Aussie Uncle"
            className="w-full h-full object-contain"
          />
        </div>
        <div className="min-w-0">
          <h1 className="font-display text-[1.625rem] md:text-[2rem] font-bold text-ink leading-[1.15] tracking-[-0.025em]">
            Workplace Action Planner
          </h1>
          <p className="text-[0.9375rem] text-ink-secondary mt-1">
            5 weeks to workplace confidence
          </p>
        </div>
      </div>

      {/* ── Asymmetric Workbench Grid (5-col summary + 7-col weekly list on desktop) ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

        {/* ── Left Column: One Hero Card + 4-Stat Ledger + Confidence Trend ── */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">

          {/* Single Hero Card (Navy #1A1A2E + Cyan #11E8F6 accent) */}
          <section
            aria-label="Overall progress"
            className="bg-navy text-ink-on-navy rounded-2xl p-6 md:p-7"
          >
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-[0.875rem] font-medium text-ink-on-navy-muted">
                Overall progress
              </p>
              <span className="text-[0.875rem] font-medium text-ink-on-navy-muted tabular-nums">
                {completedCount} of {totalActions} actions
              </span>
            </div>

            <p className="font-display text-[3.25rem] md:text-[3.75rem] font-bold text-ink-on-navy leading-none mt-2.5 tabular-nums">
              {pct}
              <span className="text-[1.5rem] md:text-[1.75rem] font-semibold text-accent ml-0.5">%</span>
            </p>

            <div
              className="mt-5 h-2.5 rounded-full bg-white/15 overflow-hidden"
              role="progressbar"
              aria-label="Overall actions completed"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={pct}
            >
              <div
                className="w-full h-full rounded-full bg-accent transition-transform duration-[380ms] ease-[var(--ease-out)]"
                style={{ transform: `translateX(-${100 - pct}%)` }}
              />
            </div>

            <p className="text-[0.9375rem] text-ink-on-navy mt-4 leading-relaxed">
              {msg}
            </p>
          </section>

          {/* All 4 Stats Ledger (visible on mobile AND desktop) */}
          <section aria-label="Summary numbers">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-px bg-rule border border-rule rounded-xl overflow-hidden">
              <div className="bg-paper px-4 py-3.5">
                <p className="font-display text-[1.5rem] font-bold text-ink leading-none tabular-nums">
                  {completedCount}
                </p>
                <p className="text-[0.75rem] font-medium text-ink-muted mt-1.5">
                  Actions done
                </p>
              </div>
              <div className="bg-paper px-4 py-3.5">
                <p className="font-display text-[1.5rem] font-bold text-ink leading-none tabular-nums">
                  {totalActions - completedCount}
                </p>
                <p className="text-[0.75rem] font-medium text-ink-muted mt-1.5">
                  Remaining
                </p>
              </div>
              <div className="bg-paper px-4 py-3.5">
                <p className="font-display text-[1.5rem] font-bold text-ink leading-none tabular-nums">
                  {weeksDone}
                  <span className="text-[0.9375rem] font-normal text-ink-muted"> / {weeks.length}</span>
                </p>
                <p className="text-[0.75rem] font-medium text-ink-muted mt-1.5">
                  Weeks complete
                </p>
              </div>
              <div className="bg-paper px-4 py-3.5">
                <p className="font-display text-[1.5rem] font-bold text-ink leading-none tabular-nums">
                  {journalEntries?.length || 0}
                </p>
                <p className="text-[0.75rem] font-medium text-ink-muted mt-1.5">
                  Reflections
                </p>
              </div>
            </div>
          </section>

          {/* Confidence over time (when journal entries exist) */}
          {confidenceTrend.length > 0 && (
            <section className="pt-2 border-t border-rule">
              <h2 className="font-display text-[1.125rem] font-semibold text-ink">
                Confidence over time
              </h2>
              <p className="text-[0.8125rem] text-ink-muted mt-0.5">
                From your weekly journal (out of 10)
              </p>

              <div className="mt-4 flex items-end gap-3.5">
                {confidenceTrend.map((e, i) => (
                  <div key={i} className="flex-1 max-w-[3.25rem] flex flex-col items-center gap-1.5">
                    <span className="text-[0.8125rem] font-semibold text-ink tabular-nums leading-none">
                      {e.val}
                    </span>
                    <div className="w-full h-24 rounded-md bg-paper-2 overflow-hidden">
                      <div
                        className="w-full h-full rounded-t-md bg-navy transition-transform duration-[380ms] ease-[var(--ease-out)]"
                        style={{ transform: `translateY(${100 - (e.val / 10) * 100}%)` }}
                      />
                    </div>
                    <span className="text-[0.75rem] font-medium text-ink-muted tabular-nums">
                      W{e.week}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* ── Right Column: Flat 5-Week Breakdown List with Hairline Dividers ── */}
        <section className="lg:col-span-7">
          <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-rule">
            <h2 className="font-display text-[1.125rem] md:text-[1.25rem] font-semibold text-ink">
              Weekly breakdown
            </h2>
            <span className="text-[0.8125rem] text-ink-muted tabular-nums">
              {weeks.length} weeks · {totalActions} actions
            </span>
          </div>

          <ul className="divide-y divide-rule border-b border-rule">
            {weeks.map(w => (
              <li key={w.week} className="py-4 md:py-5 space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[0.75rem] font-semibold text-ink-muted tabular-nums">
                        Week {w.week}
                      </span>
                      {w.pct === 100 ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[0.75rem] font-semibold bg-complete-bg text-complete">
                          <Check size={12} strokeWidth={2.5} aria-hidden="true" />
                          Complete
                        </span>
                      ) : w.pct > 0 ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[0.75rem] font-semibold bg-navy-tint text-navy tabular-nums">
                          In progress · {w.pct}%
                        </span>
                      ) : (
                        <span className="text-[0.75rem] text-ink-muted">
                          Not started
                        </span>
                      )}
                    </div>
                    <h3 className="text-[1rem] font-semibold text-ink mt-1 leading-snug">
                      {w.title}
                    </h3>
                  </div>

                  <span className="text-[0.875rem] font-medium text-ink-secondary tabular-nums shrink-0 pt-0.5">
                    {w.done}/{w.total}
                  </span>
                </div>

                <div className="h-1.5 rounded-full bg-paper-2 overflow-hidden">
                  <div
                    className={`w-full h-full rounded-full transition-transform duration-[380ms] ease-[var(--ease-out)] ${
                      w.pct === 100 ? 'bg-complete' : 'bg-navy'
                    }`}
                    style={{ transform: `translateX(-${100 - w.pct}%)` }}
                  />
                </div>
              </li>
            ))}
          </ul>

          <p className="text-[0.8125rem] text-ink-muted mt-5 leading-relaxed">
            Your progress is saved on this device only. Open the planner in the same browser to keep it.
          </p>
        </section>
      </div>
    </div>
  )
}
