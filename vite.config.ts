import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // 정적 호스팅(GitHub Pages 등) 어느 경로에서도 동작하도록 상대 경로 사용
  base: './',
  build: {
    // Monaco 에디터 청크는 문제 화면에서만 지연 로드되므로 경고 기준을 올린다
    chunkSizeWarningLimit: 3500,
  },
})
