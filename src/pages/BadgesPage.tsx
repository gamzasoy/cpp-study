import { Link } from 'react-router-dom'
import { BADGES } from '../lib/badges'
import { useProgress } from '../store/progress'

export default function BadgesPage() {
  const owned = useProgress((s) => s.badges)
  const count = BADGES.filter((b) => b.id in owned).length

  return (
    <main className="home">
      <Link to="/" className="back">
        ← 월드맵
      </Link>
      <section className="intro">
        <h1>🏅 배지 컬렉션</h1>
        <p>
          <strong>{count}</strong> / {BADGES.length}개 획득
        </p>
      </section>
      <div className="badge-grid">
        {BADGES.map((b) => {
          const date = owned[b.id]
          return (
            <div key={b.id} className={`badge-card ${date ? 'badge-owned' : 'badge-locked'}`}>
              <span className="badge-emoji">{date ? b.emoji : '❔'}</span>
              <span className="badge-name">{b.name}</span>
              <span className="badge-desc">{b.description}</span>
              {date && <span className="badge-date">{date}</span>}
            </div>
          )
        })}
      </div>
    </main>
  )
}
