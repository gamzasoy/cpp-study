import type { Chapter } from '../types'

const chapter06: Chapter = {
  id: 6,
  name: '포인터 미궁',
  emoji: '🗝️',
  description: '포인터, 참조, 동적 메모리 — 주소를 따라가는 모험',
  problems: [
    {
      id: 'ptr-01',
      title: '화살표를 따라가라',
      visual: 'pointer',
      lesson: `**포인터**는 다른 변수의 **주소**를 담는 변수예요.

\`\`\`
int x = 5;
int* p = &x;   // & : x 의 주소를 꺼냄 → p 는 x 를 가리킴
*p = 10;       // * : p 가 가리키는 곳으로 가서 값을 바꿈
std::cout << x; // 10
\`\`\`
- \`int*\` : "int 를 가리키는 포인터" 자료형
- \`&x\` : x 의 주소
- \`*p\` : p 가 가리키는 상자 (화살표 따라가기)

"🧪 메모리 속에서 직접 보기" 로 화살표가 움직이는 걸 꼭 보세요!`,
      task: '정수 x 를 입력받았어요. 포인터 p 를 통해서(*p 를 써서) x 를 두 배로 만들고 x 를 출력하세요.\n\n입력 예: 5\n출력 예: 10',
      starterCode: `#include <iostream>

int main() {
    int x;
    std::cin >> x;
    int* p = &x;
    // *p 를 사용해서 x 를 두 배로 만드세요

    std::cout << x << "\\n";
    return 0;
}
`,
      tests: [
        { input: '5', expected: '10' },
        { input: '-3', expected: '-6' },
        { input: '0', expected: '0' },
      ],
      hints: ['*p 는 x 와 같은 상자예요.', '*p = *p * 2;'],
      xp: 30,
    },
    {
      id: 'ptr-output-1',
      type: 'output',
      title: '옮겨 다니는 화살표',
      visual: 'pointer',
      lesson: `포인터에 다른 주소를 넣으면 화살표가 옮겨가요. 그 뒤의 \`*p\` 는 새로 가리키는 상자를 뜻해요.
코드를 한 줄씩 따라가며 화살표가 어디를 가리키는지 그려 보세요.`,
      task: '이 프로그램은 무엇을 출력할까요?',
      code: `#include <iostream>

int main() {
    int a = 1;
    int b = 2;
    int* p = &a;
    *p = 10;
    p = &b;
    *p = 20;
    std::cout << a << " " << b;
    return 0;
}`,
      choices: ['10 20', '1 20', '10 2', '20 20'],
      answer: 0,
      explanation: '처음 *p = 10 은 a 를 바꿔요. 그다음 p 가 b 를 가리키게 되고, *p = 20 은 b 를 바꿔요. a 는 10 으로 남아 있어요.',
      hints: ['p = &b; 이후에 *p 는 a 일까요, b 일까요?'],
      xp: 20,
    },
    {
      id: 'ptr-02',
      title: '두 개의 답을 돌려받기',
      visual: 'reference',
      lesson: `\`return\` 은 값을 하나만 돌려줄 수 있어요. 여러 개를 돌려받고 싶을 때는 **참조 매개변수**를 "결과를 담을 상자"로 넘겨요.

\`\`\`
void divide(int a, int b, int& q, int& r) {
    q = a / b;   // 몫
    r = a % b;   // 나머지
}

int q, r;
divide(17, 5, q, r);   // q = 3, r = 2
\`\`\`
참조(\`int&\`)는 원래 변수의 별명이라, 함수 안에서 넣은 값이 그대로 남아요.`,
      task: '두 정수 중 작은 수와 큰 수를 참조 매개변수로 돌려주는 minMax 함수를 만드세요. main 은 이미 작성되어 있어요.\n\n입력 예: 9 2\n출력 예: 2 9',
      starterCode: `#include <iostream>

void minMax(int a, int b, int& mn, int& mx) {
    // 작은 수를 mn 에, 큰 수를 mx 에 넣으세요

}

int main() {
    int a, b;
    std::cin >> a >> b;
    int mn, mx;
    minMax(a, b, mn, mx);
    std::cout << mn << " " << mx << "\\n";
    return 0;
}
`,
      tests: [
        { input: '3 7', expected: '3 7' },
        { input: '9 2', expected: '2 9' },
        { input: '5 5', expected: '5 5' },
        { input: '-1 -8', expected: '-8 -1' },
      ],
      hints: ['a < b 이면 mn = a, mx = b. 아니면 반대로!', 'mn 과 mx 는 & 가 붙어 있어서 main 의 변수에 바로 들어가요.'],
      xp: 35,
    },
    {
      id: 'ptr-puzzle-1',
      type: 'puzzle',
      title: '포인터로 맞바꾸기',
      visual: 'pointer',
      lesson: `참조 대신 포인터로도 원래 변수를 바꿀 수 있어요. 이때는 **주소를 넘기고**, 함수 안에서 \`*\` 로 따라가요.

\`\`\`
void reset(int* p) {
    *p = 0;
}

int x = 7;
reset(&x);   // x 의 주소를 넘김 → x 는 0
\`\`\``,
      task: '포인터로 두 값을 맞바꾸는 swapPtr 함수와 main 을 조립하세요. 하나는 함정이에요!',
      lines: [
        '#include <iostream>',
        'void swapPtr(int* a, int* b) {',
        'int t = *a;',
        '*a = *b;',
        '*b = t;',
        '}',
        'int main() {',
        'int x = 1, y = 2;',
        'swapPtr(&x, &y);',
        'std::cout << x << y;',
        '}',
      ],
      distractors: ['int t = a;'],
      explanation: 'a 는 주소, *a 는 그 주소에 있는 값이에요. 값을 보관하려면 int t = *a; 처럼 * 를 붙여야 해요. 호출할 때는 &x 로 주소를 넘겨요.',
      hints: ['임시 변수에 먼저 *a 를 보관한 다음 *a 를 덮어써요.', 'main 에서 변수를 만든 뒤에 swapPtr 를 불러요.'],
      xp: 25,
    },
    {
      id: 'ptr-03',
      title: '포인터로 배열 걷기',
      visual: 'array',
      lesson: `배열 이름은 첫 칸의 주소처럼 쓰여요. 포인터에 1 을 더하면 **다음 칸**을 가리켜요.

\`\`\`
int arr[3] = {10, 20, 30};
int* p = arr;            // arr[0] 을 가리킴
std::cout << *p;         // 10
std::cout << *(p + 2);   // 30
p++;                     // 이제 arr[1] 을 가리킴
\`\`\`
\`*(p + i)\` 와 \`p[i]\` 는 같은 뜻이에요.`,
      task: '정수 5개가 배열에 입력돼요. 포인터 p 를 써서 모든 원소의 합을 출력하세요.\n\n입력 예: 1 2 3 4 5\n출력 예: 15',
      starterCode: `#include <iostream>

int main() {
    int arr[5];
    for (int i = 0; i < 5; i++) {
        std::cin >> arr[i];
    }
    int* p = arr;
    int sum = 0;
    // p 를 사용해서 합을 구하세요

    std::cout << sum << "\\n";
    return 0;
}
`,
      tests: [
        { input: '1 2 3 4 5', expected: '15' },
        { input: '10 20 30 40 50', expected: '150' },
        { input: '-1 1 -1 1 -1', expected: '-1' },
      ],
      hints: ['for (int i = 0; i < 5; i++) sum += *(p + i);', '또는 반복할 때마다 sum += *p; p++;'],
      xp: 35,
    },
    {
      id: 'ptr-bug-1',
      type: 'bugfix',
      title: '아무것도 가리키지 않는 포인터',
      visual: 'heap',
      lesson: `🐛 포인터 버그는 무섭지만, 원인은 대부분 둘 중 하나예요.

1. **\`*\` 를 빠뜨림**: \`p\` 는 주소, \`*p\` 는 값이에요. 주소에 곱셈을 하려고 하면 컴파일 에러가 나요.
2. **아무것도 가리키지 않는 포인터를 따라감**: \`nullptr\` 인 포인터에 \`*p\` 를 쓰면 프로그램이 죽어요 (런타임 에러).

포인터를 쓰기 전에 항상 "이 화살표는 지금 어디를 가리키지?" 를 확인하세요.`,
      task: '정수를 입력받아 두 배를 출력하는 프로그램이에요. 그런데 컴파일도 안 되고, 고쳐도 실행 중에 죽어요. 모든 버그를 고치세요.\n\n입력 예: 4\n출력 예: 8',
      starterCode: `#include <iostream>

int main() {
    int value;
    std::cin >> value;
    int* p = nullptr;
    *p = value;
    std::cout << p * 2 << "\\n";
    return 0;
}
`,
      tests: [
        { input: '4', expected: '8' },
        { input: '21', expected: '42' },
        { input: '-5', expected: '-10' },
      ],
      hints: [
        '출력할 때는 주소(p)가 아니라 값(*p)을 곱해야 해요.',
        'p 가 value 를 가리키게 하세요: int* p = &value; (그러면 *p = value; 줄은 없어도 돼요)',
      ],
      xp: 35,
    },
    {
      id: 'ptr-04',
      title: '원하는 만큼 빌리는 메모리',
      visual: 'heap',
      lesson: `배열 크기를 실행 중에 정하고 싶을 때는 \`new\` 로 **힙** 메모리를 빌려요.
빌린 메모리는 다 쓰고 나서 반드시 \`delete[]\` 로 돌려줘야 해요.

\`\`\`
int n = 4;
int* arr = new int[n];   // int 4칸을 힙에서 빌림
arr[0] = 7;              // 보통 배열처럼 사용
delete[] arr;            // 배열은 delete[] 로 돌려줌
\`\`\`
돌려주지 않으면 **메모리 누수**가 생겨요.`,
      task: '첫 줄에 N, 둘째 줄에 정수 N개가 주어져요. new 로 크기 N 인 배열을 만들어 저장한 뒤, 거꾸로 띄어 써서 출력하고 메모리를 돌려주세요.\n\n입력 예:\n3\n1 2 3\n출력 예: 3 2 1',
      starterCode: `#include <iostream>

int main() {
    int n;
    std::cin >> n;
    // new 로 크기 n 인 배열을 만드세요

    return 0;
}
`,
      tests: [
        { input: '3\n1 2 3', expected: '3 2 1' },
        { input: '1\n42', expected: '42' },
        { input: '5\n5 -4 3 -2 1', expected: '1 -2 3 -4 5' },
      ],
      hints: [
        'int* arr = new int[n]; 로 만들고 for 로 입력받아요.',
        'i = n - 1 부터 0 까지 출력한 뒤 delete[] arr; 를 잊지 마세요.',
      ],
      xp: 40,
    },
    {
      id: 'ptr-05',
      title: '미궁의 보물 찾기 보스전',
      visual: 'array',
      lesson: `🏆 포인터 미궁의 마지막 관문! 함수가 **포인터를 돌려줄** 수도 있어요.
"찾은 위치"를 포인터로 돌려주면, 받은 쪽에서 그 칸을 바로 바꿀 수 있어요.

\`\`\`
int* first(int* arr) {
    return arr;          // 첫 칸의 주소를 돌려줌
}

int* spot = first(nums);
*spot = 0;               // nums[0] 이 0 이 됨
\`\`\`
\`arr + i\` 는 i 번째 칸의 주소예요.`,
      task: '가장 큰 원소의 주소를 돌려주는 findMax 함수를 만드세요. (같은 값이 여러 개면 맨 앞의 것)\nmain 은 그 칸을 0 으로 바꾼 뒤 배열을 출력해요.\n\n입력 예:\n5\n3 9 2 9 1\n출력 예: 3 0 2 9 1',
      starterCode: `#include <iostream>

int* findMax(int* arr, int n) {
    // 가장 큰 원소의 주소를 돌려주세요

    return arr;
}

int main() {
    int n;
    std::cin >> n;
    int* arr = new int[n];
    for (int i = 0; i < n; i++) {
        std::cin >> arr[i];
    }

    int* treasure = findMax(arr, n);
    *treasure = 0;

    for (int i = 0; i < n; i++) {
        std::cout << arr[i] << " ";
    }
    std::cout << "\\n";
    delete[] arr;
    return 0;
}
`,
      tests: [
        { input: '5\n3 9 2 9 1', expected: '3 0 2 9 1' },
        { input: '1\n7', expected: '0' },
        { input: '4\n-1 -5 -2 -8', expected: '0 -5 -2 -8' },
        { input: '3\n1 2 3', expected: '1 2 0' },
      ],
      hints: [
        'int* best = arr; 로 시작해서, 더 큰 칸을 찾으면 best = arr + i; 로 바꿔요.',
        '비교할 때는 값끼리: if (arr[i] > *best). 같은 값이면 바꾸지 않아야 맨 앞의 것이 남아요.',
      ],
      xp: 50,
    },
  ],
}

export default chapter06
