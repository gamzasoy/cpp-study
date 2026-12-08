/** 레벨 n → n+1 에 필요한 XP: 100, 150, 200, ... */
export function xpForNextLevel(level: number): number {
  return 100 + (level - 1) * 50
}

export interface LevelInfo {
  level: number
  /** 현재 레벨에서 쌓은 XP */
  current: number
  /** 다음 레벨까지 필요한 XP */
  needed: number
}

export function levelFromXp(totalXp: number): LevelInfo {
  let level = 1
  let rest = Math.max(0, totalXp)
  while (rest >= xpForNextLevel(level)) {
    rest -= xpForNextLevel(level)
    level++
  }
  return { level, current: rest, needed: xpForNextLevel(level) }
}

/** 힌트 1개당 25%씩 감소, 최소 30%는 보장 */
export function xpWithHints(baseXp: number, hintsUsed: number): number {
  const ratio = Math.max(0.3, 1 - hintsUsed * 0.25)
  return Math.round(baseXp * ratio)
}

/** 'YYYY-MM-DD' (로컬 시간 기준) */
export function toDateKey(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function nextStreak(prevStreak: number, lastDate: string | null, today: Date): number {
  const todayKey = toDateKey(today)
  if (lastDate === todayKey) return Math.max(prevStreak, 1)
  const yesterday = new Date(today)
  yesterday.setDate(today.getDate() - 1)
  if (lastDate === toDateKey(yesterday)) return prevStreak + 1
  return 1
}

/** 마지막 공부일이 어제보다 이전이면 스트릭이 끊긴 것으로 표시 */
export function displayStreak(streak: number, lastDate: string | null, today: Date): number {
  if (!lastDate) return 0
  const yesterday = new Date(today)
  yesterday.setDate(today.getDate() - 1)
  return lastDate === toDateKey(today) || lastDate === toDateKey(yesterday) ? streak : 0
}
