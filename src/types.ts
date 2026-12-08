export interface TestCase {
  /** 표준 입력(stdin)으로 들어갈 값 */
  input: string
  /** 기대하는 표준 출력 */
  expected: string
}

export interface Problem {
  id: string
  title: string
  /** 레슨 본문. ``` 로 감싼 부분은 코드 블록, ` 로 감싼 부분은 인라인 코드 */
  lesson: string
  /** 해야 할 일 */
  task: string
  starterCode: string
  tests: TestCase[]
  hints: string[]
  xp: number
}

export interface Chapter {
  id: number
  name: string
  emoji: string
  description: string
  problems: Problem[]
}
