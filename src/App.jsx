import { useState } from 'react'
import { useLocalStorage, getProgress, isPlainObject } from './hooks/useLocalStorage'
import { LayoutDashboard, ListChecks, Compass, BookOpen, Target } from 'lucide-react'
import Dashboard from './components/Dashboard'
import WeeklyActions from './components/WeeklyActions'
import CultureAudit from './components/CultureAudit'
import Journal from './components/Journal'
import Goals from './components/Goals'

const tabs = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'actions', label: 'Actions', icon: ListChecks },
  { id: 'audit', label: 'Audit', icon: Compass },
  { id: 'journal', label: 'Journal', icon: BookOpen },
  { id: 'goals', label: 'Goals', icon: Target },
]

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [completedActions, setCompletedActions] = useLocalStorage('yau-actions', {}, isPlainObject)
  const [auditScores, setAuditScores] = useLocalStorage('yau-audit', {}, isPlainObject)
  const [journalEntries, setJournalEntries] = useLocalStorage('yau-journal', [], Array.isArray)
  const [goals, setGoals] = useLocalStorage('yau-goals', { belongingVision: '', weeklyGoals: ['', '', '', '', ''] }, isPlainObject)

  const { completedCount, totalActions, percent: overallPercent } = getProgress(completedActions)

  const handleToggleAction = (id) => {
    setCompletedActions(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const handleAddJournalEntry = (entry) => {
    setJournalEntries(prev => [...prev, entry])
  }

  const content = {
    dashboard: <Dashboard completedActions={completedActions} journalEntries={journalEntries} />,
    actions: <WeeklyActions completedActions={completedActions} onToggleAction={handleToggleAction} />,
    audit: <CultureAudit auditScores={auditScores} onUpdateScores={setAuditScores} />,
    journal: <Journal journalEntries={journalEntries} onAddEntry={handleAddJournalEntry} />,
    goals: <Goals goals={goals} onUpdateGoals={setGoals} />,
  }

  return (
    <div className="min-h-dvh bg-paper text-ink">
      {/* ─── Desktop Top Nav (Navy Product-UI anchor) ─── */}
      <header className="hidden md:block sticky top-0 z-50 bg-navy border-b border-white/10">
        <div className="max-w-[1120px] mx-auto px-8 lg:px-12 flex items-center h-16">
          <div className="flex items-center gap-3 mr-8 shrink-0">
            <img src="/yau-logo.png" alt="Your Aussie Uncle" className="w-9 h-9 rounded-lg shrink-0" />
            <span className="font-display text-[1rem] font-semibold text-ink-on-navy tracking-tight whitespace-nowrap">
              Your Aussie Uncle
            </span>
          </div>

          <nav className="flex items-center gap-1" aria-label="Main navigation">
            {tabs.map(tab => {
              const Icon = tab.icon
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative flex items-center gap-2 min-h-[44px] px-3.5 rounded-lg text-[0.875rem] font-medium whitespace-nowrap cursor-pointer transition-[background-color,color] duration-[120ms] ease-[var(--ease-out)] ${
                    active
                      ? 'bg-white/10 text-ink-on-navy'
                      : 'text-ink-on-navy-muted hover:text-ink-on-navy hover:bg-white/[0.06]'
                  }`}
                >
                  <Icon
                    size={16}
                    strokeWidth={active ? 2.2 : 1.7}
                    className={active ? 'text-accent' : ''}
                    aria-hidden="true"
                  />
                  {tab.label}
                  {active && (
                    <span className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-accent" aria-hidden="true" />
                  )}
                </button>
              )
            })}
          </nav>

          <div className="ml-auto flex items-center gap-3 pl-6 shrink-0">
            <span className="text-[0.8125rem] font-medium text-ink-on-navy-muted tabular-nums whitespace-nowrap">
              {completedCount}/{totalActions} done
            </span>
            <div className="w-24 h-1.5 rounded-full bg-white/15 overflow-hidden">
              <div
                className="w-full h-full rounded-full bg-accent transition-transform duration-[380ms] ease-[var(--ease-out)]"
                style={{ transform: `translateX(-${100 - overallPercent}%)` }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* ─── Content (rendered once) ─── */}
      <main className="px-4 sm:px-6 pt-5 pb-24 md:max-w-[1120px] md:mx-auto md:px-8 lg:px-12 md:py-10">
        {content[activeTab]}
      </main>

      {/* ─── Mobile Bottom Nav (12px labels, fits 320px without wrap) ─── */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-surface-card border-t border-rule pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-5 max-w-lg mx-auto px-1">
          {tabs.map(tab => {
            const Icon = tab.icon
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                aria-current={active ? 'page' : undefined}
                className="relative flex flex-col items-center justify-center min-h-[56px] py-1.5 px-0.5 whitespace-nowrap cursor-pointer"
              >
                {active && (
                  <span className="absolute top-0 left-3 right-3 h-[2.5px] rounded-b-full bg-navy" aria-hidden="true" />
                )}
                <Icon
                  size={20}
                  strokeWidth={active ? 2.2 : 1.6}
                  className={active ? 'text-navy' : 'text-ink-muted'}
                  aria-hidden="true"
                />
                <span
                  className={`text-[0.75rem] leading-tight mt-1 tracking-[-0.01em] ${
                    active ? 'font-semibold text-navy' : 'font-medium text-ink-muted'
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            )
          })}
        </div>
      </nav>
    </div>
  )
}

export default App
