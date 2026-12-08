import type { MemScenario } from '../engine/memory'

const variables: MemScenario = {
  id: 'variables',
  emoji: '📦',
  title: '변수는 상자',
  summary: '변수 선언, 값 복사, 주소',
  xp: 15,
  code: `int main() {
    int a = 3;
    int b = a;
    b = 7;
    a = a + b;
}`,
  steps: [
    {
      line: 1,
      ops: [{ op: 'push', frame: 'main' }],
      note: '프로그램이 시작되면 main 함수가 쓸 공간이 스택에 만들어져요. 이 공간을 "스택 프레임"이라고 해요.',
    },
    {
      line: 2,
      ops: [{ op: 'decl', id: 'a', name: 'a', type: 'int', value: 3 }],
      note: 'int a = 3; → a 라는 이름표가 붙은 상자에 3 이 들어가요. 상자마다 고유한 주소(0x...)가 있어요.',
    },
    {
      line: 3,
      ops: [{ op: 'decl', id: 'b', name: 'b', type: 'int', value: 3 }],
      note: 'int b = a; 는 a 의 값을 "복사"해서 새 상자 b 에 넣어요. 주소가 다르죠? a 와 b 는 서로 다른 상자예요.',
    },
    {
      line: 4,
      ops: [{ op: 'set', id: 'b', value: 7 }],
      note: 'b 상자만 7 로 바뀌었어요. a 는 그대로 3 이에요.',
      predict: {
        question: 'b = 7; 을 실행하면 a 는 몇이 될까요?',
        choices: ['3', '7'],
        answer: 0,
        explanation: 'a 와 b 는 다른 상자라서, b 를 바꿔도 a 는 바뀌지 않아요.',
      },
    },
    {
      line: 5,
      ops: [{ op: 'set', id: 'a', value: 10 }],
      note: '오른쪽 a + b = 3 + 7 = 10 을 먼저 계산한 다음, 그 결과를 a 상자에 넣어요.',
    },
    {
      line: 6,
      ops: [{ op: 'pop' }],
      note: 'main 이 끝나면 main 의 스택 프레임과 그 안의 상자는 모두 사라져요.',
    },
  ],
}

const reference: MemScenario = {
  id: 'reference',
  emoji: '🏷️',
  title: '참조는 별명',
  summary: 'int& — 같은 상자에 이름표 하나 더',
  xp: 15,
  code: `int main() {
    int x = 10;
    int& r = x;
    r = 20;
    int y = r;
}`,
  steps: [
    { line: 1, ops: [{ op: 'push', frame: 'main' }], note: 'main 의 스택 프레임이 만들어져요.' },
    { line: 2, ops: [{ op: 'decl', id: 'x', name: 'x', type: 'int', value: 10 }], note: 'x 상자에 10 이 들어가요.' },
    {
      line: 3,
      ops: [{ op: 'alias', id: 'x', name: 'r' }],
      note: 'int& r = x; 는 새 상자를 만들지 않아요! x 상자에 r 이라는 이름표(별명)를 하나 더 붙일 뿐이에요.',
    },
    {
      line: 4,
      ops: [{ op: 'set', id: 'x', value: 20 }],
      note: 'r 과 x 는 같은 상자의 두 이름이에요. r 을 바꾸면 x 도 바뀌어요.',
      predict: {
        question: 'r = 20; 을 실행하면 x 는 몇이 될까요?',
        choices: ['10', '20'],
        answer: 1,
        explanation: 'r 은 x 의 별명이라 같은 상자를 가리켜요. 그래서 x 도 20 이에요.',
      },
    },
    {
      line: 5,
      ops: [{ op: 'decl', id: 'y', name: 'y', type: 'int', value: 20 }],
      note: 'int y = r; 은 참조가 아니라 보통 변수예요. 새 상자 y 에 r(=x) 의 값 20 이 복사돼요.',
    },
    { line: 6, ops: [{ op: 'pop' }], note: 'main 이 끝나면 상자와 이름표가 모두 사라져요.' },
  ],
}

