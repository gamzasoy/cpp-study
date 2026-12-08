# ⚔️ C++ 퀘스트

초보자가 게임처럼 C++을 배우는 웹 앱입니다. 짧은 레슨을 읽고, 브라우저에서 바로 코드를 작성하면 자동으로 채점합니다.
정답을 맞히면 XP를 받고 다음 스테이지가 열립니다.

- 🗺️ 월드맵: 기초 마을 → 조건의 숲 → 반복의 동굴 (총 15 스테이지)
- ⭐ XP, 레벨, 🔥 연속 학습일
- 💡 단계별 힌트 (열수록 획득 XP 감소)
- 🇰🇷 컴파일 에러를 초보자용 한국어로 설명

전체 계획은 [PLAN.md](./PLAN.md)를 보세요.

## 실행

```bash
npm install
npm run dev      # 개발 서버
npm test         # 단위 테스트
npm run build    # 배포용 빌드 (dist/)
```

C++ 코드는 [Compiler Explorer](https://godbolt.org) 실행 API로 컴파일하고 실행합니다.
그래서 인터넷 연결이 필요하며, API 키는 필요 없습니다.

## 문제 추가하기

`src/content/chapterXX.ts`에 `Problem` 객체를 추가하면 됩니다. 형식은 `src/types.ts`에 있습니다.
