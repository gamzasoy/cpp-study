import { useState } from 'react'
import type { CodeProblem } from '../types'
import type { Reward } from '../store/progress'
import { useProgress } from '../store/progress'
import { defaultRunner } from '../engine/runner'
import { grade } from '../engine/grader'
import { playSound } from '../lib/sound'
import CodeEditor from './CodeEditor'
import ResultPanel, { type PanelState } from './ResultPanel'

function errorMessage(e: unknown): string {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return '📴 지금은 오프라인이에요. 레슨 읽기와 출력 맞히기·코드 퍼즐은 계속 할 수 있지만, 코드 실행은 인터넷에 연결된 뒤에 할 수 있어요.'
  }
  const msg = e instanceof Error ? e.message : String(e)
  return `코드 실행 서버에 연결하지 못했어요. 인터넷 연결을 확인하고 잠시 후 다시 시도해 주세요. (${msg})`
}

interface Props {
  problem: CodeProblem
  /** 채점 결과를 알린다. 처음 해결했으면 보상을 돌려받는다 */
  onAttempt: (correct: boolean) => Reward | null
}

/** 코딩 문제와 버그 헌트 문제의 작업 공간: 에디터 + 실행/제출 */
export default function CodeWorkspace({ problem, onAttempt }: Props) {
  const draft = useProgress((s) => s.drafts[problem.id])
  const saveDraft = useProgress((s) => s.saveDraft)
  const [code, setCode] = useState(draft ?? problem.starterCode)
  const [stdin, setStdin] = useState(problem.tests[0]?.input ?? '')
  const [panel, setPanel] = useState<PanelState>({ kind: 'idle' })
  // 결과가 나올 때마다 증가시켜 결과 패널 애니메이션(흔들기 등)을 다시 재생
  const [resultKey, setResultKey] = useState(0)
  const busy = panel.kind === 'running'

  const onChange = (v: string) => {
    setCode(v)
    saveDraft(problem.id, v)
  }

  const onRun = async () => {
    setPanel({ kind: 'running', label: '컴파일하고 실행하는 중...' })
    try {
      setPanel({ kind: 'run', result: await defaultRunner.run(code, stdin) })
      setResultKey((k) => k + 1)
    } catch (e) {
      setPanel({ kind: 'error', message: errorMessage(e) })
    }
  }

  const onSubmit = async () => {
    setPanel({ kind: 'running', label: `채점 중... (테스트 ${problem.tests.length}개)` })
    try {
      const result = await grade(defaultRunner, code, problem.tests)
      const passed = result.kind === 'graded' && result.passed
      const reward = onAttempt(passed)
      playSound(passed ? 'correct' : 'wrong')
      setPanel({ kind: 'grade', result, earnedXp: reward?.xp ?? 0 })
      setResultKey((k) => k + 1)
    } catch (e) {
      setPanel({ kind: 'error', message: errorMessage(e) })
    }
  }

  const onResetCode = () => {
    if (confirm('작성한 코드를 지우고 처음 상태로 되돌릴까요?')) onChange(problem.starterCode)
  }

  return (
    <>
      <CodeEditor value={code} onChange={onChange} />
      <div className="toolbar">
        <label className="stdin">
          입력값(stdin)
          <textarea value={stdin} onChange={(e) => setStdin(e.target.value)} rows={1} placeholder="입력 없음" />
        </label>
        <button className="btn btn-ghost" onClick={onResetCode} disabled={busy}>
          ↺ 초기화
        </button>
        <button className="btn" onClick={onRun} disabled={busy}>
          ▶ 실행
        </button>
        <button className="btn btn-primary" onClick={onSubmit} disabled={busy}>
          ✅ 제출
        </button>
      </div>
      <ResultPanel key={resultKey} state={panel} />
    </>
  )
}
