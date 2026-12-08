import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { levelFromXp, nextStreak, toDateKey, xpWithHints } from '../lib/level'
import { newlyEarnedBadges } from '../lib/badges'

export interface ProblemProgress {
  completed: boolean
  hintsUsed: number
  earnedXp: number
  /** 제출 횟수 (이전 버전 저장 데이터에는 없을 수 있음) */
  attempts?: number
}

/** 문제를 처음 해결했을 때 받는 보상 */
export interface Reward {
  xp: number
  levelBefore: number
  levelAfter: number
  /** 이번에 새로 받은 배지 id */
  badges: string[]
}

interface ProgressState {
  xp: number
  streak: number
  lastStudyDate: string | null
  problems: Record<string, ProblemProgress>
  /** 문제별로 작성 중인 코드 */
  drafts: Record<string, string>
  /** 배지 id → 받은 날짜 */
  badges: Record<string, string>
  /** 완료한 메모리 실험 id → 완료 날짜 */
  labs: Record<string, string>

  revealHint: (problemId: string) => void
  saveDraft: (problemId: string, code: string) => void
  /** 제출할 때마다 호출 */
  recordAttempt: (problemId: string) => void
  /** 문제 해결 처리. 이미 해결한 문제면 null */
  complete: (problemId: string, baseXp: number, now?: Date) => Reward | null
  /** 메모리 실험 완료 처리. 이미 완료한 실험이면 null */
  completeLab: (labId: string, xp: number, now?: Date) => Reward | null
  /** 조건을 이미 만족한 배지를 조용히 지급 (이전 버전 사용자용) */
  syncBadges: (now?: Date) => void
  reset: () => void
}

type Snapshot = Pick<ProgressState, 'xp' | 'streak' | 'lastStudyDate' | 'problems' | 'badges' | 'labs'>

/** XP·스트릭을 올리고 새 배지를 지급한 뒤 보상 요약을 돌려준다 */
function award(
  s: Snapshot,
  set: (patch: Partial<ProgressState>) => void,
  xp: number,
  now: Date,
  patch: Partial<Pick<ProgressState, 'problems' | 'labs'>>,
): Reward {
  const next = {
    xp: s.xp + xp,
    streak: nextStreak(s.streak, s.lastStudyDate, now),
    lastStudyDate: toDateKey(now),
    problems: patch.problems ?? s.problems,
    labs: patch.labs ?? s.labs,
  }
  const badgeIds = newlyEarnedBadges(next, s.badges)
  const badges = { ...s.badges }
  for (const b of badgeIds) badges[b] = toDateKey(now)
  set({ ...next, badges })
  return { xp, levelBefore: levelFromXp(s.xp).level, levelAfter: levelFromXp(next.xp).level, badges: badgeIds }
}

const empty = (): ProblemProgress => ({ completed: false, hintsUsed: 0, earnedXp: 0, attempts: 0 })

const initial = { xp: 0, streak: 0, lastStudyDate: null, problems: {}, drafts: {}, badges: {}, labs: {} }

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      ...initial,

      revealHint: (id) =>
        set((s) => {
          const p = s.problems[id] ?? empty()
          if (p.completed) return s
          return { problems: { ...s.problems, [id]: { ...p, hintsUsed: p.hintsUsed + 1 } } }
        }),

      saveDraft: (id, code) => set((s) => ({ drafts: { ...s.drafts, [id]: code } })),

      recordAttempt: (id) =>
        set((s) => {
          const p = s.problems[id] ?? empty()
          if (p.completed) return s
          return { problems: { ...s.problems, [id]: { ...p, attempts: (p.attempts ?? 0) + 1 } } }
        }),

      complete: (id, baseXp, now = new Date()) => {
        const s = get()
        const p = s.problems[id] ?? empty()
        if (p.completed) return null
        const earned = xpWithHints(baseXp, p.hintsUsed)
        return award(s, set, earned, now, {
          problems: { ...s.problems, [id]: { ...p, completed: true, earnedXp: earned } },
        })
      },

      completeLab: (labId, xp, now = new Date()) => {
        const s = get()
        if (labId in s.labs) return null
        return award(s, set, xp, now, { labs: { ...s.labs, [labId]: toDateKey(now) } })
      },

      syncBadges: (now = new Date()) => {
        const s = get()
        const ids = newlyEarnedBadges(s, s.badges)
        if (ids.length === 0) return
        const badges = { ...s.badges }
        for (const b of ids) badges[b] = toDateKey(now)
        set({ badges })
      },

      reset: () => set(initial),
    }),
    { name: 'cpp-quest-progress' },
  ),
)
