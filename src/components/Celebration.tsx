import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import type { Reward } from '../store/progress'
import { badgeById } from '../lib/badges'
import { useCountUp } from '../lib/useCountUp'
import Confetti from './Confetti'
import { playSound } from '../lib/sound'

interface Props {
  reward: Reward
  /** 축하 창의 기본 버튼 (다음 스테이지 등). 없으면 월드맵으로 */
  next: { to: string; label: string } | null
  title?: string
  onClose: () => void
}

export default function Celebration({ reward, next, title = '스테이지 클리어!', onClose }: Props) {
  const xp = useCountUp(reward.xp, 900, 350)
  const leveledUp = reward.levelAfter > reward.levelBefore
  const badges = reward.badges.map(badgeById).filter((b) => b !== undefined)

  // 정답 소리는 제출할 때 이미 났으니, 여기서는 레벨업과 배지 소리를 애니메이션에 맞춰 낸다
  useEffect(() => {
    if (leveledUp) playSound('levelUp', 0.5)
    reward.badges.forEach((_, i) => playSound('badge', 0.9 + i * 0.25))
  }, [reward, leveledUp])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="celebration-backdrop" onClick={onClose}>
      <Confetti />
      <div
        className="celebration"
        role="dialog"
        aria-modal="true"
        aria-label="정답 축하"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="celebration-trophy">🎉</div>
        <h2>{title}</h2>
        <p className="celebration-xp">+{xp} XP</p>

        {leveledUp && (
          <div className="levelup">
            <span className="levelup-label">LEVEL UP!</span>
            <span className="levelup-levels">
              Lv.{reward.levelBefore} → <strong>Lv.{reward.levelAfter}</strong>
            </span>
          </div>
        )}

        {badges.length > 0 && (
          <div className="new-badges">
            <p className="new-badges-title">🏅 새 배지 획득!</p>
            <div className="new-badges-list">
              {badges.map((b, i) => (
                <div key={b.id} className="badge-card badge-new" style={{ animationDelay: `${0.9 + i * 0.25}s` }}>
                  <span className="badge-emoji">{b.emoji}</span>
                  <span className="badge-name">{b.name}</span>
                  <span className="badge-desc">{b.description}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="celebration-actions">
          <button className="btn btn-ghost" onClick={onClose}>
            코드 다시 보기
          </button>
          {next ? (
            <Link className="btn btn-primary" to={next.to} autoFocus>
              {next.label}
            </Link>
          ) : (
            <Link className="btn btn-primary" to="/" autoFocus>
              🏆 월드맵으로
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
