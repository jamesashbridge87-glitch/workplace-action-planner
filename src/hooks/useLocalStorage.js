import { useState, useCallback } from 'react'
import { weeklyActions } from '../data/weeklyActions'

export function useLocalStorage(key, initialValue, validate) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      if (item === null) return initialValue
      const parsed = JSON.parse(item)
      // Wrong shape: use the default in memory only. Never overwrite storage on read.
      if (validate && !validate(parsed)) return initialValue
      return parsed
    } catch {
      return initialValue
    }
  })

  const setValue = useCallback((value) => {
    setStoredValue(prev => {
      const next = value instanceof Function ? value(prev) : value
      try {
        window.localStorage.setItem(key, JSON.stringify(next))
      } catch (error) {
        console.error('Error saving to localStorage:', error)
      }
      return next
    })
  }, [key])

  return [storedValue, setValue]
}

export const isPlainObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)

const validActionIds = new Set(weeklyActions.flatMap(w => w.actions.map(a => a.id)))

// Counts only action IDs that exist today, so old saved ticks cannot inflate progress.
export function getProgress(completedActions) {
  const totalActions = validActionIds.size
  const done = isPlainObject(completedActions) ? completedActions : {}
  const completedCount = [...validActionIds].filter(id => done[id]).length
  const percent = totalActions ? Math.min(100, Math.max(0, Math.round((completedCount / totalActions) * 100))) : 0
  return { totalActions, completedCount, percent }
}
