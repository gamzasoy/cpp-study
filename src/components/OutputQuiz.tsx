import { useState } from 'react'
import type { OutputProblem } from '../types'
import type { Reward } from '../store/progress'
import { playSound } from '../lib/sound'

interface Props {
  problem: OutputProblem
  onAttempt: (correct: boolean) => Reward | null
}

/** 출력 맞히기: 코드를 읽고 출력 결과를 고르는 객관식 */
export default function OutputQuiz({ problem, onAttempt }: Props) {
  const [wrong, setWrong] = useState<number[]>([])
  const [solved, setSolved] = useState(false)
  const [reward, setReward] = useState<Reward | null>(null)
  // 오답을 고를 때마다 흔들기 애니메이션을 다시 재생
  const [shakeKey, setShakeKey] = useState(0)

  const pick = (i: number) => {
    if (solved || wrong.includes(i)) return
    const correct = i === problem.answer
    const r = onAttempt(correct)
    playSound(correct ? 'correct' : 'wrong')
    if (correct) {
      setSolved(true)
      setReward(r)
    } else {
      setWrong((w) => [...w, i])
      setShakeKey((k) => k + 1)
    }
  }

  return (
    <div className="quiz">
      <div className="quiz-code">
        <span className="quiz-code-label">📄 코드</span>
        <pre className="codeblock">{problem.code}</pre>
      </div>
      <p className="quiz-question">출력 결과는?</p>
      <div className="choices">
        {problem.choices.map((c, i) => {
          const state = solved && i === problem.answer ? 'correct' : wrong.includes(i) ? 'wrong' : ''
          return (
            <button
              key={i}
              className={`choice ${state ? `choice-${state}` : ''} ${state === 'wrong' && wrong.at(-1) === i ? 'shake' : ''}`}
              onClick={() => pick(i)}
              disabled={solved || state === 'wrong'}
            >
              <span className="choice-no">{i + 1}</span>
              <code>{c}</code>
            </button>
          )
        })}
      </div>
      {wrong.length > 0 && !solved && (
        <div key={shakeKey} className="result result-bad shake">
          🤔 아니에요! 코드를 한 줄씩 따라가며 다시 생각해 보세요.
        </div>
      )}
      {solved && (
        <div className="result result-good">
          <h3>🎉 정답!</h3>
          <p className="explanation">{problem.explanation}</p>
          {!reward && <p className="muted">이미 해결한 문제예요.</p>}
        </div>
      )}
    </div>
  )
}
