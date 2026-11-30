import { useState, useRef, useEffect } from 'react'
import { Plus } from 'lucide-react'
import { useLocalStorage, isPlainObject } from '../hooks/useLocalStorage'

export default function Goals({ goals, onUpdateGoals }) {
  const [draft, setDraft] = useLocalStorage('yau-goals-draft', null, v => v === null || isPlainObject(v))
  const [saved, setSaved] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  const normaliseWeekly = (arr) => Array.from({ length: 5 }, (_, i) => (Array.isArray(arr) && typeof arr[i] === 'string' ? arr[i] : ''))
  const vision = typeof draft?.vision === 'string' ? draft.vision : (typeof goals.belongingVision === 'string' ? goals.belongingVision : '')
  const weeklyGoals = normaliseWeekly(draft?.weeklyGoals ?? goals.weeklyGoals)

  const setVision = (fn) => setDraft(prev => {
    const cur = typeof prev?.vision === 'string' ? prev.vision : vision
    const next = typeof fn === 'function' ? fn(cur) : fn
    return { vision: next, weeklyGoals: normaliseWeekly(prev?.weeklyGoals ?? weeklyGoals) }
  })

  const updateGoal = (i, val) => setDraft(prev => {
    const u = normaliseWeekly(prev?.weeklyGoals ?? weeklyGoals)
    u[i] = val
    return { vision: typeof prev?.vision === 'string' ? prev.vision : vision, weeklyGoals: u }
  })

  const handleSave = () => {
    onUpdateGoals({
      belongingVision: vision.trim(),
      weeklyGoals: weeklyGoals.map(g => g.trim()),
      lastUpdated: new Date().toISOString(),
    })
    setDraft(null)
    setSaved(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setSaved(false), 2000)
  }

  const prompts = [
    "I want to feel comfortable enough to...",
    "By the end of 5 weeks, I hope I can...",
    "The moment I'll know I belong is when...",
    "I want my colleagues to see me as..."
  ]

  const weekDesc = [
    "First Days & Foundations. Say g'day, use the 3-Part Intro.",
    "Everyday Conversations. Small talk, emails, meetings.",
    "Social Situations. Lunches, drinks, building relationships.",
    "Professional Conversations. Feedback, requests, difficult chats.",
    "Slang, Humour & Identity. Speak naturally. You belong."
  ]

  const placeholders = [
    "e.g. Use the 3-Part Intro with 3 new people",
    "e.g. Use the Small Talk Formula each day",
    "e.g. Stay 30 mins at Friday drinks or coffee",
    "e.g. Try the Feedback Sandwich with a colleague",
    "e.g. Use 3 Aussie slang terms naturally"
  ]

  return (
    <div className="space-y-8 lg:space-y-10">
      <div>
        <h1 className="font-display text-[1.625rem] md:text-[2rem] font-bold text-ink leading-[1.15]">
          Your Goals
        </h1>
        <p className="text-[0.9375rem] text-ink-secondary mt-1">
          What does belonging at work look like for you?
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Belonging Vision + Flat Starter Prompts */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
          <div className="bg-surface-card border border-rule rounded-2xl p-5 md:p-6 space-y-3">
            <label htmlFor="goals-vision" className="block font-display text-[1.125rem] font-semibold text-ink">
              Your belonging vision
            </label>
            <p className="text-[0.875rem] text-ink-secondary leading-relaxed">
              Imagine your ideal workday where you feel completely at home. What does that look like?
            </p>
            <textarea
              id="goals-vision"
              value={vision}
              onChange={e => setVision(e.target.value)}
              placeholder="For me, belonging would look like..."
              className="input"
              rows={4}
            />
          </div>

          <div>
            <p className="text-[0.8125rem] font-semibold text-ink-secondary mb-2">
              Need an idea? Tap a sentence to add it:
            </p>
            <div className="divide-y divide-rule border-y border-rule">
              {prompts.map((p, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setVision(prev => prev ? `${prev}\n${p}` : p)}
                  className="w-full min-h-[44px] py-2.5 px-2 text-left text-[0.875rem] text-ink-secondary hover:text-navy hover:bg-paper-2/70 flex items-center justify-between gap-3 cursor-pointer transition-[background-color,color] duration-[120ms] ease-[var(--ease-out)]"
                >
                  <span>&ldquo;{p}&rdquo;</span>
                  <Plus size={15} className="shrink-0 text-ink-muted" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Flat Divided Weekly Goals */}
        <div className="lg:col-span-7 space-y-6">
          <h2 className="font-display text-[1.125rem] md:text-[1.25rem] font-semibold text-ink pb-3 border-b border-rule">
            Weekly goals
          </h2>

          <div className="divide-y divide-rule border-b border-rule">
            {[1, 2, 3, 4, 5].map((week, i) => (
              <div key={week} className="py-4 space-y-2.5">
                <label
                  htmlFor={`goal-week-${week}`}
                  className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-3"
                >
                  <span className="text-[0.9375rem] font-semibold text-ink shrink-0">
                    Week {week}
                  </span>
                  <span className="text-[0.8125rem] text-ink-muted">
                    {weekDesc[i]}
                  </span>
                </label>
                <input
                  type="text"
                  id={`goal-week-${week}`}
                  value={weeklyGoals[i]}
                  onChange={e => updateGoal(i, e.target.value)}
                  placeholder={placeholders[i]}
                  className="input min-h-[46px]"
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleSave}
            className={`w-full min-h-[48px] rounded-lg text-[0.9375rem] font-semibold whitespace-nowrap cursor-pointer transition-[background-color,color] duration-[120ms] ease-[var(--ease-out)] ${
              saved ? 'bg-complete text-ink-on-navy' : 'btn-primary'
            }`}
          >
            {saved ? 'Saved!' : 'Save Goals'}
          </button>

          {goals.lastUpdated && (
            <p className="text-[0.75rem] text-ink-muted text-center">
              Last saved {new Date(goals.lastUpdated).toLocaleDateString('en-AU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
