import { useState, useRef, useEffect } from 'react'
import { useLocalStorage, isPlainObject } from '../hooks/useLocalStorage'

const emptyDraft = { wentWell: '', awkward: '', tryNext: '', confidence: 5 }

export default function Journal({ journalEntries, onAddEntry }) {
  // Label the entry by how many reflections exist so far, capped at the 5-week plan.
  const currentWeek = journalEntries.length + 1
  const [draft, setDraft] = useLocalStorage('yau-journal-draft', emptyDraft, isPlainObject)
  const wentWell = typeof draft.wentWell === 'string' ? draft.wentWell : ''
  const awkward = typeof draft.awkward === 'string' ? draft.awkward : ''
  const tryNext = typeof draft.tryNext === 'string' ? draft.tryNext : ''
  const confidence = Number.isFinite(draft.confidence) ? Math.min(10, Math.max(1, draft.confidence)) : 5
  const setField = (field, value) => setDraft(prev => ({ ...emptyDraft, ...prev, [field]: value }))
  const [showPast, setShowPast] = useState(false)
  const [saved, setSaved] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  const handleSubmit = () => {
    if (saved || !wentWell.trim()) return
    onAddEntry({
      week: currentWeek,
      date: new Date().toISOString(),
      wentWell: wentWell.trim(),
      awkward: awkward.trim(),
      tryNext: tryNext.trim(),
      confidence,
    })
    setDraft(emptyDraft)
    setSaved(true)
    timer.current = setTimeout(() => setSaved(false), 2000)
  }

  const emoji = confidence >= 8 ? '🔥' : confidence >= 6 ? '🌱' : confidence >= 4 ? '💪' : '🫶'

  return (
    <div className="space-y-8 lg:space-y-10">
      <div>
        <h1 className="font-display text-[1.625rem] md:text-[2rem] font-bold text-ink leading-[1.15]">
          Weekly Journal
        </h1>
        <p className="text-[0.9375rem] text-ink-secondary mt-1">
          A few minutes to reflect on your week
        </p>
      </div>

      {/* Mobile Segmented Switch */}
      <div className="lg:hidden grid grid-cols-2 gap-1 p-1 bg-paper-2 rounded-xl border border-rule">
        <button
          type="button"
          onClick={() => setShowPast(false)}
          className={`min-h-[44px] rounded-lg text-[0.875rem] font-semibold whitespace-nowrap cursor-pointer transition-[background-color,color] duration-[120ms] ease-[var(--ease-out)] ${
            !showPast ? 'bg-navy text-ink-on-navy' : 'text-ink-secondary hover:text-ink'
          }`}
        >
          New Entry
        </button>
        <button
          type="button"
          onClick={() => setShowPast(true)}
          className={`min-h-[44px] rounded-lg text-[0.875rem] font-semibold whitespace-nowrap cursor-pointer transition-[background-color,color] duration-[120ms] ease-[var(--ease-out)] ${
            showPast ? 'bg-navy text-ink-on-navy' : 'text-ink-secondary hover:text-ink'
          }`}
        >
          Past ({journalEntries.length})
        </button>
      </div>

      {/* Desktop 12-Col Workbench: New Entry (Left) + Past Reflections (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

        {/* Left: New Reflection Form */}
        <section className={`${showPast ? 'hidden lg:block' : 'block'} lg:col-span-7`}>
          <div className="bg-surface-card border border-rule rounded-2xl p-5 md:p-7 space-y-6">
            <div className="pb-4 border-b border-rule">
              <h2 className="font-display text-[1.25rem] font-semibold text-ink">
                {currentWeek <= 5 ? `Week ${currentWeek} reflection` : 'Extra reflection'}
              </h2>
              <p className="text-[0.875rem] text-ink-muted mt-0.5">
                Take your time. There are no wrong answers.
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <label htmlFor="j-went-well" className="block text-[0.875rem] font-semibold text-ink mb-2">
                  What went well this week?
                </label>
                <textarea
                  id="j-went-well"
                  value={wentWell}
                  onChange={e => setField('wentWell', e.target.value)}
                  placeholder="Maybe you made someone laugh, or joined a conversation you normally wouldn't..."
                  className="input"
                  rows={3}
                />
              </div>

              <div>
                <label htmlFor="j-awkward" className="block text-[0.875rem] font-semibold text-ink mb-2">
                  What felt awkward?
                </label>
                <textarea
                  id="j-awkward"
                  value={awkward}
                  onChange={e => setField('awkward', e.target.value)}
                  placeholder="It's okay if things felt weird. That's how growth works..."
                  className="input"
                  rows={3}
                />
              </div>

              <div>
                <label htmlFor="j-try-next" className="block text-[0.875rem] font-semibold text-ink mb-2">
                  What will I try differently?
                </label>
                <textarea
                  id="j-try-next"
                  value={tryNext}
                  onChange={e => setField('tryNext', e.target.value)}
                  placeholder="One small thing you want to try next week..."
                  className="input"
                  rows={3}
                />
              </div>
            </div>

            <div className="pt-4 border-t border-rule space-y-3">
              <div className="flex items-center justify-between gap-3">
                <label htmlFor="j-confidence" className="text-[0.9375rem] font-semibold text-ink">
                  My confidence this week
                </label>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xl" aria-hidden="true">{emoji}</span>
                  <span className="font-display text-[1.5rem] font-bold text-navy tabular-nums">
                    {confidence}
                  </span>
                  <span className="text-[0.8125rem] text-ink-muted">/ 10</span>
                </div>
              </div>
              <input
                id="j-confidence"
                type="range"
                min="1"
                max="10"
                value={confidence}
                onChange={e => setField('confidence', parseInt(e.target.value))}
              />
              <div className="flex justify-between">
                <span className="text-[0.75rem] text-ink-muted">Not confident</span>
                <span className="text-[0.75rem] text-ink-muted">Very confident</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={saved || !wentWell.trim()}
              className={`w-full min-h-[48px] rounded-lg text-[0.9375rem] font-semibold whitespace-nowrap transition-[background-color,color] duration-[120ms] ease-[var(--ease-out)] ${
                saved
                  ? 'bg-complete text-ink-on-navy'
                  : wentWell.trim()
                  ? 'btn-primary'
                  : 'bg-paper-2 text-ink-muted border border-rule'
              }`}
            >
              {saved ? 'Saved!' : 'Save Reflection'}
            </button>
          </div>
        </section>

        {/* Right: Past Reflections Feed (flat divided entries, zero card-in-card) */}
        <section className={`${showPast ? 'block' : 'hidden lg:block'} lg:col-span-5`}>
          <div className="hidden lg:flex items-baseline justify-between gap-4 pb-3 border-b border-rule">
            <h2 className="font-display text-[1.125rem] font-semibold text-ink">
              Past reflections
            </h2>
            <span className="text-[0.8125rem] text-ink-muted tabular-nums">
              {journalEntries.length} saved
            </span>
          </div>

          {journalEntries.length === 0 ? (
            <div className="bg-paper-2/70 border border-rule rounded-xl p-6 lg:mt-4">
              <p className="text-[0.9375rem] font-semibold text-ink">
                No entries yet
              </p>
              <p className="text-[0.875rem] text-ink-muted mt-1 leading-relaxed">
                Complete your first week of actions, then come back here to reflect on it.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-rule border-b border-rule">
              {[...journalEntries].reverse().map((entry, i) => (
                <li key={i} className="py-5 space-y-3">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2">
                      <span className="text-[0.875rem] font-semibold text-ink">
                        Week {entry.week}
                      </span>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[0.75rem] font-semibold bg-navy-tint text-navy tabular-nums">
                        Confidence {entry.confidence}/10
                      </span>
                    </div>
                    <span className="text-[0.75rem] text-ink-muted">
                      {new Date(entry.date).toLocaleDateString('en-AU', { day: 'numeric', month: 'short' })}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {entry.wentWell && (
                      <div>
                        <p className="text-[0.75rem] font-semibold text-ink-muted">Went well</p>
                        <p className="text-[0.9375rem] text-ink leading-relaxed mt-0.5">{entry.wentWell}</p>
                      </div>
                    )}
                    {entry.awkward && (
                      <div>
                        <p className="text-[0.75rem] font-semibold text-ink-muted">Felt awkward</p>
                        <p className="text-[0.9375rem] text-ink leading-relaxed mt-0.5">{entry.awkward}</p>
                      </div>
                    )}
                    {entry.tryNext && (
                      <div>
                        <p className="text-[0.75rem] font-semibold text-ink-muted">Try next week</p>
                        <p className="text-[0.9375rem] text-ink leading-relaxed mt-0.5">{entry.tryNext}</p>
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}
