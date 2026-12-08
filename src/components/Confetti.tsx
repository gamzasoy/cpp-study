import { useState, type CSSProperties } from 'react'

const COLORS = ['#7c5cff', '#4dd4ac', '#ffcc4d', '#ff6b6b', '#5cc8ff', '#ff9f43']

function makePieces(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    left: Math.random() * 100,
    delay: Math.random() * 0.6,
    duration: 2.2 + Math.random() * 1.6,
    drift: (Math.random() - 0.5) * 240,
    spin: (Math.random() < 0.5 ? -1 : 1) * (360 + Math.random() * 720),
    size: 6 + Math.random() * 7,
    color: COLORS[i % COLORS.length],
    round: Math.random() < 0.3,
  }))
}

/** CSS 애니메이션만으로 만든 꽃가루. 캔버스나 외부 라이브러리 없이 가볍게. */
export default function Confetti({ count = 80 }: { count?: number }) {
  // 처음 한 번만 무작위 조각을 만든다
  const [pieces] = useState(() => makePieces(count))
  return (
    <div className="confetti" aria-hidden>
      {pieces.map((p, i) => (
        <span
          key={i}
          className="confetti-piece"
          style={
            {
              left: `${p.left}%`,
              width: p.size,
              height: p.round ? p.size : p.size * 0.45,
              background: p.color,
              borderRadius: p.round ? '50%' : 2,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              '--drift': `${p.drift}px`,
              '--spin': `${p.spin}deg`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}
