import { Fragment, useEffect, useMemo, useState, type ReactNode } from 'react'
import { computeFrames, type MemScenario } from '../engine/memory'
import MemoryView from './MemoryView'
import { playSound } from '../lib/sound'

const TOKEN = /(\b(?:int|void|return|new|delete|nullptr|double|char|bool)\b|\b\d+\b)/g

/** 아주 간단한 C++ 강조 (키워드, 숫자) */
function highlight(line: string): ReactNode[] {
  return line.split(TOKEN).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className={/^\d/.test(part) ? 'tok-num' : 'tok-kw'}>
        {part}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  )
}

interface Props {
  scenario: MemScenario
  /** 마지막 단계에 처음 도달했을 때 */
  onFinish: () => void
}

/** 메모리 시나리오를 한 단계씩 재생한다. 예측 문제가 있는 단계는 맞혀야 넘어간다 */
export default function MemoryPlayer({ scenario, onFinish }: Props) {
  const frames = useMemo(() => computeFrames(scenario.steps), [scenario])
  const lines = useMemo(() => scenario.code.split('\n'), [scenario])
  const last = scenario.steps.length - 1

  const [index, setIndex] = useState(0)
  const [answered, setAnswered] = useState<Set<number>>(() => new Set())
  const [wrong, setWrong] = useState<number[]>([])
  const [explained, setExplained] = useState<{ step: number; text: string } | null>(null)
  const [finished, setFinished] = useState(false)

  const step = scenario.steps[index]
  const upcoming = scenario.steps[index + 1]
  const predict = upcoming?.predict && !answered.has(index + 1) ? upcoming.predict : null

  const go = (i: number) => {
    const target = Math.max(0, Math.min(last, i))
    setIndex(target)
    setWrong([])
    if (target === last && !finished) {
      setFinished(true)
      onFinish()
    }
  }

  const next = () => {
    if (index >= last || predict) return
    go(index + 1)
  }

  const choose = (choice: number) => {
    if (!predict) return
    playSound(choice === predict.answer ? 'correct' : 'wrong')
    if (choice !== predict.answer) {
      setWrong((w) => (w.includes(choice) ? w : [...w, choice]))
      return
    }
    setAnswered((a) => new Set(a).add(index + 1))
    setExplained({ step: index + 1, text: predict.explanation })
    go(index + 1)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') go(index - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const frame = frames[index]

  return (
    <div className="player">
      <div className="player-main">
        <div className="player-code">
          <h4>📄 코드</h4>
          <pre className="codeblock player-lines">
            {lines.map((l, i) => {
              const no = i + 1
              const cls = no === step.line ? 'line-cur' : predict && no === upcoming.line ? 'line-next' : ''
              return (
                <div key={i} className={`code-line ${cls}`}>
                  <span className="code-no">{no}</span>
                  <span>{highlight(l) }</span>
                </div>
              )
            })}
          </pre>
          <p className="player-legend">
            <span className="legend-cur" /> 방금 실행한 줄 {predict && <><span className="legend-next" /> 곧 실행할 줄</>}
          </p>
        </div>
        <MemoryView state={frame.state} changed={frame.changed} stepKey={index} />
      </div>

      <div className="player-note">
        <span className="player-step">
          {index + 1} / {scenario.steps.length}
        </span>
        <div>
          {explained?.step === index && <p className="player-explain">✅ 정답! {explained.text}</p>}
          <p>{step.note}</p>
        </div>
      </div>

      {predict && (
        <div className="player-predict">
          <p className="player-predict-q">🤔 예측해 보세요: {predict.question}</p>
          <div className="choices">
            {predict.choices.map((c, i) => (
              <button
                key={i}
                className={`choice ${wrong.includes(i) ? 'choice-wrong shake' : ''}`}
                onClick={() => choose(i)}
                disabled={wrong.includes(i)}
              >
                <span className="choice-no">{i + 1}</span>
                <code>{c}</code>
              </button>
            ))}
          </div>
          {wrong.length > 0 && <p className="muted">아니에요! 코드와 메모리 그림을 다시 살펴보세요.</p>}
        </div>
      )}

      <div className="player-controls">
        <button className="btn btn-ghost" onClick={() => go(0)} disabled={index === 0}>
          ⏮ 처음
        </button>
        <button className="btn" onClick={() => go(index - 1)} disabled={index === 0}>
          ◀ 이전
        </button>
        <div className="player-progress" aria-hidden>
          {scenario.steps.map((s, i) => (
            <span key={i} className={`dot ${i <= index ? 'dot-on' : ''} ${s.predict ? 'dot-q' : ''}`} />
          ))}
        </div>
        <button className="btn btn-primary" onClick={next} disabled={index >= last || Boolean(predict)}>
          {predict ? '먼저 예측해 보세요 ↑' : index >= last ? '끝!' : '다음 ▶'}
        </button>
      </div>
    </div>
  )
}
