import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useProgress } from '../store/progress'
import { displayStreak, levelFromXp } from '../lib/level'

export default function Header() {
  const xp = useProgress((s) => s.xp)
  const streak = useProgress((s) => s.streak)
  const lastStudyDate = useProgress((s) => s.lastStudyDate)
  const [today] = useState(() => new Date())
  const { level, current, needed } = levelFromXp(xp)
  const shownStreak = displayStreak(streak, lastStudyDate, today)

  return (
    <header className="header">
      <Link to="/" className="logo">
        ⚔️ C++ 퀘스트
      </Link>
      <div className="stats">
        <span className="streak" title="연속 학습일">
          🔥 {shownStreak}일
        </span>
        <span className="level">Lv.{level}</span>
        <div className="xpbar" title={`${current} / ${needed} XP`}>
          <div className="xpbar-fill" style={{ width: `${(current / needed) * 100}%` }} />
          <span className="xpbar-text">
            {current} / {needed} XP
          </span>
        </div>
      </div>
    </header>
  )
}