const pointer: MemScenario = {
  id: 'pointer',
  emoji: '👉',
  title: '포인터는 주소를 담는 상자',
  summary: '&, *, 화살표 옮기기',
  xp: 20,
  code: `int main() {
    int x = 5;
    int y = 7;
    int* p = &x;
    *p = 42;
    p = &y;
    *p = *p + 1;
}`,
  steps: [
    { line: 1, ops: [{ op: 'push', frame: 'main' }], note: 'main 의 스택 프레임이 만들어져요.' },
    { line: 2, ops: [{ op: 'decl', id: 'x', name: 'x', type: 'int', value: 5 }], note: 'x 상자에 5.' },
    { line: 3, ops: [{ op: 'decl', id: 'y', name: 'y', type: 'int', value: 7 }], note: 'y 상자에 7.' },
    {
      line: 4,
      ops: [{ op: 'decl', id: 'p', name: 'p', type: 'int*', value: { ptr: 'x' } }],
      note: '&x 는 "x 의 주소"예요. 포인터 p 도 하나의 상자인데, 숫자 대신 x 의 주소가 들어 있어요. 화살표는 "p 가 x 를 가리킨다"는 뜻이에요.',
    },
    {
      line: 5,
      ops: [{ op: 'set', id: 'x', value: 42 }],
      note: '*p 는 "p 가 가리키는 상자"예요. 그래서 p 가 아니라 x 가 42 로 바뀌었어요.',
      predict: {
        question: '*p = 42; 는 어느 상자의 값을 바꿀까요?',
        choices: ['p', 'x', 'y'],
        answer: 1,
        explanation: '* 는 "화살표를 따라가라"는 뜻이에요. p 는 x 를 가리키므로 x 가 바뀌어요.',
      },
    },
    {
      line: 6,
      ops: [{ op: 'set', id: 'p', value: { ptr: 'y' } }],
      note: 'p 에 y 의 주소를 넣으면 화살표가 y 로 옮겨가요. x 의 값은 그대로예요.',
    },
    {
      line: 7,
      ops: [{ op: 'set', id: 'y', value: 8 }],
      note: '*p 는 이제 y 예요. y 의 값 7 에 1 을 더한 8 이 y 에 들어가요.',
      predict: {
        question: '*p = *p + 1; 을 실행하면 y 는 몇이 될까요?',
        choices: ['7', '8', '43'],
        answer: 1,
        explanation: 'p 는 이제 y 를 가리켜요. y(7) + 1 = 8 이에요. x(42) 는 상관없어요.',
      },
    },
    { line: 8, ops: [{ op: 'pop' }], note: 'main 이 끝나면 x, y, p 모두 사라져요.' },
  ],
}

