import type { Chapter } from '../types'

const chapter07: Chapter = {
  id: 7,
  name: '객체의 성',
  emoji: '🏰',
  description: 'struct 와 class — 데이터와 기능을 하나로 묶기',
  problems: [
    {
      id: 'obj-01',
      title: '좌표 묶음',
      lesson: `관련된 값 여러 개를 하나로 묶고 싶을 때 \`struct\` 를 써요.

\`\`\`
struct Point {
    int x;
    int y;
};                 // 끝에 세미콜론 꼭!

Point p;
p.x = 3;           // . 으로 안쪽 값(멤버)에 접근
p.y = 4;
std::cout << p.x + p.y;   // 7
\`\`\`
\`Point\` 는 이제 \`int\` 처럼 쓸 수 있는 **새로운 자료형**이에요.`,
      task: '두 점의 좌표 x1 y1 x2 y2 를 입력받아 Point a, b 에 저장하고, 두 점을 더한 점을 (x, y) 형식으로 출력하세요.\n\n입력 예: 1 2 3 4\n출력 예: (4, 6)',
      starterCode: `#include <iostream>

struct Point {
    int x;
    int y;
};

int main() {
    Point a, b;
    // a 와 b 를 입력받고, 더한 점을 출력하세요

    return 0;
}
`,
      tests: [
        { input: '1 2 3 4', expected: '(4, 6)' },
        { input: '-1 5 1 -5', expected: '(0, 0)' },
        { input: '10 0 0 10', expected: '(10, 10)' },
      ],
      hints: [
        'std::cin >> a.x >> a.y >> b.x >> b.y;',
        'std::cout << "(" << a.x + b.x << ", " << a.y + b.y << ")\\n";',
      ],
      xp: 30,
    },
    {
      id: 'obj-02',
      title: '스스로 계산하는 사각형',
      lesson: `\`class\` 안에는 값뿐 아니라 **함수(멤버 함수)** 도 넣을 수 있어요. 멤버 함수는 자기 객체의 값을 바로 쓸 수 있어요.

\`\`\`
class Circle {
public:                  // 바깥에서 쓸 수 있게 공개
    int radius;

    int diameter() {
        return radius * 2;   // 자기 radius 를 사용
    }
};

Circle c;
c.radius = 5;
std::cout << c.diameter();   // 10
\`\`\`
데이터와 그 데이터를 다루는 기능을 한곳에 모으는 것, 이게 **객체**예요.`,
      task: 'Rectangle 클래스의 area() 와 perimeter() 를 완성하세요. main 은 이미 작성되어 있어요.\n\n입력 예: 3 5\n출력 예:\n넓이: 15\n둘레: 16',
      starterCode: `#include <iostream>

class Rectangle {
public:
    int width;
    int height;

    int area() {
        // 넓이를 돌려주세요
        return 0;
    }

    int perimeter() {
        // 둘레를 돌려주세요
        return 0;
    }
};

int main() {
    Rectangle r;
    std::cin >> r.width >> r.height;
    std::cout << "넓이: " << r.area() << "\\n";
    std::cout << "둘레: " << r.perimeter() << "\\n";
    return 0;
}
`,
      tests: [
        { input: '3 5', expected: '넓이: 15\n둘레: 16' },
        { input: '10 10', expected: '넓이: 100\n둘레: 40' },
        { input: '1 7', expected: '넓이: 7\n둘레: 16' },
      ],
      hints: ['멤버 함수 안에서는 width, height 를 그냥 이름으로 쓰면 돼요.', 'return (width + height) * 2;'],
      xp: 30,
    },
    {
      id: 'obj-output-1',
      type: 'output',
      title: '복사된 객체',
      visual: 'variables',
      lesson: `객체를 다른 객체에 대입하면, int 처럼 **모든 멤버가 복사**돼요.
복사본을 바꿔도 원본은 그대로예요. 메모리 실험실의 "변수는 상자" 와 똑같은 원리예요.`,
      task: '이 프로그램은 무엇을 출력할까요?',
      code: `#include <iostream>

struct Box {
    int value;
};

int main() {
    Box a;
    a.value = 1;
    Box b = a;
    b.value = 2;
    std::cout << a.value << " " << b.value;
    return 0;
}`,
      choices: ['1 2', '2 2', '1 1', '2 1'],
      answer: 0,
      explanation: 'Box b = a; 는 a 의 값을 복사해 새 객체 b 를 만들어요. b.value 를 바꿔도 a.value 는 1 그대로예요.',
      hints: ['a 와 b 는 서로 다른 상자일까요, 같은 상자일까요?'],
      xp: 20,
    },
    {
      id: 'obj-03',
      title: '영웅 탄생',
      lesson: `객체가 만들어질 때 자동으로 실행되는 특별한 함수를 **생성자**라고 해요.
이름이 클래스와 같고, 반환형이 없어요.

\`\`\`
class Monster {
public:
    int hp;

    Monster(int startHp) {   // 생성자
        hp = startHp;
    }
};

Monster m(50);               // 생성자에 50 을 넘기며 생성
std::cout << m.hp;           // 50
\`\`\`
생성자 덕분에 "값이 비어 있는 객체"가 생기는 실수를 막을 수 있어요.`,
      task: 'Hero 의 생성자와 hit 함수를 완성하세요. hit 은 체력을 damage 만큼 줄이되 0 아래로 내려가지 않게 해요.\n\n입력 예: Tom 100 30\n출력 예: Tom HP: 70',
      starterCode: `#include <iostream>
#include <string>

class Hero {
public:
    std::string name;
    int hp;

    Hero(std::string n, int h) {
        // name 과 hp 를 채우세요
    }

    void hit(int damage) {
        // hp 를 damage 만큼 줄이세요 (0 아래로는 내려가지 않게)
    }
};

int main() {
    std::string name;
    int hp, damage;
    std::cin >> name >> hp >> damage;
    Hero hero(name, hp);
    hero.hit(damage);
    std::cout << hero.name << " HP: " << hero.hp << "\\n";
    return 0;
}
`,
      tests: [
        { input: 'Tom 100 30', expected: 'Tom HP: 70' },
        { input: 'Ann 50 80', expected: 'Ann HP: 0' },
        { input: 'Kim 10 10', expected: 'Kim HP: 0' },
      ],
      hints: ['생성자 안에서 name = n; hp = h;', 'hp -= damage; if (hp < 0) hp = 0;'],
      xp: 35,
    },
    {
      id: 'obj-puzzle-1',
      type: 'puzzle',
      title: '강아지 설계도',
      lesson: `클래스(또는 struct)는 객체의 **설계도**예요. 설계도를 먼저 만들고, main 에서 그 설계도로 객체를 만들어 써요.

설계도 안에는 보통 **멤버 변수**를 먼저, **멤버 함수**를 그다음에 적어요.`,
      task: '멤버 변수를 먼저, 멤버 함수를 그다음에 쓰는 순서로 조립하세요. 실행하면 4 가 출력돼야 해요.',
      lines: [
        '#include <iostream>',
        'struct Dog {',
        'int age;',
        'void birthday() {',
        'age++;',
        '}',
        '};',
        'int main() {',
        'Dog d;',
        'd.age = 3;',
        'd.birthday();',
        'std::cout << d.age;',
        '}',
      ],
      distractors: ['Dog.birthday();'],
      explanation: '멤버 함수는 설계도(Dog)가 아니라 실제 객체(d)에 대고 불러야 해요: d.birthday(); 그리고 struct 끝의 }; 세미콜론도 잊지 마세요.',
      hints: ['struct Dog { 안에 int age; 와 birthday 함수가 들어가요.', 'main 에서는 객체 만들기 → 나이 정하기 → 생일 → 출력 순서예요.'],
      xp: 25,
    },
    {
      id: 'obj-04',
      title: '안전한 은행 금고',
      lesson: `\`private\` 멤버는 클래스 **밖에서 직접 건드릴 수 없어요**. 대신 \`public\` 함수를 통해서만 바꾸게 해서, 잘못된 값이 들어가는 걸 막아요. 이걸 **캡슐화**라고 해요.

\`\`\`
class Thermostat {
private:
    int temp = 20;
public:
    void set(int t) {
        if (t >= 10 && t <= 30) temp = t;   // 허용 범위만
    }
    int get() { return temp; }
};

Thermostat t;
t.set(100);       // 무시됨
// t.temp = 100;  // 컴파일 에러! private
\`\`\``,
      task: 'BankAccount 의 deposit 과 withdraw 를 완성하세요.\n- deposit: 0 보다 큰 금액만 입금\n- withdraw: 잔액이 충분하면 출금하고 true, 부족하면 출금하지 않고 false\n\n입력 예:\n3\ndeposit 100\nwithdraw 30\nwithdraw 100\n출력 예:\n실패\n잔액: 70',
      starterCode: `#include <iostream>
#include <string>

class BankAccount {
private:
    int balance = 0;

public:
    void deposit(int amount) {
        // 0 보다 큰 금액만 입금하세요
    }

    bool withdraw(int amount) {
        // 잔액이 충분하면 출금하고 true, 아니면 false
        return false;
    }

    int getBalance() {
        return balance;
    }
};

int main() {
    BankAccount account;
    int n;
    std::cin >> n;
    for (int i = 0; i < n; i++) {
        std::string cmd;
        int amount;
        std::cin >> cmd >> amount;
        if (cmd == "deposit") {
            account.deposit(amount);
        } else if (!account.withdraw(amount)) {
            std::cout << "실패\\n";
        }
    }
    std::cout << "잔액: " << account.getBalance() << "\\n";
    return 0;
}
`,
      tests: [
        { input: '3\ndeposit 100\nwithdraw 30\nwithdraw 100', expected: '실패\n잔액: 70' },
        { input: '2\ndeposit -50\ndeposit 20', expected: '잔액: 20' },
        { input: '1\nwithdraw 1', expected: '실패\n잔액: 0' },
        { input: '3\ndeposit 50\nwithdraw 50\nwithdraw 1', expected: '실패\n잔액: 0' },
      ],
      hints: ['if (amount > 0) balance += amount;', 'if (amount <= balance) { balance -= amount; return true; } return false;'],
      xp: 35,
    },
    {
      id: 'obj-bug-1',
      type: 'bugfix',
      title: '세지 않는 계수기',
      lesson: `🐛 클래스에서 자주 나오는 버그 두 가지!

1. **클래스 끝의 세미콜론**: \`class A { ... };\` — 함수와 달리 클래스는 \`}\` 뒤에 \`;\` 가 꼭 필요해요.
2. **멤버를 가리는 지역 변수**: 멤버 함수 안에서 같은 이름의 변수를 새로 선언하면, 멤버 대신 그 지역 변수가 쓰여요. 멤버는 그대로 남아요!`,
      task: '정수 N개를 입력받아 Counter 에 더한 뒤 합계를 출력해야 해요. 버그를 모두 찾아 고치세요.\n\n입력 예:\n3\n1 2 3\n출력 예: 6',
      starterCode: `#include <iostream>

class Counter {
public:
    int count = 0;

    void add(int n) {
        int count = 0;
        count += n;
    }
}

int main() {
    Counter c;
    int n;
    std::cin >> n;
    for (int i = 0; i < n; i++) {
        int x;
        std::cin >> x;
        c.add(x);
    }
    std::cout << c.count << "\\n";
    return 0;
}
`,
      tests: [
        { input: '3\n1 2 3', expected: '6' },
        { input: '1\n10', expected: '10' },
        { input: '2\n-5 5', expected: '0' },
      ],
      hints: ['클래스 정의의 마지막 } 뒤에 ; 를 붙이세요.', 'add 안의 int count = 0; 이 멤버 count 를 가리고 있어요. 이 줄을 지우세요.'],
      xp: 35,
    },
    {
      id: 'obj-05',
      title: '접시 쌓기 보스전',
      lesson: `🏆 객체의 성 마지막 관문! **스택**은 접시 쌓기처럼 마지막에 넣은 것을 먼저 꺼내는 자료구조예요.

클래스 안에 \`std::vector\` 를 숨겨 두고, 필요한 기능만 공개하면 돼요.

\`\`\`
std::vector<int> v;
v.push_back(3);    // 맨 뒤(맨 위)에 추가
v.back();          // 맨 뒤 값 보기
v.pop_back();      // 맨 뒤 값 버리기
v.empty();         // 비었으면 true
\`\`\``,
      task: 'Stack 클래스의 push, pop, top, empty 를 완성하세요. main 이 명령을 처리해요.\n- pop: 맨 위 값을 출력하고 꺼냄\n- top: 맨 위 값을 출력만 함\n- 비어 있으면 "비어 있음" 출력\n\n입력 예:\n5\npush 3\npush 5\ntop\npop\ntop\n출력 예:\n5\n5\n3',
      starterCode: `#include <iostream>
#include <string>
#include <vector>

class Stack {
private:
    std::vector<int> items;

public:
    void push(int x) {
    }

    void pop() {
        // 맨 위 값을 버려요
    }

    int top() {
        // 맨 위 값을 돌려줘요
        return 0;
    }

    bool empty() {
        return true;
    }
};

int main() {
    Stack s;
    int n;
    std::cin >> n;
    for (int i = 0; i < n; i++) {
        std::string cmd;
        std::cin >> cmd;
        if (cmd == "push") {
            int x;
            std::cin >> x;
            s.push(x);
        } else if (s.empty()) {
            std::cout << "비어 있음\\n";
        } else {
            std::cout << s.top() << "\\n";
            if (cmd == "pop") s.pop();
        }
    }
    return 0;
}
`,
      tests: [
        { input: '5\npush 3\npush 5\ntop\npop\ntop', expected: '5\n5\n3' },
        { input: '3\npop\npush 1\npop', expected: '비어 있음\n1' },
        { input: '5\npush 1\npush 2\npop\npop\ntop', expected: '2\n1\n비어 있음' },
      ],
      hints: [
        'push 는 items.push_back(x); top 은 return items.back();',
        'pop 은 items.pop_back(); empty 는 return items.empty();',
      ],
      xp: 50,
    },
  ],
}

export default chapter07
