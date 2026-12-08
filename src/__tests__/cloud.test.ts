import { beforeEach, describe, expect, it, vi } from 'vitest'

const memoryStorage = (() => {
  const m = new Map<string, string>()
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
  }
})()
vi.stubGlobal('localStorage', memoryStorage)
vi.stubGlobal('window', { localStorage: memoryStorage })

const { mergeProgress } = await import('../lib/merge')
const { Syncer, useCloud } = await import('../lib/cloud')
const { useProgress } = await import('../store/progress')
type Saved = import('../lib/merge').SavedProgress

const base = (patch: Partial<Saved> = {}): Saved => ({
  xp: 0,
  streak: 0,
  lastStudyDate: null,
  problems: {},
  drafts: {},
  badges: {},
  labs: {},
  ...patch,
})
const done = (earnedXp: number) => ({ completed: true, hintsUsed: 0, earnedXp, attempts: 1 })

describe('진행 상황 합치기', () => {
  it('양쪽에서 푼 문제를 모두 남기고 XP 를 정확히 더한다', () => {
    const local = base({ xp: 30, problems: { a: done(10), b: done(20) } })
    const remote = base({ xp: 35, problems: { a: done(10), c: done(25) } })
    const m = mergeProgress(local, remote)
    expect(Object.keys(m.problems).sort()).toEqual(['a', 'b', 'c'])
    expect(m.xp).toBe(55)
  })

  it('한쪽에서만 해결한 문제는 해결로, 둘 다 못 풀었으면 힌트를 더 많이 쓴 쪽으로', () => {
    const local = base({ problems: { a: { completed: false, hintsUsed: 2, earnedXp: 0 }, b: { completed: false, hintsUsed: 0, earnedXp: 0 } } })
    const remote = base({ xp: 15, problems: { a: done(15), b: { completed: false, hintsUsed: 1, earnedXp: 0, attempts: 3 } } })
    const m = mergeProgress(local, remote)
    expect(m.problems.a.completed).toBe(true)
    expect(m.problems.b).toEqual({ completed: false, hintsUsed: 1, earnedXp: 0, attempts: 3 })
    expect(m.xp).toBe(15)
  })

  it('메모리 실험 XP 도 더하고, 배지는 더 이른 날짜를 남긴다', () => {
    const local = base({ badges: { first: '2026-12-05' } })
    const remote = base({ xp: 15, labs: { variables: '2026-12-01' }, badges: { first: '2026-12-01', lab: '2026-12-01' } })
    const m = mergeProgress(local, remote)
    expect(m.labs).toEqual({ variables: '2026-12-01' })
    expect(m.xp).toBe(15)
    expect(m.badges).toEqual({ first: '2026-12-01', lab: '2026-12-01' })
  })

  it('스트릭은 더 최근에 공부한 쪽을 따른다', () => {
    const local = base({ streak: 9, lastStudyDate: '2026-12-01' })
    const remote = base({ streak: 2, lastStudyDate: '2026-12-07' })
    expect(mergeProgress(local, remote)).toMatchObject({ streak: 2, lastStudyDate: '2026-12-07' })
    expect(mergeProgress(remote, local)).toMatchObject({ streak: 2, lastStudyDate: '2026-12-07' })
  })

  it('작성 중인 코드는 이 기기 것이 우선', () => {
    const m = mergeProgress(base({ drafts: { a: 'local' } }), base({ drafts: { a: 'remote', b: 'only remote' } }))
    expect(m.drafts).toEqual({ a: 'local', b: 'only remote' })
  })

  it('같은 것끼리 합치면 그대로', () => {
    const s = base({ xp: 30, streak: 1, lastStudyDate: '2026-12-08', problems: { a: done(30) }, badges: { first: '2026-12-08' } })
    expect(mergeProgress(s, s)).toEqual(s)
  })
})

describe('동기화', () => {
  beforeEach(() => {
    useProgress.getState().reset()
    useCloud.setState({ status: 'signedOut', error: null })
  })

  it('서버 것과 합쳐서 화면에 반영하고, 합친 결과를 서버에 올린다', async () => {
    useProgress.setState({ xp: 10, problems: { 'basic-01': done(10) } })
    let server: Saved | null = base({ xp: 20, problems: { 'basic-02': done(20) } })
    const save = vi.fn(async (_id: string, d: Saved) => void (server = d))
    const syncer = new Syncer({ load: async () => server, save }, 'u1')
    await syncer.sync()
    expect(useProgress.getState().xp).toBe(30)
    expect(save).toHaveBeenCalledTimes(1)
    expect(Object.keys(server!.problems).sort()).toEqual(['basic-01', 'basic-02'])
    expect(useCloud.getState().status).toBe('synced')

    // 바뀐 게 없으면 다시 올리지 않는다
    await syncer.sync()
    expect(save).toHaveBeenCalledTimes(1)
  })

  it('서버가 비어 있으면 이 기기 것을 그대로 올린다', async () => {
    useProgress.setState({ xp: 10, problems: { 'basic-01': done(10) } })
    const save = vi.fn(async () => {})
    await new Syncer({ load: async () => null, save }, 'u1').sync()
    expect(save).toHaveBeenCalledWith('u1', expect.objectContaining({ xp: 10 }))
  })

  it('동시에 여러 번 불러도 한 번 돌고, 도중에 온 요청은 끝난 뒤 한 번 더', async () => {
    let loads = 0
    const syncer = new Syncer({ load: async () => (loads++, null), save: async () => {} }, 'u1')
    const first = syncer.sync()
    void syncer.sync()
    void syncer.sync()
    await first
    await vi.waitFor(() => expect(loads).toBe(2))
  })

  it('서버 오류는 상태에 표시하고 진행 상황은 건드리지 않는다', async () => {
    useProgress.setState({ xp: 10 })
    await new Syncer({ load: async () => Promise.reject(new Error('네트워크 오류')), save: async () => {} }, 'u1').sync()
    expect(useCloud.getState()).toMatchObject({ status: 'error', error: '네트워크 오류' })
    expect(useProgress.getState().xp).toBe(10)
  })

  it('합친 뒤 새로 조건을 채운 배지를 지급한다', async () => {
    useProgress.setState({ problems: {} })
    const server = base({ xp: 10, problems: { 'basic-01': done(10) } })
    await new Syncer({ load: async () => server, save: async () => {} }, 'u1').sync()
    expect(useProgress.getState().badges).toHaveProperty('first-step')
  })
})
