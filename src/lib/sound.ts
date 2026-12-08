import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/**
 * 효과음. 음원 파일 없이 Web Audio API 로 바로 합성한다.
 * 브라우저는 사용자가 클릭한 뒤에만 소리를 낼 수 있게 하는데,
 * 효과음은 모두 클릭(제출, 선택)에 대한 반응이라 문제없다.
 */

interface SoundSettings {
  muted: boolean
  toggleMuted: () => void
}

export const useSoundSettings = create<SoundSettings>()(
  persist((set) => ({ muted: false, toggleMuted: () => set((s) => ({ muted: !s.muted })) }), {
    name: 'cpp-quest-settings',
  }),
)

/** 한 음: 주파수(Hz), 시작 시각과 길이(초) */
export interface Note {
  freq: number
  at: number
  dur: number
  type?: OscillatorType
  volume?: number
}

export type SoundName = 'correct' | 'wrong' | 'levelUp' | 'badge' | 'tap'

// 음 높이 (Hz)
const C5 = 523.25
const E5 = 659.25
const G5 = 783.99
const C6 = 1046.5
const E6 = 1318.51
const G6 = 1567.98
const C7 = 2093.0

export const SOUNDS: Record<SoundName, Note[]> = {
  // 도-미-솔-도 올라가는 짧은 팡파르
  correct: [
    { freq: C5, at: 0, dur: 0.12 },
    { freq: E5, at: 0.08, dur: 0.12 },
    { freq: G5, at: 0.16, dur: 0.12 },
    { freq: C6, at: 0.24, dur: 0.35 },
  ],
  // 낮게 두 번 "뿡뿡" — 부드러운 삼각파로 너무 날카롭지 않게
  wrong: [
    { freq: 220, at: 0, dur: 0.14, type: 'triangle', volume: 0.5 },
    { freq: 175, at: 0.15, dur: 0.25, type: 'triangle', volume: 0.5 },
  ],
  // 빠른 상승 아르페지오 + 화음
  levelUp: [
    { freq: G5, at: 0, dur: 0.1 },
    { freq: C6, at: 0.07, dur: 0.1 },
    { freq: E6, at: 0.14, dur: 0.1 },
    { freq: G6, at: 0.21, dur: 0.45 },
    { freq: C6, at: 0.21, dur: 0.45, volume: 0.5 },
  ],
  // 반짝! 높은 두 음
  badge: [
    { freq: E6, at: 0, dur: 0.12, volume: 0.6 },
    { freq: C7, at: 0.09, dur: 0.3, volume: 0.6 },
  ],
  // 퍼즐 조각을 놓을 때 아주 짧은 톡
  tap: [{ freq: 880, at: 0, dur: 0.05, type: 'sine', volume: 0.35 }],
}

let ctx: AudioContext | null = null

function audio(): AudioContext | null {
  if (ctx) return ctx
  const Ctor = typeof window === 'undefined' ? undefined : window.AudioContext
  if (!Ctor) return null
  ctx = new Ctor()
  return ctx
}

/** 효과음 재생. delay 초 뒤에 시작 (축하 창 애니메이션에 맞출 때) */
export function playSound(name: SoundName, delay = 0): void {
  if (useSoundSettings.getState().muted) return
  const ac = audio()
  if (!ac) return
  if (ac.state === 'suspended') void ac.resume()
  const master = ac.createGain()
  master.gain.value = 0.12
  master.connect(ac.destination)
  const start = ac.currentTime + delay
  for (const n of SOUNDS[name]) {
    const osc = ac.createOscillator()
    const gain = ac.createGain()
    osc.type = n.type ?? 'square'
    osc.frequency.value = n.freq
    const t0 = start + n.at
    const peak = n.volume ?? 1
    // 짧은 어택과 지수 감쇠로 "딸깍" 잡음 없이
    gain.gain.setValueAtTime(0.0001, t0)
    gain.gain.exponentialRampToValueAtTime(peak, t0 + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + n.dur)
    osc.connect(gain).connect(master)
    osc.start(t0)
    osc.stop(t0 + n.dur + 0.02)
  }
}
