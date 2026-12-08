/**
 * C++ 코드 실행기.
 * 사용자 코드를 우리 쪽에서 직접 실행하지 않고, 외부 샌드박스(Compiler Explorer)에 맡긴다.
 * 다른 실행 서비스(Judge0 등)로 바꾸려면 Runner 인터페이스만 새로 구현하면 된다.
 */

export interface RunResult {
  /** 컴파일 성공 여부 */
  compiled: boolean
  /** 컴파일 에러/경고 메시지 */
  compileOutput: string
  stdout: string
  stderr: string
  /** 프로그램 종료 코드 (실행되지 않았으면 null) */
  exitCode: number | null
  timedOut: boolean
}

export interface Runner {
  run(source: string, stdin: string): Promise<RunResult>
}

// eslint-disable-next-line no-control-regex -- ANSI 색상 코드 제거용
const ANSI = /\u001b\[[0-9;]*m/g

type Line = { text: string }

function joinLines(lines: Line[] | undefined): string {
  if (!lines || lines.length === 0) return ''
  return lines.map((l) => l.text.replace(ANSI, '')).join('\n')
}

interface GodboltResponse {
  code?: number
  didExecute?: boolean
  timedOut?: boolean
  stdout?: Line[]
  stderr?: Line[]
  buildResult?: { code?: number; stdout?: Line[]; stderr?: Line[] }
}

export function parseGodboltResponse(data: GodboltResponse): RunResult {
  const build = data.buildResult ?? {}
  const compileOutput = [joinLines(build.stdout), joinLines(build.stderr)]
    .filter(Boolean)
    .join('\n')
  const compiled = (build.code ?? 0) === 0 && data.didExecute !== false
  return {
    compiled,
    compileOutput,
    stdout: compiled ? joinLines(data.stdout) : '',
    stderr: compiled ? joinLines(data.stderr) : '',
    exitCode: compiled ? (data.code ?? null) : null,
    timedOut: Boolean(data.timedOut),
  }
}

export class GodboltRunner implements Runner {
  private compiler: string
  private baseUrl: string
  private fetchFn: typeof fetch

  constructor(
    compiler = 'g132', // GCC 13.2
    baseUrl = 'https://godbolt.org',
    fetchFn: typeof fetch = (...args) => fetch(...args),
  ) {
    this.compiler = compiler
    this.baseUrl = baseUrl
    this.fetchFn = fetchFn
  }

  async run(source: string, stdin: string): Promise<RunResult> {
    const res = await this.fetchFn(`${this.baseUrl}/api/compiler/${this.compiler}/compile`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        source,
        lang: 'c++',
        options: {
          userArguments: '-std=c++17 -O1 -fdiagnostics-color=never',
          executeParameters: { args: [], stdin },
          compilerOptions: { executorRequest: true },
          filters: { execute: true },
          tools: [],
          libraries: [],
        },
        allowStoreCodeDebug: false,
      }),
    })
    if (!res.ok) {
      throw new Error(`실행 서버 응답 오류 (HTTP ${res.status})`)
    }
    return parseGodboltResponse((await res.json()) as GodboltResponse)
  }
}

export const defaultRunner: Runner = new GodboltRunner()
