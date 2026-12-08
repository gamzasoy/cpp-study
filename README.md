# ⚔️ C++ 퀘스트

초보자가 게임처럼 C++을 배우는 웹 앱입니다. 짧은 레슨을 읽고, 브라우저에서 바로 코드를 작성하면 자동으로 채점합니다.
정답을 맞히면 XP를 받고 다음 스테이지가 열립니다.

- 🗺️ 월드맵: 기초 마을 → 조건의 숲 → 반복의 동굴 → 함수의 탑 → 배열과 문자열 항구 → 포인터 미궁 → 객체의 성 → 상속의 왕국 → STL 시장 → 모던 C++ 신전 (총 80 스테이지)
- 💻 코딩 · 🐛 버그 헌트 · ❓ 출력 맞히기 · 🧩 코드 퍼즐, 네 가지 문제 유형
- 🔊 효과음: 정답, 오답, 레벨업, 배지 획득 (오른쪽 위 버튼으로 끄고 켤 수 있어요)
- 🧪 메모리 실험실: 변수·참조·포인터·힙이 메모리 속에서 움직이는 모습을 한 단계씩 관찰
- ⭐ XP, 레벨, 🔥 연속 학습일
- 💡 단계별 힌트 (열수록 획득 XP 감소)
- 🇰🇷 컴파일 에러를 초보자용 한국어로 설명
- ☁️ 로그인하면 진행 상황을 서버에 저장해서 여러 기기에서 이어 하기 (선택)
- 📱 앱처럼 설치 가능(PWA), 한 번 열어 본 뒤에는 오프라인에서도 레슨·퀴즈·퍼즐 가능

전체 계획은 [PLAN.md](./PLAN.md)를 보세요.

## 실행

```bash
npm install
npm run dev      # 개발 서버
npm test         # 단위 테스트
npm run build    # 배포용 빌드 (dist/)
```

C++ 코드는 [Compiler Explorer](https://godbolt.org) 실행 API로 컴파일하고 실행합니다.
그래서 코드 실행에는 인터넷 연결이 필요하며, API 키는 필요 없습니다.

## 로그인·동기화 켜기 (선택)

설정하지 않으면 로그인 버튼이 숨겨지고, 진행 상황은 브라우저에만 저장됩니다.

1. [Supabase](https://supabase.com)에서 무료 프로젝트를 만듭니다.
2. 대시보드 → **SQL Editor**에 [`supabase/schema.sql`](./supabase/schema.sql)을 붙여 넣고 실행합니다.
3. **Authentication → URL Configuration**의 Site URL과 Redirect URLs에 앱 주소를 넣습니다.
   예: `http://localhost:5173`, `https://내-앱.vercel.app`
4. `.env.example`을 `.env.local`로 복사하고 **Project Settings → API**의 URL과 anon 키를 넣습니다.

로그인은 비밀번호 없이 이메일로 받은 링크를 누르는 방식입니다.
여러 기기에서 공부해도 푼 문제, XP, 배지를 합쳐서 하나도 잃지 않습니다.

## 배포 (Vercel)

1. 이 저장소를 [Vercel](https://vercel.com)에서 **Add New → Project**로 가져옵니다. 설정은 `vercel.json`에 있어 그대로 두면 됩니다.
2. 로그인을 쓰려면 **Settings → Environment Variables**에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`를 넣고 다시 배포합니다.
3. 배포된 주소를 Supabase의 Redirect URLs에 추가합니다.

`dist/`는 정적 파일이라 GitHub Pages, Netlify 등 어디에 올려도 동작합니다.

## 문제 추가하기

`src/content/chapterXX.ts`에 `Problem` 객체를 추가하면 됩니다. 형식은 `src/types.ts`에 있습니다.
코딩·버그 헌트 문제는 `src/__tests__/solutions.ts`에 모범답안도 넣어 주세요.
g++ 가 설치된 환경에서 `npm test`를 실행하면 모든 문제를 실제로 컴파일해서 정답 데이터가 맞는지 검사합니다.
