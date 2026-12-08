export interface TestCase {
  /** 표준 입력(stdin)으로 들어갈 값 */
  input: string
  /** 기대하는 표준 출력 */
  expected: string
}

interface BaseProblem {
  id: string
  title: string
  /** 레슨 본문. ``` 로 감싼 부분은 코드 블록, ` 로 감싼 부분은 인라인 코드 */
  lesson: string
  /** 해야 할 일 */
  task: string
  hints: string[]
  xp: number
  /** 레슨과 연결된 메모리 실험실 시나리오 id */
  visual?: string
}

/** 코드를 직접 작성해 테스트를 통과하는 문제. bugfix 는 버그가 숨은 코드를 고치는 문제 */
export interface CodeProblem extends BaseProblem {
  type?: 'code' | 'bugfix'
  starterCode: string
  tests: TestCase[]
}

/** 코드를 읽고 출력 결과를 고르는 객관식 문제 */
export interface OutputProblem extends BaseProblem {
  type: 'output'
  code: string
  choices: string[]
  /** choices 중 정답의 인덱스 */
  answer: number
  /** 정답 공개 후 보여 줄 해설 */
  explanation: string
}

/** 섞인 코드 줄을 올바른 순서로 배치하는 문제 (Parsons 문제) */
export interface PuzzleProblem extends BaseProblem {
  type: 'puzzle'
  /** 정답 순서의 코드 줄. 들여쓰기는 자동으로 붙이므로 쓰지 않는다 */
  lines: string[]
  /** 함정 줄 (정답에 쓰이지 않음) */
  distractors?: string[]
  explanation: string
}

export type Problem = CodeProblem | OutputProblem | PuzzleProblem

export type ProblemKind = 'code' | 'bugfix' | 'output' | 'puzzle'

export function problemKind(p: Problem): ProblemKind {
  return p.type ?? 'code'
}

export const KIND_INFO: Record<ProblemKind, { icon: string; label: string }> = {
  code: { icon: '💻', label: '코딩' },
  bugfix: { icon: '🐛', label: '버그 헌트' },
  output: { icon: '❓', label: '출력 맞히기' },
  puzzle: { icon: '🧩', label: '코드 퍼즐' },
}

export interface Chapter {
  id: number
  name: string
  emoji: string
  description: string
  problems: Problem[]
}
