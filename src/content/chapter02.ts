import type { Chapter } from '../types'

const chapter02: Chapter = {
  id: 2,
  name: '조건의 숲',
  emoji: '🌲',
  description: 'if 와 else — 갈림길에서 길을 고르는 법',
  problems: [
    {
      id: 'cond-01',
      title: '짝수일까 홀수일까',
      lesson: `\`if\` 는 조건이 참일 때만 코드를 실행해요. 아니면 \`else\` 쪽이 실행돼요.

\`\`\`
if (age >= 20) {
    std::cout << "성인\\n";
} else {
    std::cout << "미성년자\\n";
}
\`\`\`
같은지 비교할 때는 \`=\` 가 아니라 \`==\` 를 써요! (\`=\` 는 값을 넣는 것)
비교 연산자: \`==  !=  <  >  <=  >=\``,
      task: '정수 하나를 입력받아 짝수면 짝수, 홀수면 홀수 를 출력하세요.',
      starterCode: `#include <iostream>

int main() {
    int n;
    std::cin >> n;

    return 0;
}
`,
      tests: [
        { input: '4', expected: '짝수' },
        { input: '7', expected: '홀수' },
        { input: '0', expected: '짝수' },
        { input: '-3', expected: '홀수' },
      ],
      hints: [
        '2로 나눈 나머지(n % 2)가 0이면 짝수예요.',
        '음수의 나머지는 -1 이 될 수 있어요. n % 2 == 0 으로 짝수를 먼저 검사하면 안전해요.',
      ],
      xp: 30,
    },
    {
      id: 'cond-02',
      title: '양수, 음수, 영',
      lesson: `선택지가 셋 이상이면 \`else if\` 를 이어 붙여요. 위에서부터 차례로 검사하고, 처음 참인 곳 하나만 실행돼요.

\`\`\`
if (temp > 30) {
    std::cout << "더워요\\n";
} else if (temp > 15) {
    std::cout << "좋아요\\n";
} else {
    std::cout << "추워요\\n";
}
\`\`\``,
      task: '정수를 입력받아 0보다 크면 양수, 작으면 음수, 0이면 영 을 출력하세요.',
      starterCode: `#include <iostream>

int main() {
    int n;
    std::cin >> n;

    return 0;
}
`,
      tests: [
        { input: '5', expected: '양수' },
        { input: '-12', expected: '음수' },
        { input: '0', expected: '영' },
      ],
      hints: ['if (n > 0) ... else if (n < 0) ... else ...'],
      xp: 30,
    },
    {
      id: 'cond-03',
      title: '성적 판정기',
      lesson: `\`else if\` 는 위에서부터 검사하니까 **순서**가 중요해요.
높은 기준부터 검사하면 조건을 짧게 쓸 수 있어요.

\`\`\`
if (score >= 90)      grade = 'A';
else if (score >= 80) grade = 'B'; // 여기 왔다면 이미 90 미만!
\`\`\`
한 글자는 \`char\` 자료형에 작은따옴표로 담아요: \`char grade = 'A';\``,
      task: '0~100 점수를 입력받아 90 이상 A, 80 이상 B, 70 이상 C, 60 이상 D, 그 외 F 를 출력하세요.',
      starterCode: `#include <iostream>

int main() {
    int score;
    std::cin >> score;

    return 0;
}
`,
      tests: [
        { input: '95', expected: 'A' },
        { input: '90', expected: 'A' },
        { input: '89', expected: 'B' },
        { input: '72', expected: 'C' },
        { input: '60', expected: 'D' },
        { input: '59', expected: 'F' },
      ],
      hints: [
        '90점부터 내려가며 검사하세요: >= 90, >= 80, >= 70, >= 60, 나머지',
        '경계값(90, 80...)에서 >= 를 썼는지 확인해 보세요.',
      ],
      xp: 35,
    },
    {
      id: 'cond-04',
      title: '세 수 중 최댓값',
      lesson: `조건을 합칠 때는 논리 연산자를 써요.

- \`&&\` : 그리고 (둘 다 참이어야 참)
- \`||\` : 또는 (하나만 참이어도 참)
- \`!\`  : 아니다

\`\`\`
if (x > 0 && x < 10) {
    std::cout << "한 자리 양수\\n";
}
\`\`\``,
      task: '정수 세 개를 입력받아 가장 큰 수를 출력하세요.',
      starterCode: `#include <iostream>

int main() {
    int a, b, c;
    std::cin >> a >> b >> c;

    return 0;
}
`,
      tests: [
        { input: '1 2 3', expected: '3' },
        { input: '9 4 7', expected: '9' },
        { input: '5 8 2', expected: '8' },
        { input: '-1 -5 -3', expected: '-1' },
        { input: '4 4 4', expected: '4' },
      ],
      hints: [
        'a 가 최댓값이려면 a >= b && a >= c 여야 해요.',
        '다른 방법: int maxVal = a; 로 시작해서 b, c 가 더 크면 바꿔치기!',
      ],
      xp: 35,
    },
    {
      id: 'cond-05',
      title: '윤년 탐정',
      lesson: `복잡한 규칙도 \`&&\` 와 \`||\` 를 조합하면 표현할 수 있어요.

**윤년 규칙**
1. 4로 나누어떨어지면 윤년
2. 단, 100으로 나누어떨어지면 윤년이 아님
3. 단, 400으로 나누어떨어지면 다시 윤년

헷갈리면 괄호로 묶어서 생각해 보세요: \`(조건1 && 조건2) || 조건3\``,
      task: '연도를 입력받아 윤년이면 윤년, 아니면 평년 을 출력하세요.',
      starterCode: `#include <iostream>

int main() {
    int year;
    std::cin >> year;

    return 0;
}
`,
      tests: [
        { input: '2024', expected: '윤년' },
        { input: '2023', expected: '평년' },
        { input: '1900', expected: '평년' },
        { input: '2000', expected: '윤년' },
      ],
      hints: [
        '"4의 배수이면서 100의 배수가 아님" 또는 "400의 배수"',
        '(year % 4 == 0 && year % 100 != 0) || year % 400 == 0',
      ],
      xp: 40,
    },
  ],
}

export default chapter02
