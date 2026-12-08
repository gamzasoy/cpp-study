import { describe, expect, it } from 'vitest'
import { displayStreak, levelFromXp, nextStreak, xpWithHints } from '../lib/level'

describe('level', () => {
  it('XP → 레벨', () => {
    expect(levelFromXp(0)).toEqual({ level: 1, current: 0, needed: 100 })
    expect(levelFromXp(100)).toEqual({ level: 2, current: 0, needed: 150 })
    expect(levelFromXp(260)).toEqual({ level: 3, current: 10, needed: 200 })
  })

  it('힌트 사용 시 XP 감소, 최소 30%', () => {
    expect(xpWithHints(40, 0)).toBe(40)
    expect(xpWithHints(40, 1)).toBe(30)
    expect(xpWithHints(40, 5)).toBe(12)
  })

  it('스트릭', () => {
    const today = new Date(2026, 11, 8)
    expect(nextStreak(0, null, today)).toBe(1)
    expect(nextStreak(3, '2026-12-07', today)).toBe(4)
    expect(nextStreak(3, '2026-12-08', today)).toBe(3)
    expect(nextStreak(3, '2026-12-05', today)).toBe(1)
    expect(displayStreak(3, '2026-12-07', today)).toBe(3)
    expect(displayStreak(3, '2026-12-05', today)).toBe(0)
  })
})
