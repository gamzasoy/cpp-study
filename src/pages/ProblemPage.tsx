import { lazy, Suspense, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { findProblem, isUnlocked, nextProblem } from '../content'
import { useProgress, type Reward } from '../store/progress'
import { KIND_INFO, problemKind, type Problem } from '../types'
import RichText from '../components/RichText'
import HintBox from '../components/HintBox'
import Celebration from '../components/Celebration'
import OutputQuiz from '../components/OutputQuiz'
import PuzzleBoard from '../components/PuzzleBoard'

// 에디터(Monaco)가 무거우므로 코드 작성 문제에서만 불러온다
const CodeWorkspace = lazy(() => import('../components/CodeWorkspace'))

export default function ProblemPage() {
  const { id = '' } = useParams()
  // 문제가 바뀌면 key 로 상태를 초기화
  return <ProblemView key={id} id={id} />
}

function Workspace({ problem, onAttempt }: { problem: Problem; onAttempt: (correct: boolean) => Reward | null }) {
  switch (problem.type) {
    case 'output':
      return <OutputQuiz problem={problem} onAttempt={onAttempt} />
    case 'puzzle':
      return <PuzzleBoard problem={problem} onAttempt={onAttempt} />
    default:
      return (
        <Suspense fallback={<div className="editor editor-loading">에디터 불러오는 중...</div>}>
          <CodeWorkspace problem={problem} onAttempt={onAttempt} />
        </Suspense>
      )
  }
}

function ProblemView({ id }: { id: string }) {
  const found = findProblem(id)
  const progress = useProgress((s) => s.problems[id])
  const allProgress = useProgress((s) => s.problems)
  const { revealHint, recordAttempt, complete } = useProgress.getState()

  const [celebrate, setCelebrate] = useState<Reward | null>(null)
  const [solvedNow, setSolvedNow] = useState(false)

  if (!found) return <Navigate to="/" replace />
  const { chapter, problem, index } = found
  if (!isUnlocked(id, (pid) => Boolean(allProgress[pid]?.completed))) return <Navigate to="/" replace />

  const completed = Boolean(progress?.completed)
  const next = nextProblem(id)
  const kind = KIND_INFO[problemKind(problem)]

  const onAttempt = (correct: boolean): Reward | null => {
    recordAttempt(id)
    if (!correct) return null
    setSolvedNow(true)
    const reward = complete(id, problem.xp)
    if (reward) setCelebrate(reward)
    return reward
  }

  return (
    <main className="problem">
      <aside className="problem-left">
        <Link to="/" className="back">
          ← 월드맵
        </Link>
        <p className="crumb">
          {chapter.emoji} {chapter.name} · 스테이지 {index + 1}
          <span className={`kind-tag kind-${problemKind(problem)}`}>
            {kind.icon} {kind.label}
          </span>
        </p>
        <h1>
          {problem.title} {completed && <span className="badge-done">⭐ 클리어</span>}
        </h1>
        <section className="lesson">
          <h3>📖 레슨</h3>
          <RichText text={problem.lesson} />
          {problem.visual && (
            <Link to={`/lab/${problem.visual}?from=${problem.id}`} className="btn btn-ghost visual-link">
              🧪 메모리 속에서 직접 보기
            </Link>
          )}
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
        <Workspace problem={problem} onAttempt={onAttempt} />
        {solvedNow && (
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
      {celebrate && (
        <Celebration
          reward={celebrate}
          next={next ? { to: `/problem/${next.id}`, label: '다음 스테이지 →' } : null}
          onClose={() => setCelebrate(null)}
        />
      )}
    </main>
  )
}
