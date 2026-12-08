import type { Chapter } from '../types'

const chapter10: Chapter = {
  id: 10,
  name: '모던 C++ 신전',
  emoji: '⛩️',
  description: 'auto, 람다, 스마트 포인터 — 요즘 C++ 답게 쓰기',
  problems: [
    {
      id: 'mod-01',
      title: 'auto 와 범위 for',
      lesson: `요즘 C++ 은 더 짧고 안전하게 쓸 수 있어요.

- \`auto\` : 자료형을 컴파일러가 알아서 정해요.
- **범위 기반 for** : 칸 번호 없이 모든 원소를 차례로 꺼내요.

\`\`\`
std::vector<int> v = {1, 2, 3};
auto total = 0;          // int 로 정해짐
for (auto x : v) {       // x 에 1, 2, 3 이 차례로
    total += x;
}
\`\`\`
칸 번호를 잘못 써서 생기는 버그가 사라져요!`,
      task: '첫 줄에 N, 둘째 줄에 정수 N개가 주어져요. 범위 기반 for 를 써서 각 수를 두 배로 만들어 한 줄에 띄어 써서 출력하세요.\n\n입력 예:\n3\n1 2 3\n출력 예: 2 4 6',
      starterCode: `#include <iostream>
#include <vector>

int main() {
    int n;
    std::cin >> n;
    std::vector<int> v(n);
    for (auto& x : v) {
        std::cin >> x;
    }
    // 범위 기반 for 로 두 배씩 출력하세요

    return 0;
}
`,
      tests: [
        { input: '3\n1 2 3', expected: '2 4 6' },
        { input: '1\n-4', expected: '-8' },
        { input: '4\n0 5 10 15', expected: '0 10 20 30' },
      ],
      hints: ['for (auto x : v) { ... }', 'std::cout << x * 2 << " ";'],
      xp: 30,
    },
    {
      id: 'mod-02',
      title: '나만의 정렬 규칙',
      lesson: `**람다**는 이름 없이 그 자리에서 바로 만드는 작은 함수예요.

\`\`\`
auto add = [](int a, int b) { return a + b; };
std::cout << add(2, 3);   // 5
\`\`\`
\`std::sort\` 에 람다를 넘기면 정렬 규칙을 바꿀 수 있어요. "a 가 b 보다 앞에 와야 하면 true" 를 돌려주면 돼요.

\`\`\`
// 큰 수부터 정렬
std::sort(v.begin(), v.end(), [](int a, int b) {
    return a > b;
});
\`\`\``,
      task: '정수들을 절댓값이 작은 순서로 정렬해서 출력하세요. 절댓값이 같으면 작은 수(음수)가 먼저예요.\n\n입력 예:\n5\n-3 1 -1 2 0\n출력 예: 0 -1 1 2 -3',
      starterCode: `#include <algorithm>
#include <cstdlib>
#include <iostream>
#include <vector>

int main() {
    int n;
    std::cin >> n;
    std::vector<int> v(n);
    for (auto& x : v) {
        std::cin >> x;
    }
    // 람다로 정렬 규칙을 만들어 정렬하세요

    for (auto x : v) {
        std::cout << x << " ";
    }
    std::cout << "\\n";
    return 0;
}
`,
      tests: [
        { input: '5\n-3 1 -1 2 0', expected: '0 -1 1 2 -3' },
        { input: '3\n5 -5 4', expected: '4 -5 5' },
        { input: '1\n-9', expected: '-9' },
      ],
      hints: [
        '절댓값은 std::abs(a) 예요.',
        'if (std::abs(a) != std::abs(b)) return std::abs(a) < std::abs(b); return a < b;',
      ],
      xp: 35,
    },
    {
      id: 'mod-output-1',
      type: 'output',
      title: '복사일까 참조일까',
      visual: 'reference',
      lesson: `범위 기반 for 에서
- \`for (auto x : v)\` 는 원소의 **복사본**을 꺼내요. 바꿔도 v 는 그대로예요.
- \`for (auto& x : v)\` 는 원소 **자체(참조)** 를 꺼내요. 바꾸면 v 가 바뀌어요.

메모리 실험실의 "참조는 별명" 실험과 같은 원리예요.`,
      task: '이 프로그램은 무엇을 출력할까요?',
      code: `#include <iostream>
#include <vector>

int main() {
    std::vector<int> v = {1, 2, 3};
    for (auto x : v) {
        x *= 10;
    }
    for (auto& y : v) {
        y += 1;
    }
    for (int z : v) {
        std::cout << z << " ";
    }
    return 0;
}`,
      choices: ['2 3 4', '11 21 31', '10 20 30', '1 2 3'],
      answer: 0,
      explanation: '첫 번째 for 는 복사본 x 만 10배로 만들어서 v 는 그대로예요. 두 번째 for 는 참조 y 라서 v 의 원소가 실제로 1씩 커져요. 그래서 2 3 4 예요.',
      hints: ['& 가 있는 for 와 없는 for 를 구분해 보세요.'],
      xp: 20,
    },
    {
      id: 'mod-03',
      title: '기준을 기억하는 람다',
      lesson: `람다의 \`[]\` 안에 바깥 변수를 적으면 람다 안에서 쓸 수 있어요 (**캡처**).

\`\`\`
int limit = 10;
auto isBig = [limit](int x) { return x >= limit; };
isBig(15);   // true
\`\`\`
\`std::count_if\` 는 조건(람다)을 만족하는 원소의 개수를 세어 줘요.

\`\`\`
int n = std::count_if(v.begin(), v.end(), isBig);
\`\`\``,
      task: '첫 줄에 N 과 K, 둘째 줄에 정수 N개가 주어져요. K 이상인 수의 개수를 출력하세요. (람다와 count_if 를 써 보세요)\n\n입력 예:\n5 3\n1 5 3 2 4\n출력 예: 3',
      starterCode: `#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    int n, k;
    std::cin >> n >> k;
    std::vector<int> v(n);
    for (auto& x : v) {
        std::cin >> x;
    }

    return 0;
}
`,
      tests: [
        { input: '5 3\n1 5 3 2 4', expected: '3' },
        { input: '3 10\n1 2 3', expected: '0' },
        { input: '4 -1\n-1 -2 0 7', expected: '3' },
      ],
      hints: ['auto atLeastK = [k](int x) { return x >= k; };', 'std::cout << std::count_if(v.begin(), v.end(), atLeastK);'],
      xp: 35,
    },
    {
      id: 'mod-puzzle-1',
      type: 'puzzle',
      title: '스스로 정리하는 포인터',
      visual: 'heap',
      lesson: `\`new\` 로 빌린 메모리는 \`delete\` 를 잊으면 누수가 생겨요. **스마트 포인터** \`std::unique_ptr\` 를 쓰면 필요 없어질 때 **자동으로** 돌려줘요. \`#include <memory>\` 가 필요해요.

\`\`\`
auto p = std::make_unique<int>(5);   // 힙에 5
*p = 6;                              // 보통 포인터처럼 사용
// delete 는 필요 없어요! p 가 사라질 때 자동 해제
\`\`\`
\`if (p)\` 로 무언가를 가리키고 있는지 확인할 수 있어요.`,
      task: 'main 함수 안에 들어갈 코드예요 (필요한 #include 는 이미 있어요). 8 이 출력되도록 조립하세요. 하나는 함정이에요!',
      lines: ['auto p = std::make_unique<int>(7);', 'if (p) {', '*p += 1;', 'std::cout << *p;', '}'],
      distractors: ['delete p;'],
      explanation: 'unique_ptr 는 스스로 메모리를 돌려줘요. delete p; 를 쓰면 컴파일 에러가 나요. 직접 delete 할 일이 없으니 누수도, 두 번 해제하는 실수도 사라져요.',
      hints: ['포인터를 만든 다음, 가리키는 게 있는지 확인해요.', '값을 1 늘린 다음 출력해요.'],
      xp: 25,
    },
    {
      id: 'mod-04',
      title: '두 값을 한 번에',
      lesson: `\`std::pair\` 로 값 두 개를 묶어 돌려줄 수 있어요. 받을 때는 **구조적 바인딩** \`auto [a, b]\` 로 한 번에 풀어요.

\`\`\`
#include <utility>

std::pair<int, int> divide(int a, int b) {
    return {a / b, a % b};
}

auto [q, r] = divide(17, 5);   // q = 3, r = 2
\`\`\`
월드 6 에서 참조 매개변수로 했던 걸 훨씬 짧게 쓸 수 있어요!`,
      task: '최솟값과 최댓값을 pair 로 돌려주는 minMax 함수를 완성하세요. main 은 구조적 바인딩으로 받아서 출력해요.\n\n입력 예:\n4\n3 9 -2 7\n출력 예: -2 9',
      starterCode: `#include <iostream>
#include <utility>
#include <vector>

std::pair<int, int> minMax(const std::vector<int>& v) {
    // {최솟값, 최댓값} 을 돌려주세요
    return {0, 0};
}

int main() {
    int n;
    std::cin >> n;
    std::vector<int> v(n);
    for (auto& x : v) {
        std::cin >> x;
    }
    auto [lo, hi] = minMax(v);
    std::cout << lo << " " << hi << "\\n";
    return 0;
}
`,
      tests: [
        { input: '4\n3 9 -2 7', expected: '-2 9' },
        { input: '1\n5', expected: '5 5' },
        { input: '3\n-1 -1 -1', expected: '-1 -1' },
      ],
      hints: [
        'int lo = v[0], hi = v[0]; 로 시작해서 범위 for 로 비교해요.',
        'return {lo, hi};',
      ],
      xp: 35,
    },
    {
      id: 'mod-bug-1',
      type: 'bugfix',
      title: '기억 못 하는 람다',
      visual: 'reference',
      lesson: `🐛 모던 C++ 에서 자주 나오는 버그 두 가지!

1. **초기값 없는 auto**: \`auto\` 는 초기값을 보고 자료형을 정해요. \`auto n;\` 처럼 값 없이 쓰면 자료형을 알 수 없어서 에러가 나요.
2. **값으로 캡처한 람다**: \`[total]\` 은 total 의 **복사본**을 람다 안에 넣어요. 람다 안에서 바꿔도 바깥 total 은 그대로예요. 바깥 변수를 바꾸려면 \`[&total]\` 처럼 **참조로 캡처**해야 해요.`,
      task: '정수 N개의 합을 람다로 누적해서 출력해야 해요. 버그를 모두 찾아 고치세요.\n\n입력 예:\n3\n1 2 3\n출력 예: 6',
      starterCode: `#include <iostream>

int main() {
    auto n;
    std::cin >> n;
    int total = 0;
    auto add = [total](int x) mutable {
        total += x;
    };
    for (int i = 0; i < n; i++) {
        int x;
        std::cin >> x;
        add(x);
    }
    std::cout << total << "\\n";
    return 0;
}
`,
      tests: [
        { input: '3\n1 2 3', expected: '6' },
        { input: '2\n10 -4', expected: '6' },
        { input: '1\n0', expected: '0' },
      ],
      hints: ['auto n; 을 int n; 으로 바꾸세요.', '[total] 을 [&total] 로 바꾸면 바깥 total 이 바뀌어요. (그러면 mutable 은 없어도 돼요)'],
      xp: 35,
    },
    {
      id: 'mod-05',
      title: '최후의 시련: 인기 단어 TOP 3',
      lesson: `🏆 마지막 신전의 최종 보스! 지금까지 배운 걸 모두 모아요.

- \`std::map\` 으로 세고
- \`std::vector<std::pair<...>>\` 로 옮긴 다음
- **람다**로 정렬 규칙을 정해 \`std::sort\`
- \`auto\` 와 구조적 바인딩으로 출력

\`\`\`
std::vector<std::pair<std::string, int>> items(count.begin(), count.end());
\`\`\`
입력이 끝날 때까지 읽으려면 \`while (std::cin >> word)\` 를 써요.`,
      task: '영어 단어들이 입력 끝까지 주어져요. 가장 많이 나온 단어부터 최대 3개를 "단어 횟수" 형식으로 출력하세요. 횟수가 같으면 알파벳순이에요.\n\n입력 예: the cat the dog the cat bird\n출력 예:\nthe 3\ncat 2\nbird 1',
      starterCode: `#include <algorithm>
#include <iostream>
#include <map>
#include <string>
#include <vector>

int main() {
    std::map<std::string, int> count;
    std::string word;
    while (std::cin >> word) {
        count[word]++;
    }

    return 0;
}
`,
      tests: [
        { input: 'the cat the dog the cat bird', expected: 'the 3\ncat 2\nbird 1' },
        { input: 'b a', expected: 'a 1\nb 1' },
        { input: 'x x y y z z w', expected: 'x 2\ny 2\nz 2' },
      ],
      hints: [
        'std::vector<std::pair<std::string, int>> items(count.begin(), count.end());',
        '정렬 규칙: 횟수가 다르면 a.second > b.second, 같으면 a.first < b.first. 출력은 최대 3개!',
      ],
      xp: 60,
    },
  ],
}

export default chapter10
