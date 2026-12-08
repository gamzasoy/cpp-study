import type { Chapter } from '../types'

const chapter05: Chapter = {
  id: 5,
  name: '배열과 문자열 항구',
  emoji: '⚓',
  description: '배열, string, vector — 여러 값을 한 번에 다루기',
  problems: [
    {
      id: 'arr-01',
      title: '다섯 개의 합',
      visual: 'array',
      lesson: `**배열**은 같은 자료형의 상자를 여러 개 나란히 붙여 놓은 것이에요.

\`\`\`
int scores[3];          // int 상자 3개
scores[0] = 90;         // 첫 번째 칸은 0번!
scores[2] = 70;         // 마지막 칸은 2번 (크기 - 1)
\`\`\`
반복문과 함께 쓰면 편해요.

\`\`\`
for (int i = 0; i < 3; i++) {
    std::cin >> scores[i];
}
\`\`\``,
      task: '정수 5개를 입력받아 배열에 저장한 뒤, 모두 더한 값을 출력하세요.\n\n입력 예: 1 2 3 4 5\n출력 예: 15',
      starterCode: `#include <iostream>

int main() {
    int arr[5];

    return 0;
}
`,
      tests: [
        { input: '1 2 3 4 5', expected: '15' },
        { input: '10 -10 20 -20 7', expected: '7' },
        { input: '0 0 0 0 0', expected: '0' },
      ],
      hints: [
        'for (int i = 0; i < 5; i++) std::cin >> arr[i];',
        '합계 변수 sum 을 0 으로 시작하고, 두 번째 반복문에서 arr[i] 를 더해요.',
      ],
      xp: 30,
    },
    {
      id: 'arr-02',
      title: '가장 높은 파도',
      lesson: `최댓값을 찾는 기본 방법:

1. 첫 번째 값을 "지금까지의 최댓값"으로 정해요.
2. 나머지를 하나씩 보면서 더 큰 값이 나오면 바꿔요.

\`\`\`
int best = arr[0];
for (int i = 1; i < n; i++) {
    if (arr[i] > best) best = arr[i];
}
\`\`\`
최댓값을 0 으로 시작하면 모두 음수일 때 틀려요!`,
      task: '첫 줄에 개수 N (1 ≤ N ≤ 100), 둘째 줄에 정수 N개가 주어져요. 가장 큰 수를 출력하세요.\n\n입력 예:\n4\n3 9 2 7\n출력 예: 9',
      starterCode: `#include <iostream>

int main() {
    int n;
    std::cin >> n;
    int arr[100];

    return 0;
}
`,
      tests: [
        { input: '4\n3 9 2 7', expected: '9' },
        { input: '1\n-5', expected: '-5' },
        { input: '3\n-8 -2 -9', expected: '-2' },
        { input: '5\n1 1 1 1 1', expected: '1' },
      ],
      hints: [
        '먼저 n 개를 arr 에 입력받아요.',
        'int best = arr[0]; 으로 시작해서 i = 1 부터 비교해요.',
      ],
      xp: 30,
    },
    {
      id: 'arr-output-1',
      type: 'output',
      title: '하나 빠진 합계',
      visual: 'array',
      lesson: `배열의 첫 칸은 **0번**이에요. 반복문의 시작값과 끝 조건을 잘못 쓰면 칸을 빠뜨리거나, 없는 칸을 건드리게 돼요.`,
      task: '이 프로그램은 무엇을 출력할까요?',
      code: `#include <iostream>

int main() {
    int arr[4] = {3, 1, 4, 1};
    int sum = 0;
    for (int i = 1; i < 4; i++) {
        sum += arr[i];
    }
    std::cout << sum;
    return 0;
}`,
      choices: ['9', '6', '5', '8'],
      answer: 1,
      explanation: 'i 가 1 부터 시작해서 arr[0] 의 3 을 빠뜨려요. arr[1] + arr[2] + arr[3] = 1 + 4 + 1 = 6 이에요.',
      hints: ['i 는 몇부터 시작하나요? arr[0] 은 더해질까요?'],
      xp: 20,
    },
    {
      id: 'arr-03',
      title: '이름표 만들기',
      lesson: `글자들을 담을 때는 \`std::string\` 을 써요. \`#include <string>\` 이 필요해요.

\`\`\`
#include <string>

std::string name;
std::cin >> name;                    // 띄어쓰기 전까지 한 단어 입력
std::cout << "길이: " << name.size(); // 글자 수
std::cout << name[0];                // 첫 글자
\`\`\`
※ 한글은 글자 하나가 여러 칸을 차지해서 size() 가 다르게 나와요. 이번 문제는 영어 이름으로 연습해요.`,
      task: '영어 이름을 입력받아 아래 형식으로 출력하세요.\n\n입력 예: Tom\n출력 예:\n안녕, Tom!\n글자 수: 3',
      starterCode: `#include <iostream>
#include <string>

int main() {
    std::string name;

    return 0;
}
`,
      tests: [
        { input: 'Tom', expected: '안녕, Tom!\n글자 수: 3' },
        { input: 'Alice', expected: '안녕, Alice!\n글자 수: 5' },
        { input: 'Jo', expected: '안녕, Jo!\n글자 수: 2' },
      ],
      hints: ['std::cin >> name; 으로 입력받아요.', 'std::cout << "글자 수: " << name.size() << "\\n";'],
      xp: 30,
    },
    {
      id: 'arr-puzzle-1',
      type: 'puzzle',
      title: '거꾸로 읽는 배열',
      lesson: `반복문을 거꾸로 돌리면 배열을 뒤에서부터 읽을 수 있어요.
크기가 3 인 배열의 마지막 칸은 **2번**이에요. 3번 칸은 없어요!

\`\`\`
for (int i = 2; i >= 0; i--) { ... }
\`\`\``,
      task: 'main 함수 안에 들어갈 코드예요. 배열을 3 2 1 순서로 출력하도록 조각을 놓으세요.',
      lines: ['int arr[3] = {1, 2, 3};', 'for (int i = 2; i >= 0; i--) {', 'std::cout << arr[i] << " ";', '}'],
      distractors: ['for (int i = 3; i >= 0; i--) {'],
      explanation: '크기 3 인 배열의 칸 번호는 0, 1, 2 예요. i = 3 에서 시작하면 없는 칸 arr[3] 을 읽는 위험한 버그가 돼요.',
      hints: ['배열을 먼저 만들어야 반복문에서 쓸 수 있어요.', '마지막 칸 번호는 크기 - 1 이에요.'],
      xp: 25,
    },
    {
      id: 'arr-04',
      title: '짝수만 태우는 배',
      lesson: `배열은 크기가 고정이지만, \`std::vector\` 는 필요한 만큼 늘어나요. \`#include <vector>\` 가 필요해요.

\`\`\`
#include <vector>

std::vector<int> v;      // 빈 vector
v.push_back(10);         // 맨 뒤에 추가
v.push_back(20);
std::cout << v.size();   // 2
std::cout << v[0];       // 10
\`\`\`
몇 개를 담게 될지 미리 모를 때 아주 편해요.`,
      task: '첫 줄에 N, 둘째 줄에 정수 N개가 주어져요. 짝수만 vector 에 담은 뒤,\n첫 줄에 짝수의 개수, 둘째 줄에 짝수들을 입력 순서대로 띄어 써서 출력하세요.\n\n입력 예:\n5\n1 2 3 4 6\n출력 예:\n3\n2 4 6',
      starterCode: `#include <iostream>
#include <vector>

int main() {
    int n;
    std::cin >> n;
    std::vector<int> evens;

    return 0;
}
`,
      tests: [
        { input: '5\n1 2 3 4 6', expected: '3\n2 4 6' },
        { input: '3\n1 3 5', expected: '0' },
        { input: '4\n-2 0 7 8', expected: '3\n-2 0 8' },
      ],
      hints: [
        '입력받은 수 x 가 x % 2 == 0 이면 evens.push_back(x);',
        '개수 출력 후 줄바꿈, 그다음 for 로 evens[i] << " " 를 출력해요.',
      ],
      xp: 35,
    },
    {
      id: 'arr-bug-1',
      type: 'bugfix',
      title: '거울 단어',
      visual: 'array',
      lesson: `🐛 문자열도 배열처럼 칸 번호가 **0 부터 size() - 1** 까지예요.

"hello" 라면 h 는 0번, o 는 4번이고, 5번 칸은 없어요.
뒤에서부터 읽는 반복문에서 시작과 끝을 하나씩 잘못 잡는 실수가 아주 흔해요.`,
      task: '영어 단어를 입력받아 거꾸로 출력해야 해요. 그런데 결과가 이상해요. 고쳐 주세요!\n\n입력 예: hello\n출력 예: olleh',
      starterCode: `#include <iostream>
#include <string>

int main() {
    std::string word;
    std::cin >> word;
    for (int i = word.size(); i > 0; i--) {
        std::cout << word[i];
    }
    std::cout << "\\n";
    return 0;
}
`,
      tests: [
        { input: 'hello', expected: 'olleh' },
        { input: 'abc', expected: 'cba' },
        { input: 'a', expected: 'a' },
      ],
      hints: [
        '마지막 글자의 번호는 word.size() 가 아니라 word.size() - 1 이에요.',
        '첫 글자(0번)까지 출력하려면 조건이 i >= 0 이어야 해요.',
      ],
      xp: 35,
    },
    {
      id: 'arr-05',
      title: '모음 사냥 보스전',
      lesson: `🏆 항구의 마지막 관문! 문자열의 글자 하나는 \`char\` 예요. 작은따옴표로 비교해요.

\`\`\`
std::string s = "cat";
for (int i = 0; i < s.size(); i++) {
    if (s[i] == 'a') {
        std::cout << i << "번째에 a!\\n";
    }
}
\`\`\`
여러 글자 중 하나인지 확인할 때는 \`||\` 로 이어 붙여요.`,
      task: '소문자 영어 단어를 입력받아 모음(a, e, i, o, u)의 개수를 출력하세요.\n\n입력 예: banana\n출력 예: 3',
      starterCode: `#include <iostream>
#include <string>

int main() {
    std::string word;
    std::cin >> word;

    return 0;
}
`,
      tests: [
        { input: 'banana', expected: '3' },
        { input: 'rhythm', expected: '0' },
        { input: 'education', expected: '5' },
        { input: 'queue', expected: '4' },
      ],
      hints: [
        'char c = word[i]; 로 한 글자를 꺼내요.',
        "if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') count++;",
      ],
      xp: 50,
    },
  ],
}

export default chapter05
