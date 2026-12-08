import { useCallback, useState } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { findScenario, memoryScenarios } from '../content/memoryScenarios'
import { findProblem } from '../content'
import { useProgress, type Reward } from '../store/progress'
import MemoryPlayer from '../components/MemoryPlayer'
import Celebration from '../components/Celebration'

export default function LabScenarioPage() {
  const { id = '' } = useParams()
  // 시나리오가 바뀌면 key 로 상태를 초기화
  return <LabScenarioView key={id} id={id} />
}

function LabScenarioView({ id }: { id: string }) {
  const scenario = findScenario(id)
  const [params] = useSearchParams()
  const from = params.get('from')
  const fromProblem = from ? findProblem(from)?.problem : undefined
  const done = useProgress((s) => id in s.labs)
  const [celebrate, setCelebrate] = useState<Reward | null>(null)

  const onFinish = useCallback(() => {
    if (!scenario) return
    const reward = useProgress.getState().completeLab(scenario.id, scenario.xp)
    if (reward) setCelebrate(reward)
  }, [scenario])

  if (!scenario) return <Navigate to="/lab" replace />
  const i = memoryScenarios.indexOf(scenario)
  const nextScenario = memoryScenarios[i + 1]
  const next = fromProblem
    ? { to: `/problem/${fromProblem.id}`, label: '문제로 돌아가기 →' }
    : nextScenario
      ? { to: `/lab/${nextScenario.id}`, label: '다음 실험 →' }
      : { to: '/lab', label: '실험실로 →' }

  return (
    <main className="lab">
      <div className="lab-head">
        {fromProblem ? (
          <Link to={`/problem/${fromProblem.id}`} className="back">
            ← {fromProblem.title} 문제로 돌아가기
          </Link>
        ) : (
          <Link to="/lab" className="back">
            ← 메모리 실험실
          </Link>
        )}
        <h1>
          {scenario.emoji} {scenario.title} {done && <span className="badge-done">✅ 완료</span>}
        </h1>
        <p className="muted">
          ▶ 다음 / ◀ 이전 버튼이나 키보드 화살표(← →)로 한 줄씩 실행해 보세요. 중간에 나오는 예측 문제를 맞히면 다음으로 넘어가요.
        </p>
      </div>
      <MemoryPlayer scenario={scenario} onFinish={onFinish} />
      {celebrate && <Celebration reward={celebrate} title="실험 완료!" next={next} onClose={() => setCelebrate(null)} />}
    </main>
  )
}
