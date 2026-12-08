import { create } from 'zustand'
import type { SupabaseClient } from '@supabase/supabase-js'
import { useProgress } from '../store/progress'
import { mergeProgress, pickSaved, type SavedProgress } from './merge'

/**
 * 클라우드 동기화 (Supabase).
 * VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY 가 없으면 꺼진 상태로, 앱은 예전처럼 이 기기에만 저장한다.
 * 로그인하면 서버의 진행 상황과 합친 뒤, 이후 바뀔 때마다 잠시 모아서 저장한다.
 */

export type CloudStatus = 'disabled' | 'signedOut' | 'syncing' | 'synced' | 'error'

interface CloudState {
  status: CloudStatus
  email: string | null
  lastSyncedAt: Date | null
  error: string | null
}

export const useCloud = create<CloudState>()(() => ({
  status: 'disabled',
  email: null,
  lastSyncedAt: null,
  error: null,
}))

/** 동기화에 필요한 서버 기능만 추린 것 (테스트에서 가짜로 바꿔 끼운다) */
export interface ProgressBackend {
  load(userId: string): Promise<SavedProgress | null>
  save(userId: string, data: SavedProgress): Promise<void>
}

export function supabaseBackend(client: SupabaseClient): ProgressBackend {
  return {
    async load(userId) {
      const { data, error } = await client.from('progress').select('data').eq('user_id', userId).maybeSingle()
      if (error) throw new Error(error.message)
      return (data?.data as SavedProgress | undefined) ?? null
    },
    async save(userId, progress) {
      const { error } = await client
        .from('progress')
        .upsert({ user_id: userId, data: progress, updated_at: new Date().toISOString() })
      if (error) throw new Error(error.message)
    },
  }
}

export const SAVE_DELAY_MS = 2500

/** 한 사용자의 동기화를 담당. 동시에 두 번 돌지 않고, 도중에 요청이 오면 끝난 뒤 한 번 더 돈다 */
export class Syncer {
  private running: Promise<void> | null = null
  private again = false
  private lastUploaded = ''
  private timer: ReturnType<typeof setTimeout> | null = null
  private readonly backend: ProgressBackend
  private readonly userId: string

  constructor(backend: ProgressBackend, userId: string) {
    this.backend = backend
    this.userId = userId
  }

  /** 서버에서 받아 합치고, 달라졌으면 올린다 */
  sync(): Promise<void> {
    if (this.running) {
      this.again = true
      return this.running
    }
    this.running = this.run().finally(() => {
      this.running = null
      if (this.again) {
        this.again = false
        void this.sync()
      }
    })
    return this.running
  }

  /** 로컬이 바뀌었을 때: 잠시 모았다가 동기화 */
  schedule(delay = SAVE_DELAY_MS): void {
    if (JSON.stringify(pickSaved(useProgress.getState())) === this.lastUploaded) return
    if (this.timer) clearTimeout(this.timer)
    this.timer = setTimeout(() => {
      this.timer = null
      void this.sync()
    }, delay)
  }

  stop(): void {
    if (this.timer) clearTimeout(this.timer)
    this.timer = null
  }

  private async run(): Promise<void> {
    useCloud.setState({ status: 'syncing', error: null })
    try {
      const remote = await this.backend.load(this.userId)
      const local = pickSaved(useProgress.getState())
      const merged = remote ? mergeProgress(local, remote) : local
      if (JSON.stringify(merged) !== JSON.stringify(local)) {
        useProgress.setState(merged)
        // 합친 결과로 새로 조건을 채운 배지(월드 클리어 등) 지급
        useProgress.getState().syncBadges()
      }
      const upload = pickSaved(useProgress.getState())
      const json = JSON.stringify(upload)
      if (json !== JSON.stringify(remote) && json !== this.lastUploaded) {
        await this.backend.save(this.userId, upload)
      }
      this.lastUploaded = json
      useCloud.setState({ status: 'synced', lastSyncedAt: new Date() })
    } catch (e) {
      useCloud.setState({ status: 'error', error: e instanceof Error ? e.message : String(e) })
    }
  }
}
