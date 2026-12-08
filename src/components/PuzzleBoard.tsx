import { useState } from 'react'
import type { PuzzleProblem } from '../types'
import type { Reward } from '../store/progress'
import { playSound } from '../lib/sound'
import { autoIndent, correctPrefixLength, isPuzzleSolved, shuffle } from '../engine/localGrader'

interface Piece {
  key: number
  text: string
}

interface Props {
  problem: PuzzleProblem
  onAttempt: (correct: boolean) => Reward | null
}

type Feedback =
  | { kind: 'none' }
  | { kind: 'incomplete'; missing: number }
  | { kind: 'wrong'; firstWrong: number }
  | { kind: 'solved'; reward: Reward | null }

function makePool(problem: PuzzleProblem): Piece[] {
  const all = [...problem.lines, ...(problem.distractors ?? [])].map((text, key) => ({ key, text }))
  return shuffle(all, Math.random, (a, b) => a.every((x, i) => x.text === b[i].text))
}

/** 코드 퍼즐: 조각을 눌러 정답 칸에 쌓고, 정답 칸의 조각을 누르면 되돌린다 */
export default function PuzzleBoard({ problem, onAttempt }: Props) {
  const [pool, setPool] = useState<Piece[]>(() => makePool(problem))
  const [answer, setAnswer] = useState<Piece[]>([])
  const [feedback, setFeedback] = useState<Feedback>({ kind: 'none' })
  const [checkKey, setCheckKey] = useState(0)
  const solved = feedback.kind === 'solved'

  const place = (piece: Piece) => {
    if (solved) return
    setPool((p) => p.filter((x) => x.key !== piece.key))
    setAnswer((a) => [...a, piece])
    playSound('tap')
    setFeedback({ kind: 'none' })
  }

  const unplace = (piece: Piece) => {
    if (solved) return
    setAnswer((a) => a.filter((x) => x.key !== piece.key))
    setPool((p) => [...p, piece])
    setFeedback({ kind: 'none' })
  }

  const reset = () => {
    setPool(makePool(problem))
    setAnswer([])
    setFeedback({ kind: 'none' })
  }

  const check = () => {
    const texts = answer.map((p) => p.text)
    setCheckKey((k) => k + 1)
    // 정답 줄 수보다 적게 놓았으면 아직 제출로 치지 않는다
    if (texts.length < problem.lines.length) {
      setFeedback({ kind: 'incomplete', missing: problem.lines.length - texts.length })
      playSound('wrong')
      return
    }
    const correct = isPuzzleSolved(texts, problem.lines)
    const reward = onAttempt(correct)
    playSound(correct ? 'correct' : 'wrong')
    setFeedback(
      correct ? { kind: 'solved', reward } : { kind: 'wrong', firstWrong: correctPrefixLength(texts, problem.lines) },
    )
  }

  const indented = autoIndent(answer.map((p) => p.text))

  return (
    <div className="puzzle">
      <div className="puzzle-area">
        <h4>🧩 내 코드 {answer.length > 0 && !solved && <span className="muted">(조각을 누르면 되돌아가요)</span>}</h4>
        <ol className={`puzzle-answer ${solved ? 'puzzle-solved' : ''}`}>
          {answer.length === 0 && <li className="puzzle-empty">아래 조각을 순서대로 눌러 보세요</li>}
          {answer.map((p, i) => (
            <li key={p.key}>
              <button
                className={`piece piece-placed ${feedback.kind === 'wrong' && i === feedback.firstWrong ? 'piece-wrong' : ''}`}
                onClick={() => unplace(p)}
                disabled={solved}
              >
                <span className="piece-line">{i + 1}</span>
                <code>{indented[i]}</code>
              </button>
            </li>
          ))}
        </ol>
      </div>

      {!solved && (
        <div className="puzzle-area">
          <h4>📦 코드 조각</h4>
          <div className="puzzle-pool">
            {pool.length === 0 && <span className="muted">조각을 모두 놓았어요</span>}
            {pool.map((p) => (
              <button key={p.key} className="piece" onClick={() => place(p)}>
                <code>{p.text}</code>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="toolbar">
        <span className="spacer-flex" />
        <button className="btn btn-ghost" onClick={reset} disabled={solved}>
          ↺ 다시 섞기
        </button>
        <button className="btn btn-primary" onClick={check} disabled={solved || answer.length === 0}>
          ✅ 확인
        </button>
      </div>

      {feedback.kind === 'incomplete' && (
        <div key={checkKey} className="result result-idle shake">
          아직 {feedback.missing}줄이 더 필요해요.
        </div>
      )}
      {feedback.kind === 'wrong' && (
        <div key={checkKey} className="result result-bad shake">
          ❌ {feedback.firstWrong + 1}번째 줄부터 순서가 맞지 않아요. 빨간 조각을 확인해 보세요.
        </div>
      )}
      {feedback.kind === 'solved' && (
        <div className="result result-good">
          <h3>🎉 완성!</h3>
          <p className="explanation">{problem.explanation}</p>
          {!feedback.reward && <p className="muted">이미 해결한 문제예요.</p>}
        </div>
      )}
    </div>
  )
}
