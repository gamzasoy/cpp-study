import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { formatAddr, elementSize, isPtr, pointerAddress, type Box, type MemState, type MemValue } from '../engine/memory'

interface Props {
  state: MemState
  /** 이 단계에서 바뀐 칸 키 */
  changed: Set<string>
  /** 단계 번호. 바뀐 칸의 반짝임을 다시 재생하는 데 쓴다 */
  stepKey: number
}

interface Arrow {
  key: string
  d: string
  dangling: boolean
}

function formatValue(state: MemState, value: MemValue): { text: string; tone?: 'ptr' | 'null' | 'garbage' | 'dangling' } {
  if (value === undefined) return { text: '?', tone: 'garbage' }
  if (value === null) return { text: 'nullptr', tone: 'null' }
  if (isPtr(value)) {
    const addr = pointerAddress(state, value)
    const target = state.boxes[value.ptr]
    if (addr === null || !target || target.freed) {
      return { text: `⚠ ${addr === null ? '사라진 주소' : formatAddr(addr)}`, tone: 'dangling' }
    }
    return { text: formatAddr(addr), tone: 'ptr' }
  }
  return { text: String(value) }
}

function Flash({ on, stepKey }: { on: boolean; stepKey: number }) {
  return on ? <span key={stepKey} className="mem-flash" aria-hidden /> : null
}

