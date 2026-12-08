import { describe, expect, it } from 'vitest'
import { grade, normalizeOutput, outputsMatch } from '../engine/grader'
import type { Runner, RunResult } from '../engine/runner'

const ok = (stdout: string): RunResult => ({ compiled: true, compileOutput: '', stdout, stderr: '', exitCode: 0, timedOut: false })

describe('normalizeOutput', () => {
  it('줄 끝 공백, 마지막 줄바꿈, CRLF 를 무시한다', () => {
    expect(normalizeOutput('a  \r\nb\n\n')).toBe('a\nb')
    expect(outputsMatch('7\n', '7')).toBe(true)
    expect(outputsMatch(' 7', '7')).toBe(false) // 앞 공백은 의미 있음
  })
})

describe('grade', () => {
  const tests = [
    { input: '1 2', expected: '3' },
    { input: '5 5', expected: '10' },
  ]

  it('모든 테스트 통과', async () => {
    const runner: Runner = { run: async (_s, stdin) => ok(String(stdin.split(' ').map(Number).reduce((a, b) => a + b))) }
    const r = await grade(runner, '', tests)
    expect(r).toMatchObject({ kind: 'graded', passed: true })
  })

  it('첫 실패에서 멈춘다', async () => {
    let calls = 0
    const runner: Runner = { run: async () => (calls++, ok('3')) }
    const r = await grade(runner, '', [...tests, { input: '', expected: 'x' }])
    expect(calls).toBe(2)
    expect(r.kind === 'graded' && r.tests[1].status).toBe('fail')
  })

  it('컴파일 에러는 바로 보고', async () => {
    const runner: Runner = {
      run: async () => ({ compiled: false, compileOutput: 'err', stdout: '', stderr: '', exitCode: null, timedOut: false }),
    }
    expect(await grade(runner, '', tests)).toEqual({ kind: 'compile-error', compileOutput: 'err' })
  })

  it('런타임 에러와 시간 초과를 구분', async () => {
    const crash: Runner = { run: async () => ({ ...ok('3'), exitCode: 139 }) }
    const slow: Runner = { run: async () => ({ ...ok(''), timedOut: true }) }
    const a = await grade(crash, '', tests)
    const b = await grade(slow, '', tests)
    expect(a.kind === 'graded' && a.tests[0].status).toBe('runtime-error')
    expect(b.kind === 'graded' && b.tests[0].status).toBe('timeout')
  })
})
