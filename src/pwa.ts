/** 배포된 앱에서만 서비스 워커를 등록한다 (개발 서버에서는 캐시가 방해만 된다) */
export function registerServiceWorker(): void {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((e) => console.warn('서비스 워커 등록 실패', e))
  })
}