function BoxView({ box, state, changed, stepKey }: { box: Box; state: MemState; changed: Set<string>; stepKey: number }) {
  const isArray = Array.isArray(box.value)
  const shown = formatValue(state, box.value)
  return (
    <div className={`mem-box ${box.freed ? 'mem-freed' : ''}`} data-cell={isArray ? undefined : box.id}>
      <Flash on={changed.has(box.id)} stepKey={stepKey} />
      <div className="mem-box-head">
        <span className="mem-labels">
          {box.labels.length === 0 && <span className="mem-label mem-label-anon">{box.heap ? '이름 없음' : ''}</span>}
          {box.labels.map((l, i) => (
            <span key={i} className={`mem-label ${l.alias ? 'mem-label-alias' : ''}`} title={l.alias ? `${l.frame} 의 참조` : undefined}>
              {l.name}
              {l.alias && <small> &amp;{l.frame !== box.labels[0]?.frame ? ` · ${l.frame}` : ''}</small>}
            </span>
          ))}
        </span>
        <span className="mem-type">
          {box.freed && <span className="mem-freed-tag">해제됨</span>}
          {box.type}
        </span>
      </div>
      {isArray ? (
        <div className="mem-cells">
          {(box.value as number[]).map((v, i) => (
            <div key={i} className="mem-cell" data-cell={`${box.id}[${i}]`}>
              <Flash on={changed.has(`${box.id}[${i}]`)} stepKey={stepKey} />
              <span className="mem-cell-idx">[{i}]</span>
              <span className="mem-cell-val">{v}</span>
              <span className="mem-addr">{formatAddr(box.addr + i * elementSize(box.type))}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className={`mem-value ${shown.tone ? `mem-${shown.tone}` : ''}`} data-ptr-src={isPtr(box.value) ? box.id : undefined}>
          {shown.text}
        </div>
      )}
      {!isArray && <span className="mem-addr">{formatAddr(box.addr)}</span>}
    </div>
  )
}

/** 스택·힙 상자와 포인터 화살표를 그린다 */
export default function MemoryView({ state, changed, stepKey }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [arrows, setArrows] = useState<Arrow[]>([])

  const measure = useCallback(() => {
    const root = ref.current
    if (!root) return
    const base = root.getBoundingClientRect()
    const rel = (el: Element) => {
      const r = el.getBoundingClientRect()
      return { left: r.left - base.left, right: r.right - base.left, top: r.top - base.top, bottom: r.bottom - base.top }
    }
    const out: Arrow[] = []
    for (const box of Object.values(state.boxes)) {
      const v = box.value
      if (!isPtr(v)) continue
      const target = state.boxes[v.ptr]
      if (!target) continue
      const targetKey = v.index !== undefined ? `${v.ptr}[${v.index}]` : v.ptr
      const srcEl = root.querySelector(`[data-ptr-src="${box.id}"]`)
      const tgtEl = root.querySelector(`[data-cell="${targetKey}"]`)
      if (!srcEl || !tgtEl) continue
      const s = rel(srcEl)
      const t = rel(tgtEl)
      const sx = s.right
      const sy = (s.top + s.bottom) / 2
      let d: string
      if (target.heap && !box.heap) {
        // 스택에서 오른쪽 힙으로 (위치가 아니라 상자 종류로 판단한다)
        const ex = t.left - 2
        const ey = (t.top + t.bottom) / 2
        d = `M ${sx} ${sy} C ${sx + 60} ${sy}, ${ex - 60} ${ey}, ${ex} ${ey}`
      } else if (v.index !== undefined) {
        // 배열 칸의 아래쪽으로
        const ex = (t.left + t.right) / 2
        const ey = t.bottom + 2
        d = `M ${sx} ${sy} C ${sx + 70} ${sy}, ${ex} ${ey + 70}, ${ex} ${ey}`
      } else {
        // 같은 스택 안의 상자: 오른쪽으로 돌아서 들어간다
        const ex = t.right + 2
        const ey = (t.top + t.bottom) / 2
        const bend = Math.max(sx, ex) + 70
        d = `M ${sx} ${sy} C ${bend} ${sy}, ${bend} ${ey}, ${ex} ${ey}`
      }
      out.push({ key: `${box.id}->${targetKey}`, d, dangling: target.freed })
    }
    setArrows(out)
  }, [state])

  useLayoutEffect(() => {
    measure()
    const root = ref.current
    if (!root) return
    const ro = new ResizeObserver(measure)
    ro.observe(root)
    // 상자 등장 애니메이션이 끝나면 위치를 다시 잰다
    root.addEventListener('animationend', measure)
    return () => {
      ro.disconnect()
      root.removeEventListener('animationend', measure)
    }
  }, [measure])

  const frames = [...state.frames].reverse() // 가장 최근 프레임을 위에

  return (
    <div className="mem" ref={ref}>
      <div className="mem-col">
        <h4>
          스택 <small>함수의 지역 변수</small>
        </h4>
        {frames.length === 0 && <p className="mem-empty">비어 있음</p>}
        {frames.map((f, i) => (
          <div key={`${f.name}-${frames.length - i}`} className={`mem-frame ${i === 0 ? 'mem-frame-top' : ''}`}>
            <div className="mem-frame-name">{f.name}()</div>
            {f.boxIds.length === 0 && <p className="mem-empty">변수 없음</p>}
            {f.boxIds.map((id) => (
              <BoxView key={id} box={state.boxes[id]} state={state} changed={changed} stepKey={stepKey} />
            ))}
          </div>
        ))}
      </div>
      <div className="mem-col">
        <h4>
          힙 <small>new 로 만든 상자</small>
        </h4>
        {state.heapIds.length === 0 && <p className="mem-empty">비어 있음</p>}
        {state.heapIds.map((id) => (
          <BoxView key={id} box={state.boxes[id]} state={state} changed={changed} stepKey={stepKey} />
        ))}
      </div>
      <svg className="mem-arrows" aria-hidden>
        <defs>
          <marker id="mem-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--accent-2)" />
          </marker>
          <marker id="mem-head-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--bad)" />
          </marker>
        </defs>
        {arrows.map((a) =>
          a.dangling ? (
            <path key={a.key} d={a.d} className="mem-arrow mem-arrow-bad" markerEnd="url(#mem-head-bad)" />
          ) : (
            <path key={a.key} d={a.d} className="mem-arrow" pathLength={1} markerEnd="url(#mem-head)" />
          ),
        )}
      </svg>
    </div>
  )
}
