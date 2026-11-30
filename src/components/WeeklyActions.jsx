import { useState } from 'react'
import { Check, Lightbulb } from 'lucide-react'
import { weeklyActions } from '../data/weeklyActions'

function firstOpenWeek(completedActions) {
  const open = weeklyActions.find(w => !w.actions.every(a => completedActions[a.id]))
  return open ? open.week : weeklyActions[weeklyActions.length - 1].week
}

export default function WeeklyActions({ completedActions, onToggleAction }) {
  const [activeWeek, setActiveWeek] = useState(() => firstOpenWeek(completedActions))
  const [showTip, setShowTip] = useState(null)

  const week = weeklyActions.find(w => w.week === activeWeek)
  const done = week.actions.filter(a => completedActions[a.id]).length
  const total = week.actions.length
  const pct = Math.round((done / total) * 100)

  return (
    <div className="space-y-8 lg:space-y-10">
      {/* ── Page Header ── */}
      <div>
        <p className="text-[0.8125rem] font-semibold text-ink-muted">
          Week {activeWeek} of {weeklyActions.length}
        </p>
        <h1 className="font-display text-[1.625rem] md:text-[2rem] font-bold text-ink mt-1 leading-[1.15]">
          {week.title}
        </h1>
        <p className="text-[0.9375rem] text-ink-secondary mt-1">
          {week.subtitle}
        </p>
      </div>

      {/* ── Asymmetric 12-Col Workbench ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

        {/* ── Left Rail: Week Selector + Week Progress Card ── */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
          {/* Mobile 5-Week Pill Strip */}
          <div className="lg:hidden grid grid-cols-5 gap-1.5" role="tablist" aria-label="Choose week">
            {weeklyActions.map(w => {
              const wDone = w.actions.filter(a => completedActions[a.id]).length
              const allDone = wDone === w.actions.length
              const active = activeWeek === w.week
              return (
                <button
                  key={w.week}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveWeek(w.week)}
                  className={`min-h-[44px] rounded-lg text-[0.8125rem] font-semibold whitespace-nowrap flex items-center justify-center gap-1 cursor-pointer transition-[background-color,color,border-color] duration-[120ms] ease-[var(--ease-out)] ${
                    active
                      ? 'bg-navy text-ink-on-navy'
                      : allDone
                      ? 'bg-complete-bg text-complete border border-complete/20'
                      : 'bg-surface-card text-ink-secondary border border-rule hover:text-ink'
                  }`}
                >
                  <span>W{w.week}</span>
                  {allDone && !active && (
                    <Check size={13} strokeWidth={2.5} aria-hidden="true" />
                  )}
                </button>
              )
            })}
          </div>

          {/* Single Navy Progress Card */}
          <section
            aria-label={`Week ${activeWeek} progress`}
            className="bg-navy text-ink-on-navy rounded-2xl p-5 md:p-6"
          >
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-[0.875rem] font-medium text-ink-on-navy-muted">
                Week {activeWeek} progress
              </p>
              <span className="text-[0.875rem] font-medium text-ink-on-navy-muted tabular-nums">
                {done} of {total} done
              </span>
            </div>

            <p className="font-display text-[2.25rem] md:text-[2.75rem] font-bold text-ink-on-navy leading-none mt-2 tabular-nums">
              {pct}
              <span className="text-[1.25rem] font-semibold text-accent ml-0.5">%</span>
            </p>

            <div
              className="mt-4 h-2 rounded-full bg-white/15 overflow-hidden"
              role="progressbar"
              aria-label={`Week ${activeWeek} completion`}
              aria-valuemin={0}
              aria-valuemax={total}
              aria-valuenow={done}
            >
              <div
                className="w-full h-full rounded-full bg-accent transition-transform duration-[380ms] ease-[var(--ease-out)]"
                style={{ transform: `translateX(-${100 - pct}%)` }}
              />
            </div>

            {pct === 100 && (
              <p className="text-[0.875rem] font-medium text-ink-on-navy mt-3.5 leading-relaxed">
                Week {activeWeek} complete! Well done! 🎉
              </p>
            )}
          </section>

          {/* Desktop Vertical Week List */}
          <div className="hidden lg:block divide-y divide-rule border-y border-rule" role="tablist" aria-label="Choose week">
            {weeklyActions.map(w => {
              const wDone = w.actions.filter(a => completedActions[a.id]).length
              const allDone = wDone === w.actions.length
              const active = activeWeek === w.week
              return (
                <button
                  key={w.week}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveWeek(w.week)}
                  className={`w-full text-left py-3 px-3 flex items-center justify-between gap-3 cursor-pointer transition-[background-color,color] duration-[120ms] ease-[var(--ease-out)] ${
                    active
                      ? 'bg-navy-tint/70 text-navy'
                      : 'text-ink hover:bg-paper-2/70'
                  }`}
                >
                  <div className="min-w-0">
                    <p className={`text-[0.75rem] font-semibold ${active ? 'text-navy' : 'text-ink-muted'}`}>
                      Week {w.week}
                    </p>
                    <p className="text-[0.875rem] font-semibold truncate">
                      {w.title}
                    </p>
                  </div>
                  {allDone ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[0.75rem] font-semibold bg-complete-bg text-complete shrink-0 tabular-nums">
                      <Check size={12} strokeWidth={2.5} aria-hidden="true" />
                      {wDone}/{w.actions.length}
                    </span>
                  ) : (
                    <span className={`text-[0.75rem] font-semibold shrink-0 tabular-nums ${active ? 'text-navy' : 'text-ink-muted'}`}>
                      {wDone}/{w.actions.length}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* ── Right Column: Flat Divided Action Checklist ── */}
        <section className="lg:col-span-8" aria-label={`Week ${activeWeek} actions`}>
          <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-rule">
            <h2 className="font-display text-[1.125rem] md:text-[1.25rem] font-semibold text-ink">
              This week&apos;s actions
            </h2>
            <span className="text-[0.8125rem] text-ink-muted">
              Tap an item to tick it off
            </span>
          </div>

          <ul className="divide-y divide-rule border-b border-rule">
            {week.actions.map(action => {
              const checked = !!completedActions[action.id]
              const tipOpen = showTip === action.id
              return (
                <li key={action.id} className="py-4 md:py-5">
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      onClick={() => onToggleAction(action.id)}
                      className="flex items-start gap-3.5 flex-1 min-w-0 min-h-[44px] text-left cursor-pointer bg-transparent border-0 p-0"
                    >
                      <span className={`check mt-0.5 ${checked ? 'done' : ''}`} aria-hidden="true">
                        {checked && (
                          <Check size={14} strokeWidth={2.8} className="text-ink-on-navy" />
                        )}
                      </span>
                      <span
                        className={`text-[1rem] flex-1 leading-relaxed ${
                          checked ? 'text-ink-muted line-through' : 'text-ink'
                        }`}
                      >
                        {action.text}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowTip(tipOpen ? null : action.id)}
                      aria-label={tipOpen ? 'Hide tip' : 'Show tip'}
                      aria-expanded={tipOpen}
                      className={`shrink-0 min-w-[44px] min-h-[44px] px-2.5 rounded-lg inline-flex items-center justify-center gap-1.5 text-[0.75rem] font-semibold whitespace-nowrap cursor-pointer transition-[background-color,color] duration-[120ms] ease-[var(--ease-out)] ${
                        tipOpen
                          ? 'bg-navy text-ink-on-navy'
                          : 'text-ink-secondary hover:text-ink hover:bg-paper-2'
                      }`}
                    >
                      <Lightbulb size={16} strokeWidth={1.8} aria-hidden="true" />
                      <span className="hidden sm:inline">Tip</span>
                    </button>
                  </div>

                  {tipOpen && (
                    <div className="mt-3 ml-9 bg-paper-2 rounded-xl px-4 py-3.5">
                      <p className="text-[0.875rem] text-ink-secondary leading-relaxed">
                        {action.tip}
                      </p>
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </section>
      </div>
    </div>
  )
}
