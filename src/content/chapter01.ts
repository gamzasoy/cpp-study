import type { Chapter } from '../types'

const chapter01: Chapter = {
  id: 1,
  name: '기초 마을',
  emoji: '🏡',
  description: '출력, 변수, 입력 — C++ 모험의 첫걸음',
  problems: [
    {
      id: 'basic-01',
      title: '안녕, C++!',
      lesson: `모든 C++ 프로그램은 \`main\` 함수에서 시작해요.
화면에 글자를 출력할 때는 \`std::cout\` 과 \`<<\` 를 사용합니다.

\`\`\`
#include <iostream>

int main() {
    std::cout << "Hi!" << std::endl;
    return 0;
}
\`\`\`
\`#include <iostream>\` 은 입출력 도구를 가져오는 줄이고, \`std::endl\` 은 줄바꿈이에요.
문장 끝에는 꼭 세미콜론 \`;\` 을 붙여요!`,
      task: '화면에 Hello, C++! 를 출력하세요.',
      starterCode: `#include <iostream>

int main() {
    // 여기에 코드를 작성하세요

    return 0;
}
`,
      tests: [{ input: '', expected: 'Hello, C++!' }],
      hints: [
        'std::cout << "출력할 글자"; 형태로 쓰면 돼요.',
        'std::cout << "Hello, C++!" << std::endl;',
      ],
      xp: 20,
    },
    {
      id: 'basic-02',
      title: '여러 줄 출력하기',
      lesson: `\`std::endl\` 대신 문자열 안에 \`\\n\` 을 써도 줄이 바뀌어요.

\`\`\`
std::cout << "첫째 줄\\n";
std::cout << "둘째 줄\\n";
\`\`\`
\`<<\` 를 이어 붙여서 한 문장으로 여러 개를 출력할 수도 있어요.

\`\`\`
std::cout << "A" << "\\n" << "B" << "\\n";
\`\`\``,
      task: '아래 세 줄을 순서대로 출력하세요.\n\n*\n**\n***',
      starterCode: `#include <iostream>

int main() {

    return 0;
}
`,
      tests: [{ input: '', expected: '*\n**\n***' }],
      hints: ['줄마다 std::cout 을 한 번씩 써도 괜찮아요.', 'std::cout << "*\\n" << "**\\n" << "***\\n";'],
      xp: 20,
    },
    {
      id: 'basic-puzzle-1',
      type: 'puzzle',
      title: '프로그램 조립하기',
      lesson: `C++ 프로그램은 항상 같은 뼈대를 가지고 있어요.

1. 필요한 도구 가져오기 (\`#include\`)
2. \`main\` 함수 열기 \`{\`
3. 할 일 적기
4. \`return 0;\` 으로 끝났다고 알리기
5. \`main\` 함수 닫기 \`}\`

들여쓰기는 자동으로 맞춰 드릴게요. 순서에만 집중하세요!`,
      task: '코드 조각을 눌러서 Hi! 를 출력하는 프로그램을 완성하세요. 하나는 함정이에요!',
      lines: ['#include <iostream>', 'int main() {', 'std::cout << "Hi!\\n";', 'return 0;', '}'],
      distractors: ['std::cout >> "Hi!\\n";'],
      explanation: '출력은 std::cout << 예요. >> 는 입력(std::cin)에서 쓰는 방향이에요.',
      hints: ['맨 처음에는 도구를 가져오는 #include 가 와요.', 'return 0; 은 main 의 닫는 } 바로 앞에 와요.'],
      xp: 20,
    },
    {
      id: 'basic-03',
      title: '변수와 계산',
      visual: 'variables',
      lesson: `**변수**는 값을 담는 상자예요. 정수는 \`int\` 상자에 담아요.

\`\`\`
int apples = 3;
int pears = 4;
std::cout << apples + pears << "\\n"; // 7
\`\`\`
\`+ - * /\` 로 계산할 수 있고, 정수끼리 나누면 소수점 아래는 버려져요. (\`7 / 2\` → \`3\`)
\`%\` 는 나머지예요. (\`7 % 2\` → \`1\`)`,
      task: 'int a = 17, b = 5 일 때 a + b, a - b, a * b, a / b, a % b 를 한 줄에 하나씩 출력하세요.',
      starterCode: `#include <iostream>

int main() {
    int a = 17;
    int b = 5;
    // 다섯 가지 계산 결과를 한 줄에 하나씩 출력하세요

    return 0;
}
`,
      tests: [{ input: '', expected: '22\n12\n85\n3\n2' }],
      hints: [
        'std::cout << a + b << "\\n"; 처럼 쓰면 돼요.',
        '나머지 연산은 a % b 예요. 정수 나눗셈 17 / 5 의 결과는 3 이에요.',
      ],
      xp: 25,
    },
    {
      id: 'basic-output-1',
      type: 'output',
      title: '나눗셈의 비밀',
      lesson: `정수(\`int\`)끼리 나누면 결과도 정수예요. 소수점 아래는 **버려져요**.

- \`9 / 4\` → \`2\`
- \`9 % 4\` → \`1\` (나머지)

실수 결과가 필요하면 \`double\` 을 써야 하는데, 그건 나중에 배워요.`,
      task: '이 프로그램은 무엇을 출력할까요?',
      code: `#include <iostream>

int main() {
    int a = 7;
    int b = 2;
    std::cout << a / b << " " << a % b;
    return 0;
}`,
      choices: ['3.5 0', '3 1', '3 0.5', '4 1'],
      answer: 1,
      explanation: '7 / 2 는 정수 나눗셈이라 3.5 가 아니라 3 이에요. 7 % 2 는 7 을 2 로 나눈 나머지 1 이에요.',
      hints: ['int 끼리 나누면 소수점 아래는 버려져요.'],
      xp: 15,
    },
    {
      id: 'basic-04',
      title: '입력 받아 더하기',
      lesson: `키보드로 값을 입력받을 때는 \`std::cin\` 과 \`>>\` 를 써요. 화살표 방향이 변수 쪽을 향해요!

\`\`\`
int x;
std::cin >> x;      // 입력값을 x 에 저장
std::cout << x * 2; // 두 배 출력
\`\`\`
여러 개를 한 번에 받을 수도 있어요: \`std::cin >> a >> b;\``,
      task: '정수 두 개를 입력받아 두 수의 합을 출력하세요.\n\n입력 예: 3 4\n출력 예: 7',
      starterCode: `#include <iostream>

int main() {
    int a, b;
    // a 와 b 를 입력받고 합을 출력하세요

    return 0;
}
`,
      tests: [
        { input: '3 4', expected: '7' },
        { input: '100 -25', expected: '75' },
        { input: '0 0', expected: '0' },
      ],
      hints: ['std::cin >> a >> b; 로 두 수를 받을 수 있어요.', 'std::cout << a + b << "\\n";'],
      xp: 30,
    },
    {
      id: 'basic-bug-1',
      type: 'bugfix',
      title: '고장 난 곱셈기',
      lesson: `🐛 **버그 헌트!** 이미 작성된 코드에 버그가 숨어 있어요.

버그에는 두 종류가 있어요.
- **컴파일 에러**: 문법이 틀려서 실행조차 안 되는 버그
- **논리 에러**: 실행은 되지만 결과가 틀리는 버그 (더 찾기 어려워요!)

먼저 ▶ 실행을 눌러 보고, 에러 메시지와 결과를 단서로 삼으세요.`,
      task: '두 수를 입력받아 곱을 출력해야 하는 프로그램이에요. 버그를 모두 찾아 고치세요.\n\n입력 예: 3 4\n출력 예: 12',
      starterCode: `#include <iostream>

int main() {
    int a, b;
    std::cin << a << b;
    std::cout << a + b << "\\n";
    return 0;
}
`,
      tests: [
        { input: '3 4', expected: '12' },
        { input: '5 5', expected: '25' },
        { input: '0 9', expected: '0' },
      ],
      hints: [
        '입력할 때 화살표는 변수 쪽을 향해요: std::cin >> a',
        '곱셈 기호는 * 예요.',
      ],
      xp: 30,
    },
    {
      id: 'basic-05',
      title: '직사각형 측량사',
      lesson: `지금까지 배운 것(입력, 변수, 계산, 출력)을 모두 섞어 볼 시간이에요!

직사각형의 **넓이** = 가로 × 세로
직사각형의 **둘레** = (가로 + 세로) × 2

출력할 때 글자와 변수를 섞을 수 있어요.

\`\`\`
std::cout << "넓이: " << area << "\\n";
\`\`\``,
      task: '가로와 세로를 입력받아 넓이와 둘레를 아래 형식으로 출력하세요.\n\n입력 예: 3 5\n출력 예:\n넓이: 15\n둘레: 16',
      starterCode: `#include <iostream>

int main() {
    int w, h;
    std::cin >> w >> h;

    return 0;
}
`,
      tests: [
        { input: '3 5', expected: '넓이: 15\n둘레: 16' },
        { input: '10 10', expected: '넓이: 100\n둘레: 40' },
        { input: '1 7', expected: '넓이: 7\n둘레: 16' },
      ],
      hints: [
        'int area = w * h; 처럼 결과를 변수에 담아 두면 편해요.',
        '둘레는 (w + h) * 2 — 괄호를 빼먹지 마세요!',
      ],
      xp: 35,
    },
  ],
}

export default chapter01
