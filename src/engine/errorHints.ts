/**
 * GCC 컴파일 에러를 초보자용 한국어 설명으로 바꾼다.
 */

export interface ErrorHint {
  /** 에러가 난 줄 번호 (찾을 수 있으면) */
  line: number | null
  message: string
}

// GCC는 환경에 따라 ‘이름’ 또는 'name' 형태로 따옴표를 쓴다.
const Q = `[‘’'\`"]`
const NAME = `${Q}([^’'\`"]+)[’'\`"]`

const IOSTREAM_NAMES = new Set(['cout', 'cin', 'endl'])

interface Rule {
  pattern: RegExp
  explain: (m: RegExpMatchArray) => string
}

const RULES: Rule[] = [
  {
    pattern: new RegExp(`expected ${Q};${Q}`),
    explain: () => '세미콜론(;)이 빠졌어요! 이 줄이나 바로 윗줄 끝에 ; 를 붙였는지 확인해 보세요.',
  },
  {
    pattern: new RegExp(`${NAME} was not declared in this scope`),
    explain: (m) => {
      const name = m[1]
      if (IOSTREAM_NAMES.has(name)) {
        return `\`${name}\`을(를) 찾을 수 없어요. 맨 위에 #include <iostream> 이 있는지, 그리고 std::${name} 처럼 std:: 를 붙였는지 확인해 보세요.`
      }
      return `\`${name}\`이라는 이름을 모르겠대요. 변수라면 먼저 선언했는지(예: int ${name};), 함수라면 사용하는 곳보다 위에 만들었는지, 철자나 대소문자가 맞는지 확인해 보세요.`
    },
  },
  {
    pattern: new RegExp(`${NAME} is not a member of ${Q}std${Q}`),
    explain: (m) => `std 안에 \`${m[1]}\`이(가) 없대요. 철자를 확인하거나 필요한 #include 를 추가해 보세요.`,
  },
  {
    pattern: new RegExp(`expected ${Q}\\}${Q} at end of input`),
    explain: () => '닫는 중괄호 } 가 부족해요. 여는 { 와 닫는 } 의 개수가 같은지 세어 보세요.',
  },
  {
    pattern: new RegExp(`expected ${Q}\\)${Q}`),
    explain: () => '닫는 괄호 ) 가 빠진 것 같아요. 괄호 짝을 확인해 보세요.',
  },
  {
    pattern: /missing terminating (["'])/,
    explain: () => '따옴표가 닫히지 않았어요. 문자열은 "이렇게" 큰따옴표로 열고 닫아야 해요.',
  },
  {
    pattern: new RegExp(`no match for ${Q}operator(<<|>>)${Q}`),
    explain: () =>
      '<< 와 >> 의 방향을 확인해 보세요. 출력은 std::cout << 값, 입력은 std::cin >> 변수 예요.',
  },
  {
    pattern: new RegExp(`(?:redeclaration|conflicting declaration) of ${Q}?(?:int |double |char |bool )?([^’'\`"]+)`),
    explain: (m) => `같은 이름(\`${m[1]}\`)의 변수를 두 번 선언했어요. 두 번째에는 자료형(int 등)을 빼고 값만 바꿔 보세요.`,
  },
  {
    pattern: /lvalue required as left operand of assignment/,
    explain: () =>
      '= 왼쪽에는 값을 담을 변수가 와야 해요. 같은지 비교하려던 거라면 == 를 써야 해요.',
  },
  {
    pattern: new RegExp(`${Q}::main${Q} must return ${Q}int${Q}`),
    explain: () => 'main 함수는 int main() 으로 써야 해요.',
  },
  {
    pattern: new RegExp(`expected primary-expression before`),
    explain: () => '여기에 값이나 변수가 와야 하는데 빠져 있어요. 연산자나 괄호 사이가 비어 있지 않은지 확인해 보세요.',
  },
  {
    pattern: new RegExp(`${NAME} is an inaccessible base of`),
    explain: (m) =>
      `상속할 때 public 을 빠뜨린 것 같아요. class 자식 : public ${m[1]} 처럼 써야 자식을 부모 포인터나 참조로 가리킬 수 있어요.`,
  },
  {
    pattern: /is private within this context/,
    explain: () =>
      'private 멤버는 클래스 밖에서 직접 쓸 수 없어요. public 멤버 함수(예: getter)를 통해 접근하거나, 꼭 필요하면 public 으로 옮기세요.',
  },
  {
    pattern: /declaration of [‘'`"]auto [^’'`"]+[’'`"] has no initializer/,
    explain: () => 'auto 는 초기값을 보고 자료형을 정해요. 선언할 때 값을 넣어 주거나(auto x = 0;), int 처럼 자료형을 직접 쓰세요.',
  },
  {
    pattern: /invalid operands of types/,
    explain: () =>
      '이 자료형끼리는 이 계산을 할 수 없어요. 포인터라면 * 를 붙여 가리키는 값을 꺼냈는지 확인해 보세요 (p 는 주소, *p 는 값).',
  },
  {
    pattern: /invalid conversion from|cannot convert/,
    explain: () => '자료형이 맞지 않아요. 예를 들어 int 변수에 문자열을 넣으려고 하지 않았는지 확인해 보세요.',
  },
  {
    pattern: /stray ['‘]\\[0-9]+['’] in program/,
    explain: () => '코드에 이상한 문자가 섞여 있어요. 한글 따옴표(“ ”)나 전각 문자를 쓰지 않았는지 확인해 보세요.',
  },
]

const ERROR_LINE = /^[^:\n]*:(\d+):\d+: (?:fatal )?error: (.*)$/

/** 컴파일러 출력에서 에러 줄만 골라 한국어 설명을 붙인다. 같은 설명은 한 번만. */
export function explainCompileErrors(compileOutput: string): ErrorHint[] {
  const hints: ErrorHint[] = []
  const seen = new Set<string>()
  for (const raw of compileOutput.split('\n')) {
    const m = raw.match(ERROR_LINE)
    if (!m) continue
    const line = Number(m[1])
    const text = m[2]
    let message = `알 수 없는 에러예요: ${text}`
    for (const rule of RULES) {
      const rm = text.match(rule.pattern)
      if (rm) {
        message = rule.explain(rm)
        break
      }
    }
    const key = `${line}|${message}`
    if (seen.has(key)) continue
    seen.add(key)
    hints.push({ line, message })
  }
  if (hints.length === 0 && compileOutput.trim()) {
    hints.push({ line: null, message: '컴파일에 실패했어요. 아래 원본 메시지를 확인해 보세요.' })
  }
  return hints
}
