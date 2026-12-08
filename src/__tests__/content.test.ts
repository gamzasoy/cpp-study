import { describe, expect, it } from 'vitest'
import { allProblems, chapters, isUnlocked, nextProblem } from '../content'
import { problemKind } from '../types'

describe('content', () => {
  it('문제 id 는 중복되지 않고 모든 문제에 힌트가 있다', () => {
    const ids = allProblems.map((p) => p.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const p of allProblems) expect(p.hints.length, p.id).toBeGreaterThan(0)
    expect(chapters).toHaveLength(3)
  })

  it('유형별 데이터가 올바르다', () => {
    for (const p of allProblems) {
      if (p.type === 'output') {
        expect(p.answer, p.id).toBeGreaterThanOrEqual(0)
        expect(p.answer, p.id).toBeLessThan(p.choices.length)
        expect(new Set(p.choices).size, p.id).toBe(p.choices.length)
      } else if (p.type === 'puzzle') {
        expect(p.lines.length, p.id).toBeGreaterThanOrEqual(3)
        for (const d of p.distractors ?? []) expect(p.lines, p.id).not.toContain(d)
        for (const l of p.lines) expect(l, `${p.id}: 들여쓰기는 자동`).toBe(l.trim())
      } else {
        expect(p.tests.length, p.id).toBeGreaterThan(0)
        expect(p.starterCode, p.id).toContain('int main()')
      }
    }
  })

  it('월드마다 새 문제 유형이 하나씩 섞여 있다', () => {
    for (const c of chapters) {
      const kinds = new Set(c.problems.map(problemKind))
      expect([...kinds].sort(), `월드 ${c.id}`).toEqual(['bugfix', 'code', 'output', 'puzzle'])
    }
  })

  it('해금 규칙', () => {
    const none = () => false
    expect(isUnlocked(allProblems[0].id, none)).toBe(true)
    expect(isUnlocked(allProblems[1].id, none)).toBe(false)
    expect(isUnlocked(allProblems[1].id, (id) => id === allProblems[0].id)).toBe(true)
    // 이미 푼 문제는 앞 문제를 안 풀었어도 열림 (중간에 새 문제가 추가된 경우)
    expect(isUnlocked(allProblems[5].id, (id) => id === allProblems[5].id)).toBe(true)
    expect(nextProblem(allProblems.at(-1)!.id)).toBeNull()
  })
})
