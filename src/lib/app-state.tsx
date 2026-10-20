import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from 'react'
import { usePersistentState } from '../hooks/usePersistentState'
import { pillars, totalItems, type PillarId } from '../data/guidelines'
import type { ActivityEntry, ActivityKind } from '../data/activity'

export type Role = 'admin' | 'contributor' | 'viewer'
export type Theme = 'light' | 'dark'

export const roleLabels: Record<Role, string> = {
  admin: 'Admin',
  contributor: 'Contributor',
  viewer: 'Viewer',
}

interface AppState {
  userName: string | null
  signIn: (name: string, role: Role) => void
  signOut: () => void
  role: Role
  setRole: (role: Role) => void
  checked: Record<string, true>
  toggleItem: (id: string) => void
  resetChecklist: () => void
  score: number
  checkedCount: number
  pillarProgress: (id: PillarId) => { done: number; total: number }
  activity: ActivityEntry[]
  logActivity: (kind: ActivityKind, text: string) => void
  theme: Theme
  setTheme: (theme: Theme) => void
}

const AppStateContext = createContext<AppState | null>(null)

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [userName, setUserName] = usePersistentState<string | null>('user', null)
  const [role, setRoleState] = usePersistentState<Role>('role', 'admin')
  const [checked, setChecked] = usePersistentState<Record<string, true>>('checklist', {})
  const [activity, setActivity] = usePersistentState<ActivityEntry[]>('activity', [])
  const [theme, setTheme] = usePersistentState<Theme>('theme', 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const actor = `${userName ?? 'Guest'} · ${roleLabels[role]}`

  const logActivity = useCallback(
    (kind: ActivityKind, text: string) => {
      setActivity((prev) =>
        [{ id: `u${Date.now()}`, kind, text, actor, at: new Date().toISOString() }, ...prev].slice(0, 40),
      )
    },
    [actor, setActivity],
  )

  const toggleItem = useCallback(
    (id: string) => {
      setChecked((prev) => {
        const next = { ...prev }
        if (next[id]) delete next[id]
        else next[id] = true
        return next
      })
    },
    [setChecked],
  )

  const value = useMemo<AppState>(() => {
    const checkedCount = Object.keys(checked).length
    return {
      userName,
      signIn: (name, nextRole) => {
        setUserName(name)
        setRoleState(nextRole)
      },
      signOut: () => setUserName(null),
      role,
      setRole: (next) => {
        setRoleState(next)
        setActivity((prev) =>
          [
            {
              id: `u${Date.now()}`,
              kind: 'access' as const,
              text: `Switched role to ${roleLabels[next]}`,
              actor: userName ?? 'Guest',
              at: new Date().toISOString(),
            },
            ...prev,
          ].slice(0, 40),
        )
      },
      checked,
      toggleItem,
      resetChecklist: () => setChecked({}),
      checkedCount,
      score: Math.round((checkedCount / totalItems) * 100),
      pillarProgress: (id) => {
        const pillar = pillars.find((p) => p.id === id)!
        return { done: pillar.items.filter((i) => checked[i.id]).length, total: pillar.items.length }
      },
      activity,
      logActivity,
      theme,
      setTheme,
    }
  }, [userName, role, checked, activity, theme, toggleItem, logActivity, setUserName, setRoleState, setChecked, setActivity, setTheme])

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
}

export function useAppState() {
  const ctx = useContext(AppStateContext)
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider')
  return ctx
}
