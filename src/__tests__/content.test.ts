import { describe, expect, it } from 'vitest'
import { allProblems, chapters, isUnlocked, nextProblem } from '../content'

describe('content', () => {
  it('문제 id 는 중복되지 않고 모든 문제에 테스트·힌트가 있다', () => {
    const ids = allProblems.map((p) => p.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const p of allProblems) {
      expect(p.tests.length, p.id).toBeGreaterThan(0)
      expect(p.hints.length, p.id).toBeGreaterThan(0)
      expect(p.starterCode, p.id).toContain('int main()')
    }
    expect(chapters).toHaveLength(3)
  })

  it('해금 규칙', () => {
    const none = () => false
    expect(isUnlocked(allProblems[0].id, none)).toBe(true)
    expect(isUnlocked(allProblems[1].id, none)).toBe(false)
    expect(isUnlocked(allProblems[1].id, (id) => id === allProblems[0].id)).toBe(true)
    expect(nextProblem(allProblems.at(-1)!.id)).toBeNull()
  })
})
