import { useState } from 'react'
import { Check } from 'lucide-react'
import { auditCategories, scaleLabels, getRecommendations } from '../data/auditQuestions'

export default function CultureAudit({ auditScores, onUpdateScores }) {
  const [showResults, setShowResults] = useState(false)
  const [currentCategory, setCurrentCategory] = useState(0)

  const allAnswered = auditCategories.every(cat =>
    cat.questions.every(q => auditScores[q.id] > 0)
  )

  const handleScore = (qid, score) => {
    onUpdateScores({ ...auditScores, [qid]: score })
  }

  const totalQuestions = auditCategories.reduce((n, c) => n + c.questions.length, 0)
  const answeredTotal = auditCategories.reduce((n, c) => n + c.questions.filter(q => auditScores[q.id] > 0).length, 0)
  const answeredPct = Math.round((answeredTotal / totalQuestions) * 100)
  const left = totalQuestions - answeredTotal

  const results = allAnswered ? getRecommendations(auditScores) : null

  if (showResults && results) {
    const pct = Math.round((results.overall / 5) * 100)
    return (
      <div className="space-y-8 lg:space-y-10">
        <div>
          <h1 className="font-display text-[1.625rem] md:text-[2rem] font-bold text-ink leading-[1.15]">
            Your Culture Score
          </h1>
          <p className="text-[0.9375rem] text-ink-secondary mt-1">
            Where you feel comfortable now, and which weeks will help most
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Single Navy Hero Score Card + Retake */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <section
              aria-label="Overall comfort score"
              className="bg-navy text-ink-on-navy rounded-2xl p-6 md:p-7"
            >
              <p className="text-[0.875rem] font-medium text-ink-on-navy-muted">
                Overall comfort score
              </p>
              <p className="font-display text-[3.25rem] md:text-[3.75rem] font-bold text-ink-on-navy leading-none mt-2.5 tabular-nums">
                {pct}
                <span className="text-[1.5rem] md:text-[1.75rem] font-semibold text-accent ml-0.5">%</span>
              </p>

              <div className="mt-5 h-2.5 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="w-full h-full rounded-full bg-accent transition-transform duration-[380ms] ease-[var(--ease-out)]"
                  style={{ transform: `translateX(-${100 - pct}%)` }}
                />
              </div>

              <p className="text-[0.9375rem] text-ink-on-navy mt-4 leading-relaxed">
                {pct >= 80 ? "You're doing really well! Keep building on your strengths." :
                 pct >= 60 ? "You have a solid start. Practising a few key areas will make a big difference." :
                 pct >= 40 ? "Good foundation. The weekly actions will help you grow fast." :
                 "Everyone starts somewhere. The fact you're here shows real courage."}
              </p>
            </section>

            <button
              type="button"
              onClick={() => { setShowResults(false); setCurrentCategory(0) }}
              className="btn-secondary w-full min-h-[48px] whitespace-nowrap"
            >
              Retake Audit
            </button>
          </div>

          {/* Right: Flat Divided Recommendations List */}
          <section className="lg:col-span-7">
            <h2 className="font-display text-[1.125rem] md:text-[1.25rem] font-semibold text-ink pb-3 border-b border-rule">
              Recommendations by area
            </h2>

            <ul className="divide-y divide-rule border-b border-rule">
              {results.recommendations.map(rec => (
                <li key={rec.category} className="py-4 md:py-5">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-[1rem] font-semibold text-ink">
                      {rec.category}
                    </h3>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[0.75rem] font-semibold shrink-0 whitespace-nowrap ${
                        rec.level === 'strong'
                          ? 'bg-complete-bg text-complete'
                          : rec.level === 'building'
                          ? 'bg-navy-tint text-navy'
                          : 'bg-paper-2 text-ink border border-rule-strong'
                      }`}
                    >
                      {rec.level === 'strong' ? 'Strong' : rec.level === 'building' ? 'Building' : 'Focus'}
                    </span>
                  </div>
                  <p className="text-[0.9375rem] text-ink-secondary mt-2 leading-relaxed">
                    {rec.message}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    )
  }

  const cat = auditCategories[currentCategory]
  const isLastCategory = currentCategory === auditCategories.length - 1

  return (
    <div className="space-y-8 lg:space-y-10">
      <div>
        <p className="text-[0.8125rem] font-semibold text-ink-muted">
          Part {currentCategory + 1} of {auditCategories.length} · {cat.name}
        </p>
        <h1 className="font-display text-[1.625rem] md:text-[2rem] font-bold text-ink mt-1 leading-[1.15]">
          Culture Audit
        </h1>
        <p className="text-[0.9375rem] text-ink-secondary mt-1">
          Rate how comfortable you feel in each situation (1 to 5)
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Rail: Progress + Category Steps */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
          <div className="bg-surface-card border border-rule rounded-xl p-4 space-y-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[0.8125rem] font-medium text-ink-secondary">
                Questions answered
              </span>
              <span className="text-[0.875rem] font-semibold text-ink tabular-nums">
                {answeredTotal}/{totalQuestions}
              </span>
            </div>
            <div
              className="h-2 rounded-full bg-paper-2 overflow-hidden"
              role="progressbar"
              aria-label="Questions answered"
              aria-valuemin={0}
              aria-valuemax={totalQuestions}
              aria-valuenow={answeredTotal}
            >
              <div
                className="w-full h-full rounded-full bg-navy transition-transform duration-[380ms] ease-[var(--ease-out)]"
                style={{ transform: `translateX(-${100 - answeredPct}%)` }}
              />
            </div>
          </div>

          {/* Mobile Horizontal Category Pills */}
          <div className="lg:hidden flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
            {auditCategories.map((c, i) => {
              const done = c.questions.every(q => auditScores[q.id] > 0)
              const active = currentCategory === i
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCurrentCategory(i)}
                  className={`min-h-[44px] px-3.5 rounded-lg text-[0.8125rem] font-semibold whitespace-nowrap inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-[background-color,color,border-color] duration-[120ms] ease-[var(--ease-out)] ${
                    active
                      ? 'bg-navy text-ink-on-navy'
                      : done
                      ? 'bg-complete-bg text-complete border border-complete/20'
                      : 'bg-surface-card text-ink-secondary border border-rule hover:text-ink'
                  }`}
                >
                  <span>{c.name}</span>
                  {done && !active && <Check size={14} strokeWidth={2.5} aria-hidden="true" />}
                </button>
              )
            })}
          </div>

          {/* Desktop Vertical Category List */}
          <div className="hidden lg:block divide-y divide-rule border-y border-rule">
            {auditCategories.map((c, i) => {
              const done = c.questions.every(q => auditScores[q.id] > 0)
              const active = currentCategory === i
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCurrentCategory(i)}
                  className={`w-full min-h-[46px] px-3 py-2.5 text-left text-[0.875rem] font-semibold flex items-center justify-between gap-2 whitespace-nowrap cursor-pointer transition-[background-color,color] duration-[120ms] ease-[var(--ease-out)] ${
                    active
                      ? 'bg-navy-tint/70 text-navy'
                      : 'text-ink-secondary hover:text-ink hover:bg-paper-2/70'
                  }`}
                >
                  <span>{i + 1}. {c.name}</span>
                  {done && (
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-complete-bg text-complete">
                      <Check size={12} strokeWidth={2.5} aria-hidden="true" />
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          {/* Quick jump to results only when NOT already on the last category (avoids duplicate button) */}
          {allAnswered && !isLastCategory && (
            <button
              type="button"
              onClick={() => setShowResults(true)}
              className="btn-primary w-full min-h-[48px] whitespace-nowrap"
            >
              See My Results
            </button>
          )}
        </div>

        {/* Right Column: Flat Divided Questions + Navigation */}
        <div className="lg:col-span-8 space-y-6">
          <div className="divide-y divide-rule border-y border-rule">
            {cat.questions.map(q => (
              <div key={q.id} className="py-5 md:py-6">
                <p className="text-[1rem] font-medium text-ink mb-4 leading-relaxed">
                  {q.text}
                </p>
                <div className="grid grid-cols-5 gap-2" role="group" aria-label={q.text}>
                  {[1, 2, 3, 4, 5].map(score => {
                    const selected = auditScores[q.id] === score
                    return (
                      <button
                        key={score}
                        type="button"
                        onClick={() => handleScore(q.id, score)}
                        aria-pressed={selected}
                        aria-label={`Score ${score} of 5`}
                        className={`min-h-[48px] rounded-lg text-[1rem] font-semibold cursor-pointer transition-[background-color,color,border-color] duration-[120ms] ease-[var(--ease-out)] ${
                          selected
                            ? 'bg-navy text-ink-on-navy border border-navy'
                            : 'bg-surface-card text-ink border border-rule-strong hover:bg-paper-2'
                        }`}
                      >
                        {score}
                      </button>
                    )
                  })}
                </div>
                <div className="flex justify-between mt-2">
                  <span className="text-[0.75rem] text-ink-muted">{scaleLabels[0]}</span>
                  <span className="text-[0.75rem] text-ink-muted">{scaleLabels[4]}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            {currentCategory > 0 && (
              <button
                type="button"
                onClick={() => setCurrentCategory(currentCategory - 1)}
                className="btn-secondary flex-1 min-h-[48px] whitespace-nowrap"
              >
                Back
              </button>
            )}
            {!isLastCategory ? (
              <button
                type="button"
                onClick={() => setCurrentCategory(currentCategory + 1)}
                className="btn-primary flex-1 min-h-[48px] whitespace-nowrap"
              >
                Next
              </button>
            ) : allAnswered ? (
              <button
                type="button"
                onClick={() => setShowResults(true)}
                className="btn-primary flex-1 min-h-[48px] whitespace-nowrap"
              >
                See My Results
              </button>
            ) : (
              <button
                type="button"
                disabled
                className="flex-1 min-h-[48px] rounded-lg text-[0.9375rem] font-semibold bg-paper-2 text-ink-muted border border-rule whitespace-nowrap"
              >
                {left} left to answer
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
