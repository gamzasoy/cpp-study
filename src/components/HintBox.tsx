import { xpWithHints } from '../lib/level'

interface Props {
  hints: string[]
  revealed: number
  baseXp: number
  completed: boolean
  onReveal: () => void
}

export default function HintBox({ hints, revealed, baseXp, completed, onReveal }: Props) {
  const shown = completed ? hints.length : Math.min(revealed, hints.length)
  const canReveal = !completed && shown < hints.length
  return (
    <section className="hints">
      <h3>💡 힌트</h3>
      {hints.slice(0, shown).map((h, i) => (
        <div key={i} className="hint">
          <span className="hint-no">힌트 {i + 1}</span> {h}
        </div>
      ))}
      {canReveal && (
        <button className="btn btn-ghost" onClick={onReveal}>
          힌트 {shown + 1} 열기 (획득 XP {xpWithHints(baseXp, shown)} → {xpWithHints(baseXp, shown + 1)})
        </button>
      )}
    </section>
  )
}
