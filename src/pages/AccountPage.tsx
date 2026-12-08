import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { cloudEnabled, sendLoginLink, signOut, syncNow } from '../lib/auth'
import { useCloud } from '../lib/cloud'

const STATUS_TEXT = {
  disabled: '',
  signedOut: '',
  syncing: '☁️ 동기화 중...',
  synced: '✅ 저장됨',
  error: '⚠️ 동기화 실패',
} as const

export default function AccountPage() {
  const { status, email, lastSyncedAt, error } = useCloud()
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [sendError, setSendError] = useState<string | null>(null)

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSending(true)
    setSendError(null)
    try {
      await sendLoginLink(input.trim())
      setSent(true)
    } catch (err) {
      setSendError(err instanceof Error ? err.message : String(err))
    } finally {
      setSending(false)
    }
  }

  return (
    <main className="home">
      <Link to="/" className="back">
        ← 월드맵
      </Link>
      <section className="intro">
        <h1>☁️ 진행 상황 저장</h1>
        <p>로그인하면 푼 문제, XP, 배지가 서버에 저장돼서 다른 컴퓨터나 휴대폰에서도 이어서 할 수 있어요.</p>
      </section>

      <div className="account-card">
        {!cloudEnabled ? (
          <p className="muted">
            이 사이트에는 아직 클라우드 저장이 설정되지 않았어요. 진행 상황은 이 브라우저에만 저장돼요.
          </p>
        ) : email ? (
          <>
            <p>
              <strong>{email}</strong> 으로 로그인했어요.
            </p>
            <p className="account-status">
              {STATUS_TEXT[status]}
              {status === 'synced' && lastSyncedAt && (
                <span className="muted"> ({lastSyncedAt.toLocaleTimeString('ko-KR')})</span>
              )}
            </p>
            {status === 'error' && <p className="muted">{error}</p>}
            <div className="account-actions">
              <button className="btn" onClick={syncNow} disabled={status === 'syncing'}>
                🔄 지금 동기화
              </button>
              <button className="btn btn-ghost" onClick={() => void signOut()}>
                로그아웃
              </button>
            </div>
            <p className="muted">로그아웃해도 이 기기에 저장된 진행 상황은 그대로 남아 있어요.</p>
          </>
        ) : sent ? (
          <>
            <p>
              📬 <strong>{input}</strong> 으로 로그인 링크를 보냈어요.
            </p>
            <p className="muted">메일함에서 링크를 누르면 이 화면으로 돌아오면서 로그인돼요. (스팸함도 확인해 보세요)</p>
            <button className="btn btn-ghost" onClick={() => setSent(false)}>
              다른 이메일로 보내기
            </button>
          </>
        ) : (
          <form onSubmit={onSubmit} className="account-form">
            <label htmlFor="email">이메일</label>
            <div className="account-row">
              <input
                id="email"
                type="email"
                required
                placeholder="me@example.com"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                autoComplete="email"
              />
              <button className="btn btn-primary" disabled={sending}>
                {sending ? '보내는 중...' : '로그인 링크 받기'}
              </button>
            </div>
            <p className="muted">비밀번호는 필요 없어요. 메일로 온 링크를 누르면 로그인돼요.</p>
            {sendError && <p className="account-error">⚠️ {sendError}</p>}
          </form>
        )}
      </div>
    </main>
  )
}
