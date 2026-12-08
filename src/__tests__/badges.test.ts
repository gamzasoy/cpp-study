import { beforeEach, describe, expect, it } from 'vitest'
import { BADGES, newlyEarnedBadges } from '../lib/badges'
import { useProgress } from '../store/progress'
import { chapters } from '../content'
import { memoryScenarios } from '../content/memoryScenarios'

const day = new Date(2026, 11, 8)

describe('newlyEarnedBadges', () => {
  it('배지 id 는 중복되지 않는다', () => {
    expect(new Set(BADGES.map((b) => b.id)).size).toBe(BADGES.length)
  })

  it('이미 가진 배지는 다시 주지 않는다', () => {
    const ctx = { xp: 20, streak: 1, problems: { 'basic-01': { completed: true, hintsUsed: 0, attempts: 1 } } }
    expect(newlyEarnedBadges(ctx, {})).toEqual(['first-step', 'one-shot', 'self-made'])
    expect(newlyEarnedBadges(ctx, { 'first-step': '', 'one-shot': '', 'self-made': '' })).toEqual([])
  })

  it('레벨, 스트릭 배지', () => {
    const ids = newlyEarnedBadges({ xp: 450, streak: 7, problems: {} }, {})
    expect(ids).toEqual(['streak-3', 'streak-7', 'level-3'])
  })
})

describe('progress store 보상', () => {
  beforeEach(() => useProgress.getState().reset())

  it('첫 제출 정답이면 첫걸음/원샷/스스로 배지', () => {
    const s = useProgress.getState()
    s.recordAttempt('basic-01')
    const r = s.complete('basic-01', 20, day)
    expect(r).toEqual({ xp: 20, levelBefore: 1, levelAfter: 1, badges: ['first-step', 'one-shot', 'self-made'] })
    expect(Object.keys(useProgress.getState().badges)).toHaveLength(3)
    expect(useProgress.getState().complete('basic-01', 20, day)).toBeNull()
  })

  it('힌트·여러 번 시도 시 해당 배지 없음, 5번 이상이면 끈기 배지', () => {
    const s = useProgress.getState()
    s.revealHint('basic-01')
    for (let i = 0; i < 5; i++) s.recordAttempt('basic-01')
    expect(s.complete('basic-01', 20, day)!.badges).toEqual(['first-step', 'never-give-up'])
  })

  it('월드 클리어 배지', () => {
    const s = useProgress.getState()
    let last = null
    for (const p of chapters[0].problems) {
      s.recordAttempt(p.id)
      last = s.complete(p.id, p.xp, day)
    }
    expect(last!.badges).toContain('world-1')
    expect(useProgress.getState().badges).toHaveProperty('no-hint-5')
  })

  it('레벨업 정보', () => {
    useProgress.setState({ xp: 90 })
    expect(useProgress.getState().complete('basic-01', 20, day)).toMatchObject({ xp: 20, levelBefore: 1, levelAfter: 2 })
  })

  it('메모리 실험 완료 보상과 배지', () => {
    const s = useProgress.getState()
    const r = s.completeLab('variables', 15, day)
    expect(r).toMatchObject({ xp: 15, badges: ['lab-first'] })
    expect(useProgress.getState().completeLab('variables', 15, day)).toBeNull()
    let last = null
    for (const m of memoryScenarios.slice(1)) last = useProgress.getState().completeLab(m.id, m.xp, day)
    expect(last!.badges).toContain('lab-all')
    expect(useProgress.getState().xp).toBe(memoryScenarios.reduce((n, m) => n + m.xp, 0) - memoryScenarios[0].xp + 15)
  })

  it('모든 스테이지 클리어 배지', () => {
    const all = chapters.flatMap((c) => c.problems)
    const done = Object.fromEntries(all.slice(0, -1).map((p) => [p.id, { completed: true, hintsUsed: 1, earnedXp: 1 }]))
    useProgress.setState({ problems: done })
    const r = useProgress.getState().complete(all.at(-1)!.id, 10, day)
    expect(r!.badges).toContain('legend')
    expect(r!.badges).toContain(`world-${chapters.at(-1)!.id}`)
  })

  it('syncBadges 는 기존 진행 상황으로 배지를 지급', () => {
    useProgress.setState({ problems: { 'basic-01': { completed: true, hintsUsed: 1, earnedXp: 15 } } })
    useProgress.getState().syncBadges(day)
    expect(Object.keys(useProgress.getState().badges)).toEqual(['first-step'])
  })
})
