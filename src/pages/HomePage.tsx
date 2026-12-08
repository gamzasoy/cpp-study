import { Link } from 'react-router-dom'
import { chapters, isUnlocked } from '../content'
import { useProgress } from '../store/progress'
import { KIND_INFO, problemKind } from '../types'

export default function HomePage() {
  const problems = useProgress((s) => s.problems)
  const done = (id: string) => Boolean(problems[id]?.completed)
  const total = chapters.reduce((n, c) => n + c.problems.length, 0)
  const solved = chapters.reduce((n, c) => n + c.problems.filter((p) => done(p.id)).length, 0)

  return (
    <main className="home">
      <section className="intro">
        <h1>코드를 짜면서 모험을 떠나요!</h1>
        <p>
          스테이지를 하나씩 깨면서 C++을 배워 보세요. 지금까지 <strong>{solved}</strong> / {total} 스테이지 클리어!
        </p>
      </section>

      <Link to="/lab" className="lab-banner">
        <span className="lab-banner-emoji">🧪</span>
        <span>
          <strong>메모리 실험실</strong>
          <span className="muted"> 변수, 참조, 포인터가 메모리 속에서 어떻게 움직이는지 눈으로 확인해 보세요</span>
        </span>
        <span className="lab-banner-go">입장 →</span>
      </Link>

      {chapters.map((chapter) => {
        const chapterDone = chapter.problems.filter((p) => done(p.id)).length
        return (
          <section key={chapter.id} className="world">
            <div className="world-head">
              <span className="world-emoji">{chapter.emoji}</span>
              <div>
                <h2>
                  월드 {chapter.id}. {chapter.name}
                </h2>
                <p>{chapter.description}</p>
              </div>
              <span className="world-progress">
                {chapterDone} / {chapter.problems.length}
              </span>
            </div>
            <ol className="stage-path">
              {chapter.problems.map((p, i) => {
                const completed = done(p.id)
                const unlocked = isUnlocked(p.id, done)
                const state = completed ? 'done' : unlocked ? 'open' : 'locked'
                const node = (
                  <>
                    <span className="stage-dot">{completed ? '⭐' : unlocked ? i + 1 : '🔒'}</span>
                    <span className="stage-title">{p.title}</span>
                    <span className={`kind-tag kind-${problemKind(p)}`} title={KIND_INFO[problemKind(p)].label}>
                      {KIND_INFO[problemKind(p)].icon} {KIND_INFO[problemKind(p)].label}
                    </span>
                    <span className="stage-xp">{p.xp} XP</span>
                  </>
                )
                return (
                  <li key={p.id} className={`stage stage-${state}`}>
                    {unlocked ? (
                      <Link to={`/problem/${p.id}`} className="stage-link">
                        {node}
                      </Link>
                    ) : (
                      <div className="stage-link" aria-disabled>
                        {node}
                      </div>
                    )}
                  </li>
                )
              })}
            </ol>
          </section>
        )
      })}

      <section className="world world-soon">
        <span className="world-emoji">🐉</span> 모든 월드를 클리어하면 전설의 C++ 용사가 될 수 있어요!
      </section>
    </main>
  )
}