const swap: MemScenario = {
  id: 'swap',
  emoji: '🔄',
  title: '값 전달 vs 참조 전달',
  summary: '함수 호출과 스택 프레임',
  xp: 20,
  code: `void swapCopy(int a, int b) {
    int t = a;
    a = b;
    b = t;
}

void swapRef(int& a, int& b) {
    int t = a;
    a = b;
    b = t;
}

int main() {
    int x = 1;
    int y = 2;
    swapCopy(x, y);
    swapRef(x, y);
}`,
  steps: [
    { line: 13, ops: [{ op: 'push', frame: 'main' }], note: '프로그램은 main 에서 시작해요.' },
    { line: 14, ops: [{ op: 'decl', id: 'x', name: 'x', type: 'int', value: 1 }], note: 'x = 1' },
    { line: 15, ops: [{ op: 'decl', id: 'y', name: 'y', type: 'int', value: 2 }], note: 'y = 2' },
    {
      line: 1,
      ops: [
        { op: 'push', frame: 'swapCopy' },
        { op: 'decl', id: 'c.a', name: 'a', type: 'int', value: 1 },
        { op: 'decl', id: 'c.b', name: 'b', type: 'int', value: 2 },
      ],
      note: 'swapCopy(x, y) 를 부르면 새 스택 프레임이 main 위에 쌓여요. 매개변수 a, b 는 x, y 의 값을 "복사"한 새 상자예요.',
    },
    { line: 2, ops: [{ op: 'decl', id: 'c.t', name: 't', type: 'int', value: 1 }], note: '임시 상자 t 에 a 의 값을 보관해요.' },
    { line: 3, ops: [{ op: 'set', id: 'c.a', value: 2 }], note: 'a = b' },
    { line: 4, ops: [{ op: 'set', id: 'c.b', value: 1 }], note: 'b = t. 복사본 a, b 는 서로 바뀌었어요.' },
    {
      line: 5,
      ops: [{ op: 'pop' }],
      note: '함수가 끝나면 swapCopy 프레임이 통째로 사라져요. main 의 x, y 는 한 번도 건드리지 않았어요!',
      predict: {
        question: 'swapCopy 가 끝나면 main 의 x 는 몇일까요?',
        choices: ['1', '2'],
        answer: 0,
        explanation: '바뀐 것은 복사본 a, b 뿐이에요. 복사본은 함수가 끝나면 사라지고, x 는 그대로 1 이에요.',
      },
    },
    {
      line: 7,
      ops: [
        { op: 'push', frame: 'swapRef' },
        { op: 'alias', id: 'x', name: 'a' },
        { op: 'alias', id: 'y', name: 'b' },
      ],
      note: 'swapRef(x, y) 는 참조 전달이에요. 새 상자 없이 main 의 x, y 상자에 a, b 라는 이름표가 붙어요.',
    },
    { line: 8, ops: [{ op: 'decl', id: 'r.t', name: 't', type: 'int', value: 1 }], note: 't 는 보통 변수라 swapRef 프레임에 새 상자로 생겨요.' },
    {
      line: 9,
      ops: [{ op: 'set', id: 'x', value: 2 }],
      note: 'a 는 x 의 별명이라 x 가 직접 바뀌어요.',
      predict: {
        question: 'a = b; 를 실행하면 main 의 x 는 몇이 될까요?',
        choices: ['1', '2'],
        answer: 1,
        explanation: 'a 는 x 상자에 붙은 이름표예요. a 를 바꾸면 x 가 바뀌어요.',
      },
    },
    { line: 10, ops: [{ op: 'set', id: 'y', value: 1 }], note: 'b = t → y 가 1 이 돼요.' },
    {
      line: 11,
      ops: [{ op: 'pop' }],
      note: '함수가 끝나면 이름표 a, b 와 상자 t 만 사라지고, 바뀐 x, y 는 남아요. 진짜로 교환됐어요!',
    },
    { line: 18, ops: [{ op: 'pop' }], note: 'main 도 끝났어요.' },
  ],
}

const heap: MemScenario = {
  id: 'heap',
  emoji: '🏔️',
  title: 'new 와 delete',
  summary: '힙 메모리, 댕글링 포인터, nullptr',
  xp: 20,
  code: `int main() {
    int* p = new int(3);
    *p = 9;
    delete p;
    p = nullptr;
}`,
  steps: [
    { line: 1, ops: [{ op: 'push', frame: 'main' }], note: 'main 의 스택 프레임이 만들어져요.' },
    {
      line: 2,
      ops: [
        { op: 'new', id: 'h1', type: 'int', value: 3 },
        { op: 'decl', id: 'p', name: 'p', type: 'int*', value: { ptr: 'h1' } },
      ],
      note: 'new int(3) 은 "힙"이라는 별도 공간에 상자를 만들고 그 주소를 돌려줘요. 힙 상자에는 이름이 없어서 포인터로만 찾아갈 수 있어요.',
    },
    { line: 3, ops: [{ op: 'set', id: 'h1', value: 9 }], note: '*p 는 p 가 가리키는 힙 상자예요. 그 값이 9 로 바뀌어요.' },
    {
      line: 4,
      ops: [{ op: 'delete', id: 'h1' }],
      note: 'delete p; 로 힙 상자를 돌려줬어요. 그런데 p 에는 옛 주소가 그대로 남아 있어요! 이렇게 사라진 곳을 가리키는 포인터를 "댕글링 포인터"라고 해요. 이때 *p 를 쓰면 위험해요.',
      predict: {
        question: 'delete p; 를 실행한 뒤 p 상자에는 무엇이 들어 있을까요?',
        choices: ['자동으로 nullptr 이 된다', '예전 주소가 그대로 남는다'],
        answer: 1,
        explanation: 'delete 는 힙 상자만 돌려줄 뿐, p 의 값은 바꾸지 않아요. 그래서 p 는 해제된 곳을 계속 가리켜요.',
      },
    },
    {
      line: 5,
      ops: [{ op: 'set', id: 'p', value: null }],
      note: '그래서 delete 뒤에는 p = nullptr; 로 "아무것도 가리키지 않음"을 표시하는 습관이 좋아요.',
    },
    {
      line: 6,
      ops: [{ op: 'pop' }],
      note: 'main 이 끝났어요. 만약 delete 를 잊었다면 힙 상자는 주인 없이 남아요. 이걸 "메모리 누수"라고 해요.',
    },
  ],
}

