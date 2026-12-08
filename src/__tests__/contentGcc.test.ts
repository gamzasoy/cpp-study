/**
 * 문제 데이터 검증: 실제 g++ 로 컴파일해서 확인한다. g++ 가 없는 환경에서는 건너뛴다.
 * - 코딩/버그 헌트: 모범답안은 모든 테스트 통과, 시작 코드는 컴파일됨(버그 헌트 제외)
 * - 버그 헌트: 시작 코드는 테스트를 통과하지 못함 (버그가 정말 있는지)
 * - 출력 맞히기: 실제 출력이 정답 보기와 일치하고, 다른 보기와는 다름
 * - 코드 퍼즐: 정답 순서로 놓은 코드가 컴파일됨
 */
import { describe, expect, it } from 'vitest'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { allProblems } from '../content'
import { outputsMatch } from '../engine/grader'
import { SOLUTIONS } from './solutions'

const hasGpp = spawnSync('g++', ['--version']).status === 0
const dir = hasGpp ? mkdtempSync(join(tmpdir(), 'cpp-quest-')) : ''
let n = 0

function build(source: string): { ok: boolean; exe: string; err: string } {
  const id = n++
  const src = join(dir, `p${id}.cpp`)
  const exe = join(dir, `p${id}`)
  writeFileSync(src, source)
  const r = spawnSync('g++', ['-std=c++17', '-o', exe, src])
  return { ok: r.status === 0, exe, err: r.stderr.toString() }
}

function run(exe: string, input: string): string {
  return spawnSync(exe, { input, timeout: 3000 }).stdout.toString()
}

const wrapMain = (lines: string[]) => `#include <iostream>\nint main() {\n${lines.join('\n')}\nreturn 0;\n}\n`

describe.skipIf(!hasGpp)('g++ 로 문제 데이터 검증', () => {
  for (const p of allProblems) {
    it(p.id, () => {
      if (p.type === 'output') {
        const b = build(p.code)
        expect(b.ok, b.err).toBe(true)
        const out = run(b.exe, '')
        expect(outputsMatch(out, p.choices[p.answer]), `실제 출력: ${JSON.stringify(out)}`).toBe(true)
        p.choices.forEach((c, i) => i !== p.answer && expect(outputsMatch(out, c)).toBe(false))
      } else if (p.type === 'puzzle') {
        const src = p.lines[0].startsWith('#include') ? p.lines.join('\n') : wrapMain(p.lines)
        const b = build(src)
        expect(b.ok, b.err).toBe(true)
      } else {
        const solution = SOLUTIONS[p.id]
        expect(solution, `${p.id} 의 모범답안이 solutions.ts 에 없어요`).toBeDefined()
        const sol = build(solution)
        expect(sol.ok, sol.err).toBe(true)
        for (const t of p.tests) expect(outputsMatch(run(sol.exe, t.input), t.expected), `input=${t.input}`).toBe(true)

        const starter = build(p.starterCode)
        if (p.type === 'bugfix') {
          const buggyPasses = starter.ok && p.tests.every((t) => outputsMatch(run(starter.exe, t.input), t.expected))
          expect(buggyPasses, '버그 헌트 시작 코드가 이미 정답이에요').toBe(false)
        } else {
          expect(starter.ok, starter.err).toBe(true)
        }
      }
    }, 60_000)
  }
})
