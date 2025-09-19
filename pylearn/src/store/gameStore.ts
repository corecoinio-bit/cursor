import { create } from 'zustand'

type Achievement = { code: string; name: string; earnedAt: string }

type GameState = {
  points: number
  streak: number
  achievements: Achievement[]
  unlocked: Record<string, boolean>
  addPoints: (delta: number) => void
  incrementStreak: () => void
  resetStreak: () => void
  unlock: (key: string) => void
  addAchievement: (a: Achievement) => void
}

const persisted = typeof window !== 'undefined' ? localStorage.getItem('pylearn:game') : null
const initial = persisted ? JSON.parse(persisted) : { points: 0, streak: 0, achievements: [], unlocked: { beginner: true } }

export const useGameStore = create<GameState>((set, get) => ({
  ...initial,
  addPoints: (delta) => {
    const next = { ...get(), points: get().points + delta }
    set(next); if (typeof window !== 'undefined') localStorage.setItem('pylearn:game', JSON.stringify(next))
  },
  incrementStreak: () => {
    const next = { ...get(), streak: get().streak + 1 }
    set(next); if (typeof window !== 'undefined') localStorage.setItem('pylearn:game', JSON.stringify(next))
  },
  resetStreak: () => {
    const next = { ...get(), streak: 0 }
    set(next); if (typeof window !== 'undefined') localStorage.setItem('pylearn:game', JSON.stringify(next))
  },
  unlock: (key) => {
    const next = { ...get(), unlocked: { ...get().unlocked, [key]: true } }
    set(next); if (typeof window !== 'undefined') localStorage.setItem('pylearn:game', JSON.stringify(next))
  },
  addAchievement: (a) => {
    if (get().achievements.some(x => x.code === a.code)) return
    const next = { ...get(), achievements: [...get().achievements, a] }
    set(next); if (typeof window !== 'undefined') localStorage.setItem('pylearn:game', JSON.stringify(next))
  },
}))