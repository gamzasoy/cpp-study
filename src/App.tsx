import { lazy, Suspense } from 'react'
import { HashRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import HomePage from './pages/HomePage'

// 에디터(Monaco)가 무거우므로 문제 화면은 필요할 때 불러온다
const ProblemPage = lazy(() => import('./pages/ProblemPage'))

export default function App() {
  return (
    <HashRouter>
      <Header />
      <Suspense fallback={<div className="page-loading">불러오는 중...</div>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/problem/:id" element={<ProblemPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Suspense>
    </HashRouter>
  )
}
