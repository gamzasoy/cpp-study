import type { Chapter } from '../types'

const chapter04: Chapter = {
  id: 4,
  name: '함수의 탑',
  emoji: '🗼',
  description: '함수 — 코드에 이름을 붙여 몇 번이고 다시 쓰기',
  problems: [
    {
      id: 'func-01',
      title: '나만의 첫 함수',
      lesson: `**함수**는 여러 줄의 코드에 이름을 붙인 것이에요. 한 번 만들어 두면 이름만 불러서 몇 번이고 실행할 수 있어요.

\`\`\`
void cheer() {             // 함수 만들기 (정의)
    std::cout << "화이팅!\\n";
}

int main() {
    cheer();               // 함수 부르기 (호출)
    cheer();
}
\`\`\`
- \`void\` 는 "돌려주는 값이 없다"는 뜻이에요.
- 함수는 **main 보다 위에** 만들어야 main 에서 쓸 수 있어요.`,
      task: 'sayHello 함수를 만들어서 안녕하세요! 를 출력하게 하고, main 에서 3번 호출하세요.\n\n출력:\n안녕하세요!\n안녕하세요!\n안녕하세요!',
      starterCode: `#include <iostream>

// 여기에 sayHello 함수를 만드세요


int main() {
    // sayHello 를 3번 호출하세요

    return 0;
}
`,
      tests: [{ input: '', expected: '안녕하세요!\n안녕하세요!\n안녕하세요!' }],
      hints: [
        'void sayHello() { ... } 모양으로 만들어요.',
        'main 안에서 sayHello(); 를 세 줄 쓰면 돼요.',
      ],
      xp: 30,
    },
    {
      id: 'func-02',
      title: '제곱 계산기',
      lesson: `함수에 값을 넘겨주고(**매개변수**), 결과를 돌려받을(**반환값**) 수 있어요.

\`\`\`
int twice(int x) {     // int 를 받아서 int 를 돌려줌
    return x * 2;      // return 으로 결과를 돌려줌
}

int main() {
    int r = twice(5);  // r 은 10
    std::cout << twice(r); // 20
}
\`\`\`
함수 이름 앞의 \`int\` 는 "int 를 돌려준다"는 뜻이에요.`,
      task: '정수 하나를 받아 제곱을 돌려주는 square 함수를 만들고, 입력받은 수의 제곱을 출력하세요.\n\n입력 예: 3\n출력 예: 9',
      starterCode: `#include <iostream>

// 여기에 int square(int x) 함수를 만드세요


int main() {
    int n;
    std::cin >> n;
    // square 를 사용해서 출력하세요

    return 0;
}
`,
      tests: [
        { input: '3', expected: '9' },
        { input: '-4', expected: '16' },
        { input: '0', expected: '0' },
        { input: '12', expected: '144' },
      ],
      hints: ['int square(int x) { return x * x; }', 'std::cout << square(n) << "\\n";'],
      xp: 30,
    },
    {
      id: 'func-output-1',
      type: 'output',
      title: '복사된 매개변수',
      visual: 'swap',
      lesson: `함수에 값을 넘기면 함수는 그 값의 **복사본**을 받아요 (값 전달).
함수 안에서 복사본을 바꿔도 원래 변수는 그대로예요.

메모리 실험실의 "값 전달 vs 참조 전달" 실험을 보면 복사본 상자가 생겼다 사라지는 모습을 볼 수 있어요.`,
      task: '이 프로그램은 무엇을 출력할까요?',
      code: `#include <iostream>

int addOne(int x) {
    x = x + 1;
    return x;
}

int main() {
    int a = 5;
    int b = addOne(a);
    std::cout << a << " " << b;
    return 0;
}`,
      choices: ['5 6', '6 6', '5 5', '6 5'],
      answer: 0,
      explanation: 'addOne 의 x 는 a 의 복사본이에요. x 가 6 이 되어 b 에 돌려주지만, a 는 그대로 5 예요.',
      hints: ['함수 안의 x 와 main 의 a 는 서로 다른 상자예요.'],
      xp: 20,
    },
    {
      id: 'func-03',
      title: '두 점 사이의 거리',
      lesson: `함수 안에서 \`if\` 를 쓰고, 상황에 따라 다른 값을 \`return\` 할 수 있어요.
\`return\` 을 만나면 함수는 그 자리에서 바로 끝나요.

\`\`\`
int sign(int x) {
    if (x > 0) return 1;
    if (x < 0) return -1;
    return 0;
}
\`\`\`
그리고 만든 함수는 다른 계산 안에서 바로 쓸 수 있어요: \`sign(a - b)\``,
      task: '절댓값을 돌려주는 absolute 함수를 만들고, 수직선 위의 두 점 a, b 사이의 거리(|a - b|)를 출력하세요.\n\n입력 예: 3 10\n출력 예: 7',
      starterCode: `#include <iostream>

// int absolute(int x) 를 만드세요


int main() {
    int a, b;
    std::cin >> a >> b;

    return 0;
}
`,
      tests: [
        { input: '3 10', expected: '7' },
        { input: '10 3', expected: '7' },
        { input: '-5 5', expected: '10' },
        { input: '4 4', expected: '0' },
      ],
      hints: [
        '음수면 -x, 아니면 x 를 돌려주면 돼요.',
        'std::cout << absolute(a - b) << "\\n";',
      ],
      xp: 30,
    },
    {
      id: 'func-puzzle-1',
      type: 'puzzle',
      title: '짝수 판별 함수 조립',
      lesson: `참/거짓을 돌려주는 함수는 \`bool\` 을 써요.
비교식 자체가 참/거짓 값이라서 바로 \`return\` 할 수 있어요.

\`\`\`
bool isPositive(int n) {
    return n > 0;
}
\`\`\`
\`std::cout\` 으로 bool 을 출력하면 참은 \`1\`, 거짓은 \`0\` 이 나와요.`,
      task: '짝수인지 알려 주는 isEven 함수와, 그 함수를 쓰는 main 을 조립하세요.',
      lines: [
        '#include <iostream>',
        'bool isEven(int n) {',
        'return n % 2 == 0;',
        '}',
        'int main() {',
        'std::cout << isEven(4);',
        'return 0;',
        '}',
      ],
      distractors: ['return n % 2 = 0;'],
      explanation: '함수는 main 보다 먼저 만들어야 해요. 비교는 == 이고, = 는 대입이라 여기서 쓰면 컴파일 에러가 나요.',
      hints: ['#include 다음에는 isEven 함수가 와요.', 'main 은 맨 마지막이에요.'],
      xp: 25,
    },
    {
      id: 'func-04',
      title: '진짜로 바꾸는 swap',
      visual: 'swap',
      lesson: `매개변수 앞에 \`&\` 를 붙이면 복사본이 아니라 **원래 변수 자체**를 받아요 (참조 전달).

\`\`\`
void reset(int& x) {
    x = 0;        // 원래 변수가 0 이 됨
}

int main() {
    int score = 90;
    reset(score);
    std::cout << score; // 0
}
\`\`\`
"🧪 메모리 속에서 직접 보기" 로 값 전달과 참조 전달의 차이를 꼭 확인해 보세요!`,
      task: '두 변수의 값을 맞바꾸는 swapValues 함수를 만드세요. main 은 이미 작성되어 있어요.\n\n입력 예: 1 2\n출력 예: 2 1',
      starterCode: `#include <iostream>

void swapValues(int& a, int& b) {
    // 여기에 a 와 b 를 맞바꾸는 코드를 작성하세요

}

int main() {
    int a, b;
    std::cin >> a >> b;
    swapValues(a, b);
    std::cout << a << " " << b << "\\n";
    return 0;
}
`,
      tests: [
        { input: '1 2', expected: '2 1' },
        { input: '5 -3', expected: '-3 5' },
        { input: '7 7', expected: '7 7' },
      ],
      hints: [
        '값을 잠시 보관할 임시 변수가 필요해요: int t = a;',
        'int t = a; a = b; b = t;',
      ],
      xp: 35,
    },
    {
      id: 'func-bug-1',
      type: 'bugfix',
      title: '사라진 보너스 점수',
      visual: 'swap',
      lesson: `🐛 함수와 관련된 대표적인 버그 두 가지!

1. **함수를 쓰기 전에 만들지 않음**: C++ 은 위에서 아래로 읽어요. main 아래에 만든 함수는 main 에서 아직 "모르는" 이름이에요.
2. **값 전달로 원본을 바꾸려 함**: \`&\` 없이 받으면 복사본만 바뀌고 원본은 그대로예요.`,
      task: '점수를 입력받아 보너스 10점을 더해 출력해야 해요. 버그를 모두 찾아 고치세요.\n\n입력 예: 50\n출력 예: 60',
      starterCode: `#include <iostream>

int main() {
    int score;
    std::cin >> score;
    addBonus(score);
    std::cout << score << "\\n";
    return 0;
}

void addBonus(int score) {
    score = score + 10;
}
`,
      tests: [
        { input: '50', expected: '60' },
        { input: '95', expected: '105' },
        { input: '0', expected: '10' },
      ],
      hints: [
        'addBonus 함수를 main 보다 위로 옮기세요.',
        '원래 변수를 바꾸려면 매개변수를 int& score 로 받아야 해요.',
      ],
      xp: 35,
    },
    {
      id: 'func-05',
      title: '팩토리얼 보스전',
      lesson: `🏆 함수의 탑 꼭대기! 함수 안에서 **자기 자신을 다시 부르는** 것을 **재귀**라고 해요.

\`\`\`
int sumTo(int n) {
    if (n == 0) return 0;        // 멈추는 조건 (꼭 필요!)
    return n + sumTo(n - 1);     // 더 작은 문제로 나눠서 해결
}
// sumTo(3) = 3 + sumTo(2) = 3 + 2 + sumTo(1) = ... = 6
\`\`\`
재귀가 어렵다면 for 반복문으로 풀어도 괜찮아요!`,
      task: 'n! (1부터 n까지의 곱)을 돌려주는 factorial 함수를 만들고, 입력받은 n 의 팩토리얼을 출력하세요. 0! 은 1 이에요. (n ≤ 12)\n\n입력 예: 5\n출력 예: 120',
      starterCode: `#include <iostream>

// int factorial(int n) 을 만드세요


int main() {
    int n;
    std::cin >> n;

    return 0;
}
`,
      tests: [
        { input: '5', expected: '120' },
        { input: '0', expected: '1' },
        { input: '1', expected: '1' },
        { input: '10', expected: '3628800' },
      ],
      hints: [
        '반복문: int result = 1; 에서 시작해 1부터 n까지 곱해요.',
        '재귀: if (n == 0) return 1; return n * factorial(n - 1);',
      ],
      xp: 50,
    },
  ],
}

export default chapter04
