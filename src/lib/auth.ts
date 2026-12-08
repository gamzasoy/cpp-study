import type { SupabaseClient } from '@supabase/supabase-js'
import { useProgress } from '../store/progress'
import { Syncer, supabaseBackend, useCloud } from './cloud'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

/** 이 배포에 클라우드 저장이 설정되어 있는지 */
export const cloudEnabled = Boolean(url && anonKey)

let clientPromise: Promise<SupabaseClient> | null = null

/** Supabase 라이브러리는 필요할 때만 불러온다 */
function getClient(): Promise<SupabaseClient> {
  clientPromise ??= import('@supabase/supabase-js').then(({ createClient }) =>
    createClient(url!, anonKey!, {
      // 해시 라우터(#/...)와 부딪히지 않도록, 로그인 링크는 ?code= 쿼리로 돌아오는 PKCE 방식
      auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true },
    }),
  )
  return clientPromise
}

let syncer: Syncer | null = null
let unsubscribeStore: (() => void) | null = null

function startSync(client: SupabaseClient, userId: string) {
  stopSync()
  syncer = new Syncer(supabaseBackend(client), userId)
  void syncer.sync()
  unsubscribeStore = useProgress.subscribe(() => syncer?.schedule())
}

function stopSync() {
  syncer?.stop()
  syncer = null
  unsubscribeStore?.()
  unsubscribeStore = null
}

/** 앱 시작 시 한 번 호출 */
export async function initCloud(): Promise<void> {
  if (!cloudEnabled) return
  useCloud.setState({ status: 'signedOut' })
  const client = await getClient()

  let currentUser: string | null = null
  client.auth.onAuthStateChange((_event, session) => {
    const user = session?.user ?? null
    useCloud.setState({ email: user?.email ?? null })
    if (user && user.id !== currentUser) {
      currentUser = user.id
      // 콜백 안에서 바로 Supabase 를 부르면 멈출 수 있어서 다음 틱으로 미룬다
      setTimeout(() => startSync(client, user.id), 0)
    } else if (!user) {
      currentUser = null
      stopSync()
      useCloud.setState({ status: 'signedOut', lastSyncedAt: null, error: null })
    }
  })

  // 로그인 링크로 돌아온 경우 ?code= 를 주소창에서 지운다
  if (new URLSearchParams(window.location.search).has('code')) {
    await client.auth.getSession()
    window.history.replaceState(null, '', window.location.pathname + window.location.hash)
  }

  // 다른 기기에서 공부하고 돌아왔을 수 있으니 창으로 돌아올 때 다시 맞춘다
  window.addEventListener('focus', () => void syncer?.sync())
}

/** 이메일로 로그인 링크 보내기 */
export async function sendLoginLink(email: string): Promise<void> {
  const client = await getClient()
  const { error } = await client.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: window.location.origin + window.location.pathname },
  })
  if (error) throw new Error(error.message)
}

export async function signOut(): Promise<void> {
  const client = await getClient()
  await client.auth.signOut()
}

export function syncNow(): void {
  void syncer?.sync()
}
