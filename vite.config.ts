import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/** 미리 받아 두기에는 너무 큰 파일 (Monaco 에디터). 처음 열 때 받아서 캐시한다 */
const PRECACHE_LIMIT = 1024 * 1024

/** 빌드 결과물 목록을 넣어 서비스 워커(sw.js)를 만든다 → 한 번 방문하면 오프라인에서도 열린다 */
function serviceWorker(): Plugin {
  return {
    name: 'cpp-quest-sw',
    apply: 'build',
    generateBundle(_, bundle) {
      const files = Object.values(bundle)
        .filter((f) => (f.type === 'chunk' ? f.code.length : f.source.length) <= PRECACHE_LIMIT)
        .map((f) => f.fileName)
        .filter((name) => !name.endsWith('.map'))
      const publicFiles = readdirSync('public').filter((name) => name !== 'sw.js')
      const precache = ['./', ...[...files, ...publicFiles].sort().map((name) => `./${name}`)]
      const template = readFileSync('pwa/sw-template.js', 'utf8')
      const hash = createHash('sha256').update(template)
      for (const f of Object.values(bundle)) hash.update(f.fileName)
      for (const name of publicFiles) hash.update(readFileSync(`public/${name}`))
      const source = template
        .replace('__VERSION__', hash.digest('hex').slice(0, 12))
        .replace('__PRECACHE__', JSON.stringify(precache, null, 2))
      this.emitFile({ type: 'asset', fileName: 'sw.js', source })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), serviceWorker()],
  // 정적 호스팅(GitHub Pages 등) 어느 경로에서도 동작하도록 상대 경로 사용
  base: './',
  build: {
    // Monaco 에디터 청크는 문제 화면에서만 지연 로드되므로 경고 기준을 올린다
    chunkSizeWarningLimit: 3500,
  },
})
