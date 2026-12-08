import type { Chapter } from '../types'

const chapter08: Chapter = {
  id: 8,
  name: '상속의 왕국',
  emoji: '👑',
  description: '상속, virtual, 다형성 — 비슷한 것들을 한 가족으로',
  problems: [
    {
      id: 'inh-01',
      title: '고양이는 동물이다',
      lesson: `**상속**은 이미 있는 클래스를 물려받아 새 클래스를 만드는 방법이에요.

\`\`\`
class Vehicle {
public:
    int speed = 0;
    void go() { speed = 10; }
};

class Bike : public Vehicle {   // Vehicle 을 물려받음
public:
    void ring() { std::cout << "따릉!"; }
};

Bike b;
b.go();      // 부모의 함수도 쓸 수 있어요
b.ring();    // 자기만의 함수
\`\`\`
"자식(Bike) 은 부모(Vehicle) 의 한 종류다" 라고 말할 수 있을 때 상속을 써요.`,
      task: 'Cat 은 Animal 을 상속받았어요. meow() 를 완성해서 "이름: 야옹!" 을 출력하세요. 부모에게 물려받은 name 을 쓰면 돼요.\n\n입력 예: 나비\n출력 예:\n저는 나비입니다.\n나비: 야옹!',
      starterCode: `#include <iostream>
#include <string>

class Animal {
public:
    std::string name;

    void introduce() {
        std::cout << "저는 " << name << "입니다.\\n";
    }
};

class Cat : public Animal {
public:
    void meow() {
        // name 을 사용해서 "이름: 야옹!" 을 출력하세요
    }
};

int main() {
    Cat cat;
    std::cin >> cat.name;
    cat.introduce();
    cat.meow();
    return 0;
}
`,
      tests: [
        { input: '나비', expected: '저는 나비입니다.\n나비: 야옹!' },
        { input: 'Tom', expected: '저는 Tom입니다.\nTom: 야옹!' },
      ],
      hints: ['Cat 안에서도 name 을 그냥 쓸 수 있어요. 부모에게 물려받았으니까요.', 'std::cout << name << ": 야옹!\\n";'],
      xp: 30,
    },
    {
      id: 'inh-output-1',
      type: 'output',
      title: '태어나는 순서, 사라지는 순서',
      lesson: `자식 객체가 만들어질 때는 **부모 생성자가 먼저**, 그다음 자식 생성자가 실행돼요.
사라질 때(소멸자 \`~이름()\`)는 **반대 순서**예요. 집을 지을 때 기초부터, 허물 때 지붕부터인 것과 같아요.`,
      task: '이 프로그램은 무엇을 출력할까요?',
      code: `#include <iostream>

struct Base {
    Base() { std::cout << "A"; }
    ~Base() { std::cout << "a"; }
};

struct Derived : Base {
    Derived() { std::cout << "B"; }
    ~Derived() { std::cout << "b"; }
};

int main() {
    Derived d;
    return 0;
}`,
      choices: ['ABba', 'ABab', 'BAab', 'AB'],
      answer: 0,
      explanation: '만들 때는 부모(A) → 자식(B), main 이 끝나 사라질 때는 자식(b) → 부모(a) 순서예요. 그래서 ABba 예요.',
      hints: ['소멸자도 실행돼요. main 이 끝나면 d 가 사라지니까요.', '소멸 순서는 생성 순서의 반대예요.'],
      xp: 20,
    },
    {
      id: 'inh-02',
      title: '팀장의 월급',
      lesson: `자식 클래스에서 부모와 **같은 이름의 함수**를 다시 만들 수 있어요 (재정의).
이때 부모의 원래 함수를 부르고 싶으면 \`부모이름::함수()\` 로 불러요.

\`\`\`
class Greeting {
public:
    std::string text() { return "안녕"; }
};

class PoliteGreeting : public Greeting {
public:
    std::string text() {
        return Greeting::text() + "하세요";   // 부모 것 + 추가
    }
};
\`\`\``,
      task: 'Manager 의 pay() 를 완성하세요. 팀장 월급은 기본급(Employee::pay())에 bonus 를 더한 값이에요.\n\n입력 예: 300 50\n출력 예: 350',
      starterCode: `#include <iostream>

class Employee {
public:
    int baseSalary = 0;

    int pay() {
        return baseSalary;
    }
};

class Manager : public Employee {
public:
    int bonus = 0;

    int pay() {
        // 기본급에 bonus 를 더해서 돌려주세요
        return 0;
    }
};

int main() {
    Manager m;
    std::cin >> m.baseSalary >> m.bonus;
    std::cout << m.pay() << "\\n";
    return 0;
}
`,
      tests: [
        { input: '300 50', expected: '350' },
        { input: '200 0', expected: '200' },
        { input: '0 70', expected: '70' },
      ],
      hints: ['return Employee::pay() + bonus;'],
      xp: 30,
    },
    {
      id: 'inh-03',
      title: '동물 합창단',
      lesson: `부모 포인터로 자식 객체를 가리킬 수 있어요. 이때 \`virtual\` 함수를 부르면, **실제 객체의 함수**가 실행돼요. 이것이 **다형성**이에요.

\`\`\`
class Instrument {
public:
    virtual std::string play() { return "..."; }
    virtual ~Instrument() {}
};

class Drum : public Instrument {
public:
    std::string play() override { return "둥둥"; }
};

Instrument* p = new Drum();
std::cout << p->play();   // 둥둥 (virtual 덕분!)
delete p;
\`\`\`
\`override\` 는 "부모 함수를 재정의한다"는 표시예요. 이름을 틀리면 컴파일러가 알려 줘요.`,
      task: 'Dog 와 Cat 에서 sound() 를 재정의해서 각각 멍멍, 야옹 을 돌려주세요. main 이 동물들을 한 줄씩 울게 해요.\n\n입력 예:\n3\ndog\ncat\ndog\n출력 예:\n멍멍\n야옹\n멍멍',
      starterCode: `#include <iostream>
#include <string>
#include <vector>

class Animal {
public:
    virtual std::string sound() {
        return "...";
    }
    virtual ~Animal() {}
};

class Dog : public Animal {
public:
    // sound() 를 재정의하세요
};

class Cat : public Animal {
public:
    // sound() 를 재정의하세요
};

int main() {
    int n;
    std::cin >> n;
    std::vector<Animal*> choir;
    for (int i = 0; i < n; i++) {
        std::string kind;
        std::cin >> kind;
        if (kind == "dog") {
            choir.push_back(new Dog());
        } else {
            choir.push_back(new Cat());
        }
    }
    for (Animal* a : choir) {
        std::cout << a->sound() << "\\n";
    }
    for (Animal* a : choir) {
        delete a;
    }
    return 0;
}
`,
      tests: [
        { input: '3\ndog\ncat\ndog', expected: '멍멍\n야옹\n멍멍' },
        { input: '1\ncat', expected: '야옹' },
        { input: '2\ndog\ndog', expected: '멍멍\n멍멍' },
      ],
      hints: ['std::string sound() override { return "멍멍"; }', 'Cat 에도 똑같이, 대신 "야옹" 을 돌려줘요.'],
      xp: 35,
    },
    {
      id: 'inh-puzzle-1',
      type: 'puzzle',
      title: '날지 못하는 새',
      lesson: `다형성은 **포인터나 참조**로 가리킬 때만 동작해요.
\`Bird b = p;\` 처럼 값으로 복사하면 Bird 부분만 잘려서 복사돼요 (슬라이싱).
\`Bird& b = p;\` 처럼 참조로 가리켜야 펭귄의 fly() 가 불려요.`,
      task: '실행하면 못 날아요 가 출력되도록 조립하세요. 하나는 함정이에요!',
      lines: [
        '#include <iostream>',
        'struct Bird {',
        'virtual void fly() {',
        'std::cout << "훨훨";',
        '}',
        '};',
        'struct Penguin : Bird {',
        'void fly() override {',
        'std::cout << "못 날아요";',
        '}',
        '};',
        'int main() {',
        'Penguin p;',
        'Bird& b = p;',
        'b.fly();',
        '}',
      ],
      distractors: ['Bird b = p;'],
      explanation: 'Bird b = p; 로 복사하면 Bird 부분만 복사돼서 "훨훨" 이 나와요. 참조(Bird&)나 포인터로 가리켜야 실제 객체(펭귄)의 fly() 가 불려요.',
      hints: ['부모 Bird 를 먼저, 자식 Penguin 을 그다음에 만들어요.', 'main 에서는 펭귄 만들기 → 부모 참조로 가리키기 → fly() 순서예요.'],
      xp: 25,
    },
    {
      id: 'inh-04',
      title: '도형 넓이 측량소',
      lesson: `\`= 0\` 을 붙인 virtual 함수를 **순수 가상 함수**라고 해요. 부모는 "이런 기능이 있어야 한다"는 약속만 하고, 실제 내용은 자식이 반드시 만들어야 해요.

\`\`\`
class Shape {
public:
    virtual int area() = 0;    // 약속만
    virtual ~Shape() {}
};
// Shape s;  // 에러! 순수 가상 함수가 있는 클래스는 직접 못 만들어요
\`\`\`
\`Rect(int w, int h) : w(w), h(h) {}\` 처럼 생성자 뒤 \`:\` 에서 멤버를 초기화할 수도 있어요 (초기화 리스트).`,
      task: 'Rect 와 Triangle 의 area() 를 완성하세요. 삼각형 넓이는 밑변 × 높이 / 2 (정수 나눗셈)예요. main 이 각 넓이와 합계를 출력해요.\n\n입력 예:\n2\nrect 3 4\ntri 4 5\n출력 예:\n12\n10\n합계: 22',
      starterCode: `#include <iostream>
#include <string>
#include <vector>

class Shape {
public:
    virtual int area() = 0;
    virtual ~Shape() {}
};

class Rect : public Shape {
    int w, h;

public:
    Rect(int w, int h) : w(w), h(h) {}

    int area() override {
        // 가로 × 세로
        return 0;
    }
};

class Triangle : public Shape {
    int base, height;

public:
    Triangle(int b, int h) : base(b), height(h) {}

    int area() override {
        // 밑변 × 높이 / 2
        return 0;
    }
};

int main() {
    int n;
    std::cin >> n;
    std::vector<Shape*> shapes;
    for (int i = 0; i < n; i++) {
        std::string kind;
        int a, b;
        std::cin >> kind >> a >> b;
        if (kind == "rect") {
            shapes.push_back(new Rect(a, b));
        } else {
            shapes.push_back(new Triangle(a, b));
        }
    }
    int total = 0;
    for (Shape* s : shapes) {
        std::cout << s->area() << "\\n";
        total += s->area();
    }
    std::cout << "합계: " << total << "\\n";
    for (Shape* s : shapes) {
        delete s;
    }
    return 0;
}
`,
      tests: [
        { input: '2\nrect 3 4\ntri 4 5', expected: '12\n10\n합계: 22' },
        { input: '1\ntri 3 3', expected: '4\n합계: 4' },
        { input: '3\nrect 1 1\nrect 2 2\ntri 2 2', expected: '1\n4\n2\n합계: 7' },
      ],
      hints: ['Rect: return w * h;', 'Triangle: return base * height / 2;'],
      xp: 35,
    },
    {
      id: 'inh-bug-1',
      type: 'bugfix',
      title: '조용한 확성기',
      lesson: `🐛 상속에서 자주 나오는 버그 두 가지!

1. **public 을 빠뜨린 상속**: \`class A : B\` 처럼 쓰면 private 상속이 돼서, 자식을 부모 포인터로 가리킬 수 없어요. \`class A : public B\` 로 써야 해요.
2. **virtual 을 빠뜨림**: 부모 함수에 \`virtual\` 이 없으면, 부모 포인터로 부를 때 항상 **부모 함수**가 불려요.`,
      task: '0 이면 보통 인사, 1 이면 큰 인사를 해야 해요. 그런데 컴파일도 안 되고, 고쳐도 큰 인사가 안 나와요. 버그를 모두 고치세요.\n\n입력 예:\n2\n0 1\n출력 예:\n안녕하세요\n안녕하세요!!!',
      starterCode: `#include <iostream>

class Greeter {
public:
    void greet() {
        std::cout << "안녕하세요\\n";
    }
};

class LoudGreeter : Greeter {
public:
    void greet() {
        std::cout << "안녕하세요!!!\\n";
    }
};

int main() {
    Greeter normal;
    LoudGreeter loud;
    int n;
    std::cin >> n;
    for (int i = 0; i < n; i++) {
        int c;
        std::cin >> c;
        Greeter* p = &normal;
        if (c == 1) {
            p = &loud;
        }
        p->greet();
    }
    return 0;
}
`,
      tests: [
        { input: '2\n0 1', expected: '안녕하세요\n안녕하세요!!!' },
        { input: '3\n1 1 0', expected: '안녕하세요!!!\n안녕하세요!!!\n안녕하세요' },
        { input: '1\n0', expected: '안녕하세요' },
      ],
      hints: ['class LoudGreeter : public Greeter', '부모의 greet 앞에 virtual 을 붙이세요.'],
      xp: 35,
    },
    {
      id: 'inh-05',
      title: '파티 전투 보스전',
      lesson: `🏆 상속의 왕국 마지막 관문! 자식 클래스는 **자기만의 상태**(멤버 변수)를 가질 수 있어요.
같은 attack() 이라도 클래스마다, 그리고 상태에 따라 다르게 동작하게 만들 수 있어요.

\`\`\`
class Archer : public Character {
    int arrows = 2;
public:
    int attack() override {
        if (arrows > 0) { arrows--; return 8; }
        return 1;    // 화살이 없으면 주먹
    }
};
\`\`\``,
      task: 'Warrior 와 Mage 의 attack() 을 완성하세요. 각 캐릭터는 3번 공격해요.\n- Warrior: 항상 10\n- Mage: 마나(처음 20)가 10 이상이면 마나 10 을 쓰고 15, 아니면 3\n\n입력 예:\n2\nmage\nwarrior\n출력 예:\nmage: 33\nwarrior: 30\n합계: 63',
      starterCode: `#include <iostream>
#include <string>
#include <vector>

class Character {
public:
    virtual std::string name() = 0;
    virtual int attack() = 0;
    virtual ~Character() {}
};

class Warrior : public Character {
public:
    std::string name() override { return "warrior"; }

    int attack() override {
        // 항상 10
        return 0;
    }
};

class Mage : public Character {
    int mana = 20;

public:
    std::string name() override { return "mage"; }

    int attack() override {
        // 마나가 10 이상이면 마나 10 을 써서 15, 아니면 3
        return 0;
    }
};

int main() {
    int n;
    std::cin >> n;
    std::vector<Character*> party;
    for (int i = 0; i < n; i++) {
        std::string kind;
        std::cin >> kind;
        if (kind == "warrior") {
            party.push_back(new Warrior());
        } else {
            party.push_back(new Mage());
        }
    }
    int total = 0;
    for (Character* c : party) {
        int damage = 0;
        for (int round = 0; round < 3; round++) {
            damage += c->attack();
        }
        std::cout << c->name() << ": " << damage << "\\n";
        total += damage;
    }
    std::cout << "합계: " << total << "\\n";
    for (Character* c : party) {
        delete c;
    }
    return 0;
}
`,
      tests: [
        { input: '1\nwarrior', expected: 'warrior: 30\n합계: 30' },
        { input: '1\nmage', expected: 'mage: 33\n합계: 33' },
        { input: '3\nmage\nwarrior\nmage', expected: 'mage: 33\nwarrior: 30\nmage: 33\n합계: 96' },
      ],
      hints: ['Warrior 는 return 10; 이면 끝!', 'Mage: if (mana >= 10) { mana -= 10; return 15; } return 3;'],
      xp: 50,
    },
  ],
}

export default chapter08
