import { Link } from 'react-router-dom'
import { memoryScenarios } from '../content/memoryScenarios'
import { useProgress } from '../store/progress'

export default function LabPage() {
  const labs = useProgress((s) => s.labs)
  const done = memoryScenarios.filter((m) => m.id in labs).length
  return (
    <main className="home">
      <Link to="/" className="back">
        ← 월드맵
      </Link>
      <section className="intro">
        <h1>🧪 메모리 실험실</h1>
        <p>
          코드가 한 줄씩 실행될 때 메모리 속 상자와 화살표가 어떻게 바뀌는지 직접 관찰해 보세요.
          <br />
          <strong>{done}</strong> / {memoryScenarios.length} 실험 완료
        </p>
      </section>
      <div className="lab-grid">
        {memoryScenarios.map((m, i) => (
          <Link key={m.id} to={`/lab/${m.id}`} className={`lab-card ${m.id in labs ? 'lab-done' : ''}`}>
            <span className="lab-no">실험 {i + 1}</span>
            <span className="lab-emoji">{m.emoji}</span>
            <span className="lab-title">{m.title}</span>
            <span className="lab-summary">{m.summary}</span>
            <span className="lab-meta">
              {m.id in labs ? '✅ 완료' : `${m.steps.length}단계 · ${m.xp} XP`}
            </span>
          </Link>
        ))}
      </div>
    </main>
  )
}
