import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { findProblem, isUnlocked, nextProblem } from '../content'
import { useProgress } from '../store/progress'
import { defaultRunner } from '../engine/runner'
import { grade } from '../engine/grader'
import RichText from '../components/RichText'
import CodeEditor from '../components/CodeEditor'
import HintBox from '../components/HintBox'
import ResultPanel, { type PanelState } from '../components/ResultPanel'
import Celebration from '../components/Celebration'
import type { Reward } from '../store/progress'

function errorMessage(e: unknown): string {
  const msg = e instanceof Error ? e.message : String(e)
  return `코드 실행 서버에 연결하지 못했어요. 인터넷 연결을 확인하고 잠시 후 다시 시도해 주세요. (${msg})`
}

export default function ProblemPage() {
  const { id = '' } = useParams()
  // 문제가 바뀌면 key 로 상태를 초기화
  return <ProblemView key={id} id={id} />
}

function ProblemView({ id }: { id: string }) {
  const found = findProblem(id)
  const progress = useProgress((s) => s.problems[id])
  const draft = useProgress((s) => s.drafts[id])
  const allProgress = useProgress((s) => s.problems)
  const { saveDraft, revealHint, recordAttempt, complete } = useProgress.getState()

  const [code, setCode] = useState(draft ?? found?.problem.starterCode ?? '')
  const [stdin, setStdin] = useState(found?.problem.tests[0]?.input ?? '')
  const [panel, setPanel] = useState<PanelState>({ kind: 'idle' })
  const [celebrate, setCelebrate] = useState<Reward | null>(null)
  // 결과가 나올 때마다 증가시켜 결과 패널 애니메이션(흔들기 등)을 다시 재생
  const [resultKey, setResultKey] = useState(0)

  if (!found) return <Navigate to="/" replace />
  const { chapter, problem, index } = found
  if (!isUnlocked(id, (pid) => Boolean(allProgress[pid]?.completed))) return <Navigate to="/" replace />

  const completed = Boolean(progress?.completed)
  const busy = panel.kind === 'running'
  const next = nextProblem(id)
  const justPassed = panel.kind === 'grade' && panel.result.kind === 'graded' && panel.result.passed

  const onChange = (v: string) => {
    setCode(v)
    saveDraft(id, v)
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
      recordAttempt(id)
      const reward = result.kind === 'graded' && result.passed ? complete(id, problem.xp) : null
      setPanel({ kind: 'grade', result, earnedXp: reward?.xp ?? 0 })
      setResultKey((k) => k + 1)
      if (reward) setCelebrate(reward)
    } catch (e) {
      setPanel({ kind: 'error', message: errorMessage(e) })
    }
  }

  const onResetCode = () => {
    if (confirm('작성한 코드를 지우고 처음 상태로 되돌릴까요?')) onChange(problem.starterCode)
  }

  return (
    <main className="problem">
      <aside className="problem-left">
        <Link to="/" className="back">
          ← 월드맵
        </Link>
        <p className="crumb">
          {chapter.emoji} {chapter.name} · 스테이지 {index + 1}
        </p>
        <h1>
          {problem.title} {completed && <span className="badge-done">⭐ 클리어</span>}
        </h1>
        <section className="lesson">
          <h3>📖 레슨</h3>
          <RichText text={problem.lesson} />
        </section>
        <section className="task">
          <h3>🎯 미션</h3>
          <pre className="task-text">{problem.task}</pre>
        </section>
        <HintBox
          hints={problem.hints}
          revealed={progress?.hintsUsed ?? 0}
          baseXp={problem.xp}
          completed={completed}
          onReveal={() => revealHint(id)}
        />
      </aside>

      <section className="problem-right">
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
        {justPassed && (
          <div className="next">
            {next ? (
              <Link className="btn btn-primary" to={`/problem/${next.id}`}>
                다음 스테이지: {next.title} →
              </Link>
            ) : (
              <Link className="btn btn-primary" to="/">
                🏆 모든 스테이지 클리어! 월드맵으로
              </Link>
            )}
          </div>
        )}
      </section>
      {celebrate && <Celebration reward={celebrate} next={next} onClose={() => setCelebrate(null)} />}
    </main>
  )
}
