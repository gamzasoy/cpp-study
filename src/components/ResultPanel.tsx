import type { GradeResult, TestReport } from '../engine/grader'
import type { RunResult } from '../engine/runner'
import { explainCompileErrors } from '../engine/errorHints'

export type PanelState =
  | { kind: 'idle' }
  | { kind: 'running'; label: string }
  | { kind: 'error'; message: string }
  | { kind: 'run'; result: RunResult }
  | { kind: 'grade'; result: GradeResult; earnedXp: number }

function CompileErrors({ output }: { output: string }) {
  const hints = explainCompileErrors(output)
  return (
    <div className="result result-bad shake">
      <h3>🛠️ 컴파일 에러</h3>
      <ul className="error-hints">
        {hints.map((h, i) => (
          <li key={i}>
            {h.line !== null && <span className="line-badge">{h.line}번째 줄</span>} {h.message}
          </li>
        ))}
      </ul>
      <details>
        <summary>컴파일러 원본 메시지</summary>
        <pre className="raw">{output}</pre>
      </details>
    </div>
  )
}

const STATUS_TEXT: Record<TestReport['status'], string> = {
  pass: '통과',
  fail: '출력이 달라요',
  'runtime-error': '실행 중 에러 (프로그램이 비정상 종료됐어요)',
  timeout: '시간 초과 (무한 반복은 아닌지 확인해 보세요)',
}

function FailedTest({ test }: { test: TestReport }) {
  return (
    <div className="failed-test">
      <p>
        테스트 {test.index + 1}: <strong>{STATUS_TEXT[test.status]}</strong>
      </p>
      <div className="io-grid">
        {test.input && (
          <div>
            <h4>입력</h4>
            <pre>{test.input}</pre>
          </div>
        )}
        <div>
          <h4>기대한 출력</h4>
          <pre>{test.expected}</pre>
        </div>
        <div>
          <h4>내 출력</h4>
          <pre>{test.actual || '(아무것도 출력되지 않았어요)'}</pre>
        </div>
      </div>
    </div>
  )
}

export default function ResultPanel({ state }: { state: PanelState }) {
  switch (state.kind) {
    case 'idle':
      return <div className="result result-idle">코드를 작성하고 ▶ 실행 또는 ✅ 제출을 눌러 보세요.</div>
    case 'running':
      return <div className="result result-idle spinner">{state.label}</div>
    case 'error':
      return <div className="result result-bad">⚠️ {state.message}</div>
    case 'run': {
      const r = state.result
      if (!r.compiled) return <CompileErrors output={r.compileOutput} />
      return (
        <div className="result">
          <h3>▶ 실행 결과</h3>
          <pre>{r.stdout || '(출력 없음)'}</pre>
          {r.stderr && <pre className="raw">{r.stderr}</pre>}
          {r.timedOut && <p>⏱️ 시간 초과</p>}
        </div>
      )
    }
    case 'grade': {
      const g = state.result
      if (g.kind === 'compile-error') return <CompileErrors output={g.compileOutput} />
      if (g.passed) {
        return (
          <div className="result result-good">
            <h3>🎉 정답이에요! 테스트 {g.tests.length}개 모두 통과</h3>
            {state.earnedXp > 0 ? <p className="xp-gain">+{state.earnedXp} XP</p> : <p>이미 해결한 문제예요.</p>}
          </div>
        )
      }
      const failed = g.tests[g.tests.length - 1]
      return (
        <div className="result result-bad shake">
          <h3>
            ❌ 아쉬워요! ({g.tests.length - 1}개 통과)
          </h3>
          <FailedTest test={failed} />
        </div>
      )
    }
  }
}