const array: MemScenario = {
  id: 'array',
  emoji: '🚃',
  title: '배열과 포인터',
  summary: '연속된 칸, p + 1, p[i]',
  xp: 20,
  code: `int main() {
    int arr[3] = {10, 20, 30};
    int* p = arr;
    p = p + 1;
    *p = 99;
    p[1] = 7;
}`,
  steps: [
    { line: 1, ops: [{ op: 'push', frame: 'main' }], note: 'main 의 스택 프레임이 만들어져요.' },
    {
      line: 2,
      ops: [{ op: 'decl', id: 'arr', name: 'arr', type: 'int[3]', value: [10, 20, 30] }],
      note: '배열은 같은 크기의 칸이 메모리에 나란히 붙어 있어요. int 는 4바이트라서 칸의 주소가 4씩 커져요.',
    },
    {
      line: 3,
      ops: [{ op: 'decl', id: 'p', name: 'p', type: 'int*', value: { ptr: 'arr', index: 0 } }],
      note: '배열 이름 arr 은 "첫 번째 칸의 주소"처럼 쓰여요. 그래서 p 는 arr[0] 을 가리켜요.',
    },
    {
      line: 4,
      ops: [{ op: 'set', id: 'p', value: { ptr: 'arr', index: 1 } }],
      note: 'p + 1 은 주소에 1 을 더하는 게 아니라, int 한 칸(4바이트)만큼 다음 칸으로 가요.',
      predict: {
        question: 'p = p + 1; 을 실행하면 p 는 어느 칸을 가리킬까요?',
        choices: ['arr[0]', 'arr[1]', 'arr[2]'],
        answer: 1,
        explanation: '포인터에 1 을 더하면 정확히 다음 칸을 가리켜요. 주소는 4 만큼 커져요.',
      },
    },
    { line: 5, ops: [{ op: 'set', id: 'arr', index: 1, value: 99 }], note: '*p 는 arr[1] 이에요. 20 이 99 로 바뀌어요.' },
    {
      line: 6,
      ops: [{ op: 'set', id: 'arr', index: 2, value: 7 }],
      note: 'p[1] 은 *(p + 1) 과 같아요. p 가 arr[1] 을 가리키니까 그 다음 칸인 arr[2] 가 바뀌어요.',
      predict: {
        question: 'p[1] = 7; 은 어느 칸을 바꿀까요?',
        choices: ['arr[1]', 'arr[2]'],
        answer: 1,
        explanation: 'p[1] 은 "p 에서 한 칸 더 간 곳"이에요. p 가 arr[1] 이니 arr[2] 예요.',
      },
    },
    { line: 7, ops: [{ op: 'pop' }], note: 'main 이 끝나면 배열과 포인터 모두 사라져요.' },
  ],
}

/** 추천 학습 순서 */
export const memoryScenarios: MemScenario[] = [variables, reference, pointer, swap, heap, array]

export const findScenario = (id: string): MemScenario | undefined => memoryScenarios.find((s) => s.id === id)
