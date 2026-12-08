import { describe, expect, it } from 'vitest'
import { autoIndent, correctPrefixLength, isPuzzleSolved, shuffle } from '../engine/localGrader'

describe('localGrader', () => {
  it('중괄호 깊이에 맞춰 들여쓰기', () => {
    expect(autoIndent(['int main() {', 'if (a) {', 'x;', '} else {', 'y;', '}', '}'])).toEqual([
      'int main() {',
      '    if (a) {',
      '        x;',
      '    } else {',
      '        y;',
      '    }',
      '}',
    ])
  })

  it('퍼즐 정답 판정과 첫 오답 위치', () => {
    const sol = ['a', 'b', 'c']
    expect(isPuzzleSolved(['a', '  b', 'c'], sol)).toBe(true)
    expect(isPuzzleSolved(['a', 'c', 'b'], sol)).toBe(false)
    expect(isPuzzleSolved(['a', 'b', 'c', 'd'], sol)).toBe(false)
    expect(correctPrefixLength(['a', 'c', 'b'], sol)).toBe(1)
  })

  it('셔플은 원래 순서와 다르게 섞는다', () => {
    const items = [1, 2, 3]
    const alwaysZero = () => 0.999 // 매번 원래 순서가 나오는 난수
    const out = shuffle(items, alwaysZero)
    expect(out).not.toEqual(items)
    expect([...out].sort()).toEqual(items)
    expect(shuffle([7, 7], alwaysZero)).toEqual([7, 7])
  })
})
