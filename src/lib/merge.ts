import type { ProblemProgress } from '../store/progress'
import { findScenario } from '../content/memoryScenarios'

/** 서버에 저장하는 진행 상황 (함수 없이 데이터만) */
export interface SavedProgress {
  xp: number
  streak: number
  lastStudyDate: string | null
  problems: Record<string, ProblemProgress>
  drafts: Record<string, string>
  badges: Record<string, string>
  labs: Record<string, string>
}

export function pickSaved(s: SavedProgress): SavedProgress {
  const { xp, streak, lastStudyDate, problems, drafts, badges, labs } = s
  return { xp, streak, lastStudyDate, problems, drafts, badges, labs }
}

const labXp = (id: string) => findScenario(id)?.xp ?? 0

/**
 * 두 기기의 진행 상황 합치기. 어느 쪽에서 푼 문제든 잃지 않는 것이 목표다.
 * - 문제·실험: 한쪽이라도 해결했으면 해결. XP 는 `local` 에 없던 해결분만큼 더한다
 * - 배지: 합집합, 받은 날짜는 더 이른 쪽
 * - 스트릭: 더 최근에 공부한 쪽을 따른다 (같은 날이면 더 긴 쪽)
 * - 작성 중인 코드: `local` 우선, 없는 것만 `remote` 에서 가져온다
 */
export function mergeProgress(local: SavedProgress, remote: SavedProgress): SavedProgress {
  let xp = local.xp
  const problems = { ...local.problems }
  for (const [id, r] of Object.entries(remote.problems)) {
    const l = problems[id]
    if (!l) {
      problems[id] = r
      if (r.completed) xp += r.earnedXp
    } else if (r.completed && !l.completed) {
      problems[id] = r
      xp += r.earnedXp
    } else if (!r.completed && !l.completed) {
      // 둘 다 아직 못 풀었으면 더 많이 쓴 힌트·시도 횟수를 기록
      problems[id] = {
        ...l,
        hintsUsed: Math.max(l.hintsUsed, r.hintsUsed),
        attempts: Math.max(l.attempts ?? 0, r.attempts ?? 0),
      }
    }
  }

  const labs = { ...local.labs }
  for (const [id, date] of Object.entries(remote.labs)) {
    if (!(id in labs)) {
      labs[id] = date
      xp += labXp(id)
    } else if (date < labs[id]) {
      labs[id] = date
    }
  }

  const badges = { ...local.badges }
  for (const [id, date] of Object.entries(remote.badges)) {
    if (!(id in badges) || date < badges[id]) badges[id] = date
  }

  const l = local.lastStudyDate ?? ''
  const r = remote.lastStudyDate ?? ''
  const streakFrom = r > l ? remote : l > r ? local : local.streak >= remote.streak ? local : remote

  return {
    // 계산이 어긋나 있더라도 XP 가 줄어들지는 않게
    xp: Math.max(xp, remote.xp),
    streak: streakFrom.streak,
    lastStudyDate: streakFrom.lastStudyDate,
    problems,
    drafts: { ...remote.drafts, ...local.drafts },
    badges,
    labs,
  }
}

/** 합쳐도 달라지는 게 없는지 (불필요한 저장을 줄이려고) */
export function sameProgress(a: SavedProgress, b: SavedProgress): boolean {
  return JSON.stringify(pickSaved(a)) === JSON.stringify(pickSaved(b))
}
