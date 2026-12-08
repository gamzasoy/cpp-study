import type { Chapter } from '../types'

const chapter09: Chapter = {
  id: 9,
  name: 'STL 시장',
  emoji: '🛒',
  description: 'sort, map, set — 이미 만들어진 도구 꺼내 쓰기',
  problems: [
    {
      id: 'stl-01',
      title: '줄 세우기',
      lesson: `**STL** 은 C++ 에 기본으로 들어 있는 도구 상자예요. 직접 만들지 않아도 정렬, 검색 같은 기능을 바로 쓸 수 있어요.

\`\`\`
#include <algorithm>
#include <vector>

std::vector<int> v = {3, 1, 2};
std::sort(v.begin(), v.end());   // 1 2 3
\`\`\`
\`v.begin()\` 과 \`v.end()\` 는 "처음부터 끝까지"라는 뜻이에요.`,
      task: '첫 줄에 N, 둘째 줄에 정수 N개가 주어져요. 작은 수부터 정렬해서 한 줄에 띄어 써서 출력하세요.\n\n입력 예:\n5\n3 1 4 1 5\n출력 예: 1 1 3 4 5',
      starterCode: `#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    int n;
    std::cin >> n;
    std::vector<int> v(n);
    for (int i = 0; i < n; i++) {
        std::cin >> v[i];
    }
    // 정렬하고 출력하세요

    return 0;
}
`,
      tests: [
        { input: '5\n3 1 4 1 5', expected: '1 1 3 4 5' },
        { input: '1\n7', expected: '7' },
        { input: '4\n0 -2 9 -7', expected: '-7 -2 0 9' },
      ],
      hints: ['std::sort(v.begin(), v.end());', 'for (int x : v) std::cout << x << " ";'],
      xp: 30,
    },
    {
      id: 'stl-02',
      title: '단어 장부',
      lesson: `\`std::map\` 은 **이름표(키) → 값** 을 저장하는 사전이에요. 키는 자동으로 정렬돼요.

\`\`\`
#include <map>

std::map<std::string, int> age;
age["Tom"] = 12;
age["Ann"] += 1;            // 없던 키는 0 에서 시작
for (auto& item : age) {    // 키 순서(알파벳순)로 돌아요
    std::cout << item.first << " " << item.second << "\\n";
}
// Ann 1
// Tom 12
\`\`\``,
      task: 'N개의 영어 단어가 주어질 때, 각 단어가 몇 번 나왔는지 알파벳순으로 출력하세요.\n\n입력 예:\n5\napple banana apple cherry apple\n출력 예:\napple 3\nbanana 1\ncherry 1',
      starterCode: `#include <iostream>
#include <map>
#include <string>

int main() {
    int n;
    std::cin >> n;
    std::map<std::string, int> count;

    return 0;
}
`,
      tests: [
        { input: '5\napple banana apple cherry apple', expected: 'apple 3\nbanana 1\ncherry 1' },
        { input: '1\nzoo', expected: 'zoo 1' },
        { input: '4\nb a b a', expected: 'a 2\nb 2' },
      ],
      hints: ['단어 w 를 입력받을 때마다 count[w]++;', 'for (auto& item : count) 로 first(단어), second(횟수)를 출력해요.'],
      xp: 30,
    },
    {
      id: 'stl-output-1',
      type: 'output',
      title: '중복을 싫어하는 상자',
      lesson: `\`std::set\` 은 **중복 없이**, **정렬된 순서로** 값을 담는 상자예요.
같은 값을 여러 번 넣어도 한 번만 들어가요.`,
      task: '이 프로그램은 무엇을 출력할까요?',
      code: `#include <iostream>
#include <set>

int main() {
    std::set<int> s = {5, 1, 5, 3, 1};
    for (int x : s) {
        std::cout << x << " ";
    }
    return 0;
}`,
      choices: ['1 3 5', '5 1 5 3 1', '5 1 3', '1 1 3 5 5'],
      answer: 0,
      explanation: 'set 은 중복(5, 1 의 두 번째)을 버리고, 남은 값을 작은 것부터 정렬해서 보관해요. 그래서 1 3 5 예요.',
      hints: ['set 의 두 가지 특징: 중복 없음, 정렬됨'],
      xp: 20,
    },
    {
      id: 'stl-03',
      title: '성적 통계',
      lesson: `\`<algorithm>\` 과 \`<numeric>\` 에는 자주 쓰는 계산이 준비되어 있어요.

\`\`\`
#include <algorithm>
#include <numeric>

std::vector<int> v = {4, 9, 2};
int big = *std::max_element(v.begin(), v.end());    // 9
int small = *std::min_element(v.begin(), v.end());  // 2
int sum = std::accumulate(v.begin(), v.end(), 0);   // 15
\`\`\`
max_element 는 "가장 큰 칸의 위치"를 돌려줘서, 앞에 \`*\` 를 붙여 값을 꺼내요. 포인터와 비슷하죠?`,
      task: '첫 줄에 N, 둘째 줄에 점수 N개가 주어져요. 최고 점수, 최저 점수, 평균(정수 나눗셈)을 출력하세요.\n\n입력 예:\n4\n80 95 60 85\n출력 예:\n최고: 95\n최저: 60\n평균: 80',
      starterCode: `#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

int main() {
    int n;
    std::cin >> n;
    std::vector<int> scores(n);
    for (int i = 0; i < n; i++) {
        std::cin >> scores[i];
    }

    return 0;
}
`,
      tests: [
        { input: '4\n80 95 60 85', expected: '최고: 95\n최저: 60\n평균: 80' },
        { input: '1\n70', expected: '최고: 70\n최저: 70\n평균: 70' },
        { input: '3\n1 2 2', expected: '최고: 2\n최저: 1\n평균: 1' },
      ],
      hints: [
        '*std::max_element(scores.begin(), scores.end())',
        '평균: std::accumulate(scores.begin(), scores.end(), 0) / n',
      ],
      xp: 30,
    },
    {
      id: 'stl-puzzle-1',
      type: 'puzzle',
      title: '가게 재고 확인',
      lesson: `map 에 키가 있는지 확인할 때는 \`count(키)\` 를 써요. 있으면 1, 없으면 0 이에요.

\`\`\`
if (stock.count("배") > 0) { ... }
\`\`\`
\`[]\` 로 확인하면 없던 키가 자동으로 생겨 버리니 주의하세요!`,
      task: 'main 함수 안에 들어갈 코드예요 (필요한 #include 는 이미 있어요). 사과 재고를 3 늘리고, 재고가 있으면 출력하도록 조립하세요.',
      lines: [
        'std::map<std::string, int> stock;',
        'stock["apple"] += 3;',
        'if (stock.count("apple") > 0) {',
        'std::cout << "재고: " << stock["apple"];',
        '}',
      ],
      distractors: ['std::map<int> stock;'],
      explanation: 'map 은 <키 자료형, 값 자료형> 두 가지를 적어야 해요. 키가 문자열이고 값이 개수니까 std::map<std::string, int> 예요.',
      hints: ['map 을 먼저 만들어야 쓸 수 있어요.', '재고를 늘린 다음에 확인해요.'],
      xp: 25,
    },
    {
      id: 'stl-04',
      title: '애너그램 탐정',
      lesson: `\`std::string\` 도 vector 처럼 \`begin()\`, \`end()\` 가 있어서 \`std::sort\` 로 글자를 정렬할 수 있어요.

\`\`\`
std::string s = "cab";
std::sort(s.begin(), s.end());   // "abc"
\`\`\`
**애너그램**은 글자 순서만 바꿔 만든 단어예요 (listen ↔ silent).
두 단어의 글자를 각각 정렬했을 때 같으면 애너그램이에요!`,
      task: '두 영어 단어가 애너그램이면 애너그램, 아니면 아님 을 출력하세요.\n\n입력 예: listen silent\n출력 예: 애너그램',
      starterCode: `#include <algorithm>
#include <iostream>
#include <string>

int main() {
    std::string a, b;
    std::cin >> a >> b;

    return 0;
}
`,
      tests: [
        { input: 'listen silent', expected: '애너그램' },
        { input: 'apple paple', expected: '애너그램' },
        { input: 'abc abd', expected: '아님' },
        { input: 'ab abc', expected: '아님' },
      ],
      hints: ['a 와 b 를 각각 std::sort 로 정렬해요.', '정렬한 뒤 a == b 로 비교해요.'],
      xp: 35,
    },
    {
      id: 'stl-bug-1',
      type: 'bugfix',
      title: '건너뛰는 청소부',
      lesson: `🐛 STL 을 쓸 때 자주 나오는 버그 두 가지!

1. **#include 빠뜨림**: \`std::vector\` 를 쓰려면 \`#include <vector>\` 가 필요해요.
2. **지우면서 앞으로 가기**: \`erase\` 로 칸을 지우면 뒤의 값들이 한 칸씩 앞으로 당겨져요. 그런데 i 를 그대로 늘리면 당겨진 값 하나를 **건너뛰게** 돼요.

\`\`\`
// [1, 3, 2] 에서 i=0 의 1 을 지우면 → [3, 2]
// 다음은 i=1 → 2 를 봄. 3 은 검사도 못 하고 지나감!
\`\`\``,
      task: '정수들 중 홀수를 모두 지우고 남은 수를 출력해야 해요. 버그를 모두 찾아 고치세요.\n\n입력 예:\n5\n1 3 2 5 4\n출력 예: 2 4',
      starterCode: `#include <iostream>

int main() {
    int n;
    std::cin >> n;
    std::vector<int> v(n);
    for (int i = 0; i < n; i++) {
        std::cin >> v[i];
    }
    // 홀수를 지워요
    for (int i = 0; i < v.size(); i++) {
        if (v[i] % 2 != 0) {
            v.erase(v.begin() + i);
        }
    }
    for (int x : v) {
        std::cout << x << " ";
    }
    std::cout << "\\n";
    return 0;
}
`,
      tests: [
        { input: '5\n1 3 2 5 4', expected: '2 4' },
        { input: '4\n1 1 2 3', expected: '2' },
        { input: '3\n2 4 6', expected: '2 4 6' },
      ],
      hints: [
        '맨 위에 #include <vector> 를 추가하세요.',
        '지웠을 때는 i 를 하나 줄여서(i--) 당겨진 값을 다시 검사하게 하세요.',
      ],
      xp: 35,
    },
    {
      id: 'stl-05',
      title: '반장 선거 보스전',
      lesson: `🏆 STL 시장 마지막 관문! map 으로 표를 세고, 가장 많은 표를 찾아요.

map 은 키가 알파벳순으로 정렬되어 있어서, 앞에서부터 보면서 **더 클 때만**(\`>\`) 바꾸면 동점일 때 알파벳이 빠른 쪽이 남아요.

\`\`\`
std::string best;
int bestCount = 0;
for (auto& item : votes) {
    if (item.second > bestCount) { ... }
}
\`\`\``,
      task: 'N개의 투표(영어 이름)가 주어져요. 가장 많은 표를 받은 이름과 표 수를 출력하세요. 동점이면 알파벳순으로 빠른 이름이 당선이에요.\n\n입력 예:\n5\nkim lee kim park lee\n출력 예: kim 2',
      starterCode: `#include <iostream>
#include <map>
#include <string>

int main() {
    int n;
    std::cin >> n;
    std::map<std::string, int> votes;

    return 0;
}
`,
      tests: [
        { input: '5\nkim lee kim park lee', expected: 'kim 2' },
        { input: '1\nzed', expected: 'zed 1' },
        { input: '6\nb a c c b c', expected: 'c 3' },
      ],
      hints: [
        '먼저 votes[name]++ 로 표를 모두 세요.',
        'map 을 돌면서 item.second > bestCount 일 때만 best 와 bestCount 를 바꿔요.',
      ],
      xp: 50,
    },
  ],
}

export default chapter09
