import { lazy, Suspense, useEffect } from 'react'
import { HashRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import BadgesPage from './pages/BadgesPage'
import { useProgress } from './store/progress'
import { initCloud } from './lib/auth'

// 에디터(Monaco)가 무거우므로 문제 화면은 필요할 때 불러온다
const ProblemPage = lazy(() => import('./pages/ProblemPage'))
const LabPage = lazy(() => import('./pages/LabPage'))
const LabScenarioPage = lazy(() => import('./pages/LabScenarioPage'))
const AccountPage = lazy(() => import('./pages/AccountPage'))

export default function App() {
  // 이전 버전에서 이미 조건을 채운 배지를 지급
  useEffect(() => useProgress.getState().syncBadges(), [])
  // 클라우드 저장이 설정된 배포라면 로그인 상태를 확인하고 동기화 시작
  useEffect(() => void initCloud(), [])

  return (
    <HashRouter>
      <Header />
      <Suspense fallback={<div className="page-loading">불러오는 중...</div>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/problem/:id" element={<ProblemPage />} />
          <Route path="/badges" element={<BadgesPage />} />
          <Route path="/lab" element={<LabPage />} />
          <Route path="/lab/:id" element={<LabScenarioPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Suspense>
    </HashRouter>
  )
}
