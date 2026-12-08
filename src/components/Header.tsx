import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useProgress } from '../store/progress'
import { displayStreak, levelFromXp } from '../lib/level'
import { useSoundSettings } from '../lib/sound'
import { cloudEnabled } from '../lib/auth'
import { useCloud } from '../lib/cloud'

export default function Header() {
  const xp = useProgress((s) => s.xp)
  const streak = useProgress((s) => s.streak)
  const lastStudyDate = useProgress((s) => s.lastStudyDate)
  const muted = useSoundSettings((s) => s.muted)
  const toggleMuted = useSoundSettings((s) => s.toggleMuted)
  const cloud = useCloud((s) => s.status)
  const signedIn = useCloud((s) => s.email !== null)
  const badgeCount = useProgress((s) => Object.keys(s.badges).length)
  const [today] = useState(() => new Date())
  // 처음 화면에 들어왔을 때의 XP. 이후 XP가 바뀌면 XP 바를 반짝이게 한다
  const [initialXp] = useState(xp)
  const { level, current, needed } = levelFromXp(xp)
  // 처음 화면에 들어왔을 때의 레벨. 레벨이 오르면 숫자를 튀어 오르게 한다
  const [initialLevel] = useState(level)
  const shownStreak = displayStreak(streak, lastStudyDate, today)

  return (
    <header className="header">
      <Link to="/" className="logo">
        ⚔️ C++ 퀘스트
      </Link>
      <div className="stats">
        {cloudEnabled && (
          <Link
            to="/account"
            className={`cloud-link cloud-${cloud}`}
            title={signedIn ? '진행 상황 저장 (로그인됨)' : '로그인하고 진행 상황 저장하기'}
          >
            {signedIn ? (cloud === 'error' ? '⚠️' : cloud === 'syncing' ? '🔄' : '☁️') : '로그인'}
          </Link>
        )}
        <button
          className="sound-toggle"
          onClick={toggleMuted}
          title={muted ? '효과음 켜기' : '효과음 끄기'}
          aria-label={muted ? '효과음 켜기' : '효과음 끄기'}
          aria-pressed={!muted}
        >
          {muted ? '🔇' : '🔊'}
        </button>
        <Link to="/badges" className="badge-link" title="배지 컬렉션">
          🏅 {badgeCount}
        </Link>
        <span className="streak" title="연속 학습일">
          🔥 {shownStreak}일
        </span>
        <span key={`lv-${level}`} className={`level ${level !== initialLevel ? 'level-pop' : ''}`}>
          Lv.{level}
        </span>
        <div className="xpbar" title={`${current} / ${needed} XP`}>
          <div className="xpbar-fill" style={{ width: `${(current / needed) * 100}%` }} />
          {xp !== initialXp && <span key={xp} className="xpbar-glow" />}
          <span className="xpbar-text">
            {current} / {needed} XP
          </span>
        </div>
      </div>
    </header>
  )
}
