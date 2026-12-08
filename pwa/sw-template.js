/* C++ 퀘스트 서비스 워커 — 빌드할 때 vite.config.ts 가 파일 목록과 버전을 채워 dist/sw.js 로 만든다 */
const VERSION = '__VERSION__'
const PRECACHE = __PRECACHE__
const CACHE = `cpp-quest-${VERSION}`

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('cpp-quest-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  const url = new URL(req.url)
  // 코드 실행 서버, 로그인 서버 등 다른 사이트 요청과 POST 는 건드리지 않는다
  if (req.method !== 'GET' || url.origin !== self.location.origin) return

  // 페이지: 새 버전을 먼저 시도하고, 오프라인이면 저장해 둔 화면
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone()
          void caches.open(CACHE).then((c) => c.put('./index.html', copy))
          return res
        })
        .catch(async () => (await caches.match('./index.html')) ?? (await caches.match('./')) ?? Response.error()),
    )
    return
  }

  // 나머지(이름에 해시가 붙은 JS·CSS, 아이콘): 캐시에 있으면 바로, 없으면 받아서 저장
  event.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ??
        fetch(req).then((res) => {
          if (res.ok) {
            const copy = res.clone()
            void caches.open(CACHE).then((c) => c.put(req, copy))
          }
          return res
        }),
    ),
  )
})
