/**
 * 메모리 시각화 엔진.
 * C++ 코드를 실제로 실행하지 않고, 사람이 작성한 "연산 목록"을 차례로 적용해
 * 각 단계의 스택·힙 상태를 계산한다.
 */

/** 포인터 값: 가리키는 상자 id (+ 배열이면 칸 번호) */
export interface PtrValue {
  ptr: string
  index?: number
}

/**
 * 상자에 담기는 값.
 * undefined = 초기화 안 됨(쓰레기값), null = nullptr, number[] = 배열
 */
export type MemValue = number | string | null | PtrValue | number[] | undefined

export type MemOp =
  /** 함수 호출: 새 스택 프레임 */
  | { op: 'push'; frame: string }
  /** 함수 종료: 맨 위 프레임과 그 안의 상자, 그 프레임에서 붙인 별명(참조)을 제거 */
  | { op: 'pop' }
  /** 맨 위 프레임에 변수(상자) 선언 */
  | { op: 'decl'; id: string; name: string; type: string; value?: MemValue }
  /** 참조: 기존 상자에 이름표를 하나 더 붙인다 (새 상자 없음) */
  | { op: 'alias'; id: string; name: string }
  /** 상자(또는 배열의 한 칸)의 값을 바꾼다 */
  | { op: 'set'; id: string; value: MemValue; index?: number }
  /** 힙에 상자 생성 (new) */
  | { op: 'new'; id: string; type: string; value?: MemValue }
  /** 힙 상자 해제 (delete). 상자는 '해제됨' 상태로 남겨 댕글링 포인터를 보여 준다 */
  | { op: 'delete'; id: string }

export interface Label {
  name: string
  /** 이 이름표를 붙인 함수 프레임 */
  frame: string
  /** 참조로 붙은 별명인지 */
  alias: boolean
}

export interface Box {
  id: string
  labels: Label[]
  type: string
  value: MemValue
  addr: number
  /** 힙 상자면 true */
  heap: boolean
  freed: boolean
}

export interface Frame {
  name: string
  boxIds: string[]
}

export interface MemState {
  frames: Frame[]
  heapIds: string[]
  boxes: Record<string, Box>
  /** 다음 스택/힙 주소 */
  nextStack: number
  nextHeap: number
}

export const STACK_BASE = 0x7f00
export const HEAP_BASE = 0x5a00

export const emptyState = (): MemState => ({
  frames: [],
  heapIds: [],
  boxes: {},
  nextStack: STACK_BASE,
  nextHeap: HEAP_BASE,
})

/** 타입의 바이트 크기 (초보자용 단순화: int 4, 포인터 8, 배열은 칸 수 × 원소 크기) */
export function sizeOf(type: string): number {
  const arr = type.match(/^(.+)\[(\d+)\]$/)
  if (arr) return sizeOf(arr[1]) * Number(arr[2])
  if (type.endsWith('*')) return 8
  if (type === 'char' || type === 'bool') return 1
  if (type === 'double' || type === 'long long') return 8
  return 4
}

/** 배열 원소 하나의 크기 */
export function elementSize(type: string): number {
  const arr = type.match(/^(.+)\[(\d+)\]$/)
  return arr ? sizeOf(arr[1]) : sizeOf(type)
}

export const isPtr = (v: MemValue): v is PtrValue => typeof v === 'object' && v !== null && !Array.isArray(v)

export function formatAddr(addr: number): string {
  return `0x${addr.toString(16)}`
}

/** 포인터가 가리키는 실제 주소 (대상이 없으면 null) */
export function pointerAddress(state: MemState, p: PtrValue): number | null {
  const target = state.boxes[p.ptr]
  if (!target) return null
  return target.addr + (p.index ?? 0) * elementSize(target.type)
}

const clone = (s: MemState): MemState => ({
  frames: s.frames.map((f) => ({ ...f, boxIds: [...f.boxIds] })),
  heapIds: [...s.heapIds],
  boxes: Object.fromEntries(
    Object.entries(s.boxes).map(([k, b]) => [
      k,
      { ...b, labels: [...b.labels], value: Array.isArray(b.value) ? [...b.value] : b.value },
    ]),
  ),
  nextStack: s.nextStack,
  nextHeap: s.nextHeap,
})

