import type { TestCase } from '../types'
import type { Runner, RunResult } from './runner'

/** 줄 끝 공백, 마지막 빈 줄, Windows 줄바꿈 차이는 무시한다 (초보자가 억울하지 않게). */
export function normalizeOutput(s: string): string {
  return s
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .replace(/\n+$/, '')
}

export function outputsMatch(actual: string, expected: string): boolean {
  return normalizeOutput(actual) === normalizeOutput(expected)
}

export type TestStatus = 'pass' | 'fail' | 'runtime-error' | 'timeout'

export interface TestReport {
  index: number
  input: string
  expected: string
  actual: string
  status: TestStatus
}

export type GradeResult =
  | { kind: 'compile-error'; compileOutput: string }
  | { kind: 'graded'; passed: boolean; tests: TestReport[] }

export function judgeTest(index: number, test: TestCase, run: RunResult): TestReport {
  let status: TestStatus
  if (run.timedOut) status = 'timeout'
  else if (run.exitCode !== null && run.exitCode !== 0) status = 'runtime-error'
  else status = outputsMatch(run.stdout, test.expected) ? 'pass' : 'fail'
  return { index, input: test.input, expected: test.expected, actual: run.stdout, status }
}

/**
 * 테스트를 하나씩 실행한다. 첫 실패에서 멈춰서 초보자가 한 번에 하나의 문제에 집중하게 한다.
 */
export async function grade(runner: Runner, source: string, tests: TestCase[]): Promise<GradeResult> {
  const reports: TestReport[] = []
  for (const [i, test] of tests.entries()) {
    const run = await runner.run(source, test.input)
    if (!run.compiled) return { kind: 'compile-error', compileOutput: run.compileOutput }
    const report = judgeTest(i, test, run)
    reports.push(report)
    if (report.status !== 'pass') return { kind: 'graded', passed: false, tests: reports }
  }
  return { kind: 'graded', passed: true, tests: reports }
}
