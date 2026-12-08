import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { nextStreak, toDateKey, xpWithHints } from '../lib/level'

interface ProblemProgress {
  completed: boolean
  hintsUsed: number
  earnedXp: number
}

interface ProgressState {
  xp: number
  streak: number
  lastStudyDate: string | null
  problems: Record<string, ProblemProgress>
  /** 문제별로 작성 중인 코드 */
  drafts: Record<string, string>

  revealHint: (problemId: string) => void
  saveDraft: (problemId: string, code: string) => void
  /** 문제 해결 처리. 처음 해결했을 때 받은 XP를 돌려주고, 이미 해결했으면 0 */
  complete: (problemId: string, baseXp: number, now?: Date) => number
  reset: () => void
}

const empty = (): ProblemProgress => ({ completed: false, hintsUsed: 0, earnedXp: 0 })

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      xp: 0,
      streak: 0,
      lastStudyDate: null,
      problems: {},
      drafts: {},

      revealHint: (id) =>
        set((s) => {
          const p = s.problems[id] ?? empty()
          if (p.completed) return s
          return { problems: { ...s.problems, [id]: { ...p, hintsUsed: p.hintsUsed + 1 } } }
        }),

      saveDraft: (id, code) => set((s) => ({ drafts: { ...s.drafts, [id]: code } })),

      complete: (id, baseXp, now = new Date()) => {
        const s = get()
        const p = s.problems[id] ?? empty()
        if (p.completed) return 0
        const earned = xpWithHints(baseXp, p.hintsUsed)
        set({
          xp: s.xp + earned,
          streak: nextStreak(s.streak, s.lastStudyDate, now),
          lastStudyDate: toDateKey(now),
          problems: { ...s.problems, [id]: { ...p, completed: true, earnedXp: earned } },
        })
        return earned
      },

      reset: () => set({ xp: 0, streak: 0, lastStudyDate: null, problems: {}, drafts: {} }),
    }),
    { name: 'cpp-quest-progress' },
  ),
)