function requireBox(s: MemState, id: string): Box {
  const box = s.boxes[id]
  if (!box) throw new Error(`메모리 시나리오 오류: 상자 '${id}' 가 없어요`)
  return box
}

export function applyOp(prev: MemState, op: MemOp): MemState {
  const s = clone(prev)
  const top = s.frames.at(-1)
  switch (op.op) {
    case 'push':
      s.frames.push({ name: op.frame, boxIds: [] })
      break
    case 'pop': {
      if (!top) throw new Error('메모리 시나리오 오류: 닫을 프레임이 없어요')
      s.frames.pop()
      for (const id of top.boxIds) delete s.boxes[id]
      for (const box of Object.values(s.boxes)) box.labels = box.labels.filter((l) => l.frame !== top.name)
      // 스택 주소를 되돌린다 (프레임이 끝나면 그 자리는 다시 쓰인다)
      const used = top.boxIds.length ? Math.min(...top.boxIds.map((id) => prev.boxes[id].addr)) : s.nextStack
      s.nextStack = used
      break
    }
    case 'decl': {
      if (!top) throw new Error('메모리 시나리오 오류: 변수를 선언할 프레임이 없어요')
      if (s.boxes[op.id]) throw new Error(`메모리 시나리오 오류: 상자 '${op.id}' 가 이미 있어요`)
      s.boxes[op.id] = {
        id: op.id,
        labels: [{ name: op.name, frame: top.name, alias: false }],
        type: op.type,
        value: op.value,
        addr: s.nextStack,
        heap: false,
        freed: false,
      }
      s.nextStack += sizeOf(op.type)
      top.boxIds.push(op.id)
      break
    }
    case 'alias': {
      if (!top) throw new Error('메모리 시나리오 오류: 프레임이 없어요')
      requireBox(s, op.id).labels.push({ name: op.name, frame: top.name, alias: true })
      break
    }
    case 'set': {
      const box = requireBox(s, op.id)
      if (op.index !== undefined) {
        if (!Array.isArray(box.value)) throw new Error(`메모리 시나리오 오류: '${op.id}' 는 배열이 아니에요`)
        box.value[op.index] = op.value as number
      } else {
        box.value = op.value
      }
      break
    }
    case 'new':
      s.boxes[op.id] = {
        id: op.id,
        labels: [],
        type: op.type,
        value: op.value,
        addr: s.nextHeap,
        heap: true,
        freed: false,
      }
      s.nextHeap += 16
      s.heapIds.push(op.id)
      break
    case 'delete':
      requireBox(s, op.id).freed = true
      break
  }
  return s
}

/** 이 연산이 바꾸는 칸의 키 ('id' 또는 'id[index]') */
export function touchedKeys(op: MemOp): string[] {
  switch (op.op) {
    case 'decl':
    case 'alias':
    case 'new':
    case 'delete':
      return [op.id]
    case 'set':
      return [op.index !== undefined ? `${op.id}[${op.index}]` : op.id]
    default:
      return []
  }
}

export interface Prediction {
  question: string
  choices: string[]
  answer: number
  explanation: string
}

export interface MemStep {
  /** 강조할 코드 줄 (1부터) */
  line: number
  ops: MemOp[]
  note: string
  /** 이 단계를 보여 주기 전에 먼저 맞혀 보는 문제 */
  predict?: Prediction
}

export interface MemScenario {
  id: string
  emoji: string
  title: string
  summary: string
  code: string
  steps: MemStep[]
  xp: number
}

export interface StepFrame {
  state: MemState
  /** 이 단계에서 바뀐 칸 키 */
  changed: Set<string>
}

/** 각 단계를 적용한 뒤의 상태 목록 */
export function computeFrames(steps: MemStep[]): StepFrame[] {
  const out: StepFrame[] = []
  let state = emptyState()
  for (const step of steps) {
    for (const op of step.ops) state = applyOp(state, op)
    out.push({ state, changed: new Set(step.ops.flatMap(touchedKeys)) })
  }
  return out
}
