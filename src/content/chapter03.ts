import type { Chapter } from '../types'

const chapter03: Chapter = {
  id: 3,
  name: '반복의 동굴',
  emoji: '🌀',
  description: 'for 와 while — 같은 일을 여러 번 시키는 마법',
  problems: [
    {
      id: 'loop-01',
      title: '숫자 세기',
      lesson: `같은 일을 여러 번 할 때는 \`for\` 반복문을 써요.

\`\`\`
for (int i = 1; i <= 3; i++) {
    std::cout << i << "\\n";
}
// 출력: 1 2 3 (한 줄에 하나씩)
\`\`\`
- \`int i = 1\` : 시작값
- \`i <= 3\` : 이 조건이 참인 동안 반복
- \`i++\` : 한 바퀴 돌 때마다 i 를 1 증가`,
      task: '정수 N을 입력받아 1부터 N까지 한 줄에 하나씩 출력하세요.',
      starterCode: `#include <iostream>

int main() {
    int n;
    std::cin >> n;

    return 0;
}
`,
      tests: [
        { input: '3', expected: '1\n2\n3' },
        { input: '1', expected: '1' },
        { input: '7', expected: '1\n2\n3\n4\n5\n6\n7' },
      ],
      hints: ['for (int i = 1; i <= n; i++) { ... }'],
      xp: 30,
    },
    {
      id: 'loop-output-1',
      type: 'output',
      title: '건너뛰는 반복',
      lesson: `\`i++\` 대신 \`i += 3\` 을 쓰면 3 씩 건너뛰며 반복해요.
반복할 때마다 i 의 값과 조건을 한 줄씩 적어 보면 결과를 정확히 알 수 있어요.

\`\`\`
i = 0  → 0 < 10 참   → 출력
i = 3  → 3 < 10 참   → 출력
...
\`\`\`
이렇게 표를 그려 가며 따라가 보세요!`,
      task: '이 프로그램은 무엇을 출력할까요?',
      code: `#include <iostream>

int main() {
    for (int i = 0; i < 10; i += 3) {
        std::cout << i << " ";
    }
    return 0;
}`,
      choices: ['0 3 6 9', '0 3 6', '3 6 9', '0 3 6 9 12'],
      answer: 0,
      explanation: 'i 는 0, 3, 6, 9 로 커져요. 다음 값 12 는 i < 10 이 거짓이라 반복이 끝나요.',
      hints: ['i 가 0 일 때부터 시작해요.', '9 + 3 = 12 는 10 보다 작을까요?'],
      xp: 20,
    },
    {
      id: 'loop-02',
      title: '1부터 N까지의 합',
      lesson: `반복문 바깥에 "누적용" 변수를 만들어 두고, 반복할 때마다 더해 나가요.

\`\`\`
int total = 0;
for (int i = 1; i <= 3; i++) {
    total += i;   // total = total + i 와 같아요
}
std::cout << total; // 6
\`\`\`
누적 변수는 반드시 **반복문 바깥**에서 0으로 시작해야 해요!`,
      task: '정수 N을 입력받아 1 + 2 + ... + N 의 값을 출력하세요.',
      starterCode: `#include <iostream>

int main() {
    int n;
    std::cin >> n;

    return 0;
}
`,
      tests: [
        { input: '3', expected: '6' },
        { input: '10', expected: '55' },
        { input: '100', expected: '5050' },
        { input: '1', expected: '1' },
      ],
      hints: [
        'int sum = 0; 을 반복문 위에 선언하세요.',
        '반복문 안에서 sum += i; 를 하고, 반복이 끝난 뒤에 출력해요.',
      ],
      xp: 30,
    },
    {
      id: 'loop-bug-1',
      type: 'bugfix',
      title: '사라지는 합계',
      lesson: `🐛 반복문에서 자주 나오는 버그 두 가지!

1. **변수의 범위**: \`{ }\` 안에서 선언한 변수는 \`}\` 를 벗어나면 사라져요. 그리고 반복할 때마다 새로 만들어져요.
2. **하나 차이 에러 (off-by-one)**: \`<\` 와 \`<=\` 를 헷갈려서 한 번 덜 (또는 더) 반복하는 실수예요.`,
      task: '정수 N을 입력받아 1부터 N까지 중 짝수의 합을 출력해야 해요. 버그를 모두 찾아 고치세요.\n\n입력 예: 10\n출력 예: 30',
      starterCode: `#include <iostream>

int main() {
    int n;
    std::cin >> n;
    for (int i = 1; i < n; i++) {
        int sum = 0;
        if (i % 2 == 0) {
            sum += i;
        }
    }
    std::cout << sum << "\\n";
    return 0;
}
`,
      tests: [
        { input: '10', expected: '30' },
        { input: '4', expected: '6' },
        { input: '7', expected: '12' },
        { input: '1', expected: '0' },
      ],
      hints: [
        'sum 은 반복문 바깥(위)에서 한 번만 0 으로 만들어야 해요.',
        'N 이 10 이면 10 도 더해야 해요. 반복 조건을 확인해 보세요.',
      ],
      xp: 35,
    },
    {
      id: 'loop-03',
      title: '구구단 N단',
      lesson: `반복문 안에서 글자와 변수를 섞어 출력하면 표를 만들 수 있어요.

\`\`\`
for (int i = 1; i <= 3; i++) {
    std::cout << "3 x " << i << " = " << 3 * i << "\\n";
}
\`\`\``,
      task: '정수 N을 입력받아 구구단 N단을 출력하세요.\n\n입력 예: 2\n출력 예:\n2 x 1 = 2\n2 x 2 = 4\n...\n2 x 9 = 18',
      starterCode: `#include <iostream>

int main() {
    int n;
    std::cin >> n;

    return 0;
}
`,
      tests: [
        {
          input: '2',
          expected: '2 x 1 = 2\n2 x 2 = 4\n2 x 3 = 6\n2 x 4 = 8\n2 x 5 = 10\n2 x 6 = 12\n2 x 7 = 14\n2 x 8 = 16\n2 x 9 = 18',
        },
        {
          input: '7',
          expected: '7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63',
        },
      ],
      hints: [
        'i 를 1부터 9까지 반복하세요.',
        'std::cout << n << " x " << i << " = " << n * i << "\\n";',
      ],
      xp: 35,
    },
    {
      id: 'loop-04',
      title: '별 피라미드',
      lesson: `반복문 안에 반복문을 넣을 수 있어요 (**중첩 반복**).
바깥 반복은 "줄", 안쪽 반복은 "그 줄에 찍을 것"이라고 생각하면 쉬워요.

\`\`\`
for (int row = 1; row <= 2; row++) {
    for (int col = 1; col <= 3; col++) {
        std::cout << "#";
    }
    std::cout << "\\n";
}
// ###
// ###
\`\`\``,
      task: '정수 N을 입력받아 i번째 줄에 별(*)을 i개 찍는 삼각형을 출력하세요.\n\n입력 예: 3\n출력 예:\n*\n**\n***',
      starterCode: `#include <iostream>

int main() {
    int n;
    std::cin >> n;

    return 0;
}
`,
      tests: [
        { input: '3', expected: '*\n**\n***' },
        { input: '1', expected: '*' },
        { input: '5', expected: '*\n**\n***\n****\n*****' },
      ],
      hints: [
        '안쪽 반복의 끝 조건이 바깥 반복 변수(row)에 따라 달라져요: col <= row',
        '안쪽 반복이 끝난 뒤에 줄바꿈 "\\n" 을 출력하세요.',
      ],
      xp: 40,
    },
    {
      id: 'loop-puzzle-1',
      type: 'puzzle',
      title: '로켓 카운트다운',
      lesson: `\`while\` 반복문은 이런 모양이에요.

\`\`\`
while (조건) {
    // 반복할 일
    // 조건을 바꾸는 코드 (없으면 무한 반복!)
}
\`\`\`
\`n--\` 는 n 을 1 줄여요.`,
      task: 'main 함수 안에 들어갈 코드예요. 아래처럼 출력되도록 조각을 순서대로 놓으세요.\n\n3\n2\n1\n발사!',
      lines: [
        'int n = 3;',
        'while (n > 0) {',
        'std::cout << n << "\\n";',
        'n--;',
        '}',
        'std::cout << "발사!\\n";',
      ],
      distractors: ['n++;'],
      explanation: '숫자를 먼저 출력한 다음 n 을 줄여야 3, 2, 1 이 나와요. 순서를 바꾸면 2, 1, 0 이 출력돼요.',
      hints: ['"발사!" 는 반복이 모두 끝난 뒤에 한 번만 출력돼요.', 'n 이 3 → 2 → 1 로 줄어들어야 해요.'],
      xp: 25,
    },
    {
      id: 'loop-05',
      title: 'FizzBuzz 보스전',
      lesson: `🏆 반복의 동굴 마지막 관문! 반복문 + 조건문을 함께 써 봐요.

\`while\` 반복문도 있어요. 조건이 참인 동안 계속 돌아요.

\`\`\`
int i = 1;
while (i <= 3) {
    std::cout << i << "\\n";
    i++;
}
\`\`\`
for 와 while 중 편한 걸 쓰면 돼요. 조건 검사 **순서**를 잘 생각해 보세요!`,
      task: '정수 N을 입력받아 1부터 N까지 한 줄에 하나씩 출력하되,\n3의 배수는 Fizz, 5의 배수는 Buzz, 15의 배수는 FizzBuzz 를 출력하세요.',
      starterCode: `#include <iostream>

int main() {
    int n;
    std::cin >> n;

    return 0;
}
`,
      tests: [
        { input: '5', expected: '1\n2\nFizz\n4\nBuzz' },
        {
          input: '15',
          expected: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz',
        },
      ],
      hints: [
        '15의 배수는 3의 배수이기도 해요. 어떤 조건을 먼저 검사해야 할까요?',
        'if (i % 15 == 0) ... else if (i % 3 == 0) ... else if (i % 5 == 0) ... else ...',
      ],
      xp: 50,
    },
  ],
}

export default chapter03
