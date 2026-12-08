import { describe, expect, it } from 'vitest'
import { explainCompileErrors } from '../engine/errorHints'

const one = (line: string) => explainCompileErrors(line)[0]

describe('explainCompileErrors', () => {
  it('세미콜론 누락 (곧은 따옴표/굽은 따옴표 모두)', () => {
    expect(one("<source>:4:5: error: expected ';' before 'return'").message).toContain('세미콜론')
    expect(one('<source>:4:5: error: expected ‘;’ before ‘return’').message).toContain('세미콜론')
    expect(one("<source>:4:5: error: expected ';' before 'return'").line).toBe(4)
  })

  it('cout 미선언이면 include/std:: 안내', () => {
    expect(one("<source>:3:5: error: 'cout' was not declared in this scope").message).toContain('#include <iostream>')
  })

  it('일반 변수 미선언', () => {
    expect(one("<source>:6:18: error: 'total' was not declared in this scope").message).toContain('`total`')
  })

  it('포인터 산술 실수와 아래에 만든 함수', () => {
    expect(one("<source>:8:20: error: invalid operands of types 'int*' and 'int' to binary 'operator*'").message).toContain('*p')
    expect(one("<source>:6:5: error: 'addBonus' was not declared in this scope").message).toContain('함수라면')
  })

  it('클래스·상속·auto 에러', () => {
    expect(one("<source>:11:25: error: 'Greeter' is an inaccessible base of 'LoudGreeter'").message).toContain('public Greeter')
    expect(one("<source>:6:36: error: 'int P::s' is private within this context").message).toContain('private')
    expect(one("<source>:4:10: error: declaration of 'auto n' has no initializer").message).toContain('auto')
    expect(one("<source>:11:2: error: expected ';' after class definition").message).toContain('세미콜론')
  })

  it('중괄호, 따옴표, 연산자 방향', () => {
    expect(one("<source>:9:1: error: expected '}' at end of input").message).toContain('}')
    expect(one('<source>:3:18: error: missing terminating " character').message).toContain('따옴표')
    expect(one("<source>:5:14: error: no match for 'operator>>' (operand types are ...)").message).toContain('<<')
  })

  it('경고·노트 줄은 무시하고, 같은 설명은 한 번만', () => {
    const out = [
      "<source>: In function 'int main()':",
      "<source>:4:5: error: expected ';' before 'return'",
      "<source>:4:5: error: expected ';' before 'return'",
      '<source>:2:10: warning: unused variable',
      "<source>:1:1: note: something",
    ].join('\n')
    expect(explainCompileErrors(out)).toHaveLength(1)
  })

  it('모르는 에러는 원문을 보여준다', () => {
    expect(one('<source>:2:1: error: something weird').message).toContain('something weird')
  })

  it('에러 줄이 없으면 일반 안내', () => {
    expect(one('ld: link failed').line).toBeNull()
  })
})
