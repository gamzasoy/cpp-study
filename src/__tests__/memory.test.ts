import { describe, expect, it } from 'vitest'
import {
  applyOp,
  computeFrames,
  emptyState,
  pointerAddress,
  sizeOf,
  STACK_BASE,
  HEAP_BASE,
  type MemOp,
  type MemState,
} from '../engine/memory'
import { memoryScenarios } from '../content/memoryScenarios'

const run = (ops: MemOp[]): MemState => ops.reduce(applyOp, emptyState())

describe('memory engine', () => {
  it('크기 계산', () => {
    expect(sizeOf('int')).toBe(4)
    expect(sizeOf('int*')).toBe(8)
    expect(sizeOf('int[3]')).toBe(12)
  })

  it('변수 선언은 주소를 크기만큼 늘린다', () => {
    const s = run([
      { op: 'push', frame: 'main' },
      { op: 'decl', id: 'a', name: 'a', type: 'int', value: 1 },
      { op: 'decl', id: 'p', name: 'p', type: 'int*', value: { ptr: 'a' } },
      { op: 'decl', id: 'b', name: 'b', type: 'int' },
    ])
    expect(s.boxes.a.addr).toBe(STACK_BASE)
    expect(s.boxes.p.addr).toBe(STACK_BASE + 4)
    expect(s.boxes.b.addr).toBe(STACK_BASE + 12)
    expect(s.boxes.b.value).toBeUndefined() // 초기화 안 됨
    expect(pointerAddress(s, { ptr: 'a' })).toBe(STACK_BASE)
  })

  it('이전 상태를 바꾸지 않는다 (불변)', () => {
    const a = run([{ op: 'push', frame: 'main' }, { op: 'decl', id: 'x', name: 'x', type: 'int[2]', value: [1, 2] }])
    const b = applyOp(a, { op: 'set', id: 'x', index: 1, value: 9 })
    expect(a.boxes.x.value).toEqual([1, 2])
    expect(b.boxes.x.value).toEqual([1, 9])
    expect(pointerAddress(b, { ptr: 'x', index: 1 })).toBe(STACK_BASE + 4)
  })

  it('참조는 같은 상자에 이름표를 붙이고, 함수가 끝나면 그 이름표만 떼어진다', () => {
    const s = run([
      { op: 'push', frame: 'main' },
      { op: 'decl', id: 'x', name: 'x', type: 'int', value: 1 },
      { op: 'push', frame: 'f' },
      { op: 'alias', id: 'x', name: 'a' },
      { op: 'decl', id: 't', name: 't', type: 'int', value: 0 },
    ])
    expect(s.boxes.x.labels.map((l) => l.name)).toEqual(['x', 'a'])
    const after = applyOp(s, { op: 'pop' })
    expect(after.boxes.x.labels.map((l) => l.name)).toEqual(['x'])
    expect(after.boxes.t).toBeUndefined()
    expect(after.nextStack).toBe(STACK_BASE + 4) // f 의 자리를 다시 쓸 수 있음
  })

  it('new/delete 는 힙 상자를 만들고 해제됨으로 표시한다', () => {
    const s = run([
      { op: 'push', frame: 'main' },
      { op: 'new', id: 'h', type: 'int', value: 3 },
      { op: 'delete', id: 'h' },
    ])
    expect(s.boxes.h).toMatchObject({ heap: true, freed: true, addr: HEAP_BASE })
  })

  it('잘못된 시나리오는 오류', () => {
    expect(() => run([{ op: 'decl', id: 'a', name: 'a', type: 'int' }])).toThrow()
    expect(() => run([{ op: 'push', frame: 'm' }, { op: 'set', id: 'nope', value: 1 }])).toThrow()
  })

  it('바뀐 칸 키를 기록한다', () => {
    const frames = computeFrames([
      { line: 1, ops: [{ op: 'push', frame: 'main' }], note: '' },
      { line: 2, ops: [{ op: 'decl', id: 'arr', name: 'arr', type: 'int[2]', value: [1, 2] }], note: '' },
      { line: 3, ops: [{ op: 'set', id: 'arr', index: 1, value: 5 }], note: '' },
    ])
    expect([...frames[2].changed]).toEqual(['arr[1]'])
  })
})

describe('memory scenarios', () => {
  it('id 가 겹치지 않는다', () => {
    const ids = memoryScenarios.map((m) => m.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  for (const m of memoryScenarios) {
    it(`${m.id}: 끝까지 재생되고 데이터가 올바르다`, () => {
      const frames = computeFrames(m.steps)
      expect(frames.at(-1)!.state.frames, '마지막에는 모든 프레임이 닫혀야 해요').toHaveLength(0)
      const lineCount = m.code.split('\n').length
      for (const step of m.steps) {
        expect(step.line).toBeGreaterThanOrEqual(1)
        expect(step.line).toBeLessThanOrEqual(lineCount)
        expect(step.note.length).toBeGreaterThan(0)
        if (step.predict) {
          expect(step.predict.answer).toBeLessThan(step.predict.choices.length)
          expect(new Set(step.predict.choices).size).toBe(step.predict.choices.length)
        }
      }
      expect(m.steps[0].predict, '첫 단계에는 예측 문제를 둘 수 없어요').toBeUndefined()
      expect(m.steps.some((s) => s.predict), '예측 문제가 하나 이상 있어야 해요').toBe(true)
    })
  }
})
