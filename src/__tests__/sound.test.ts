import { beforeEach, describe, expect, it, vi } from 'vitest'

// 가짜 AudioContext: 만들어진 오실레이터의 주파수와 시작 시각만 기록
const started: { freq: number; at: number }[] = []
class FakeParam {
  value = 0
  setValueAtTime() {}
  exponentialRampToValueAtTime() {}
}
class FakeNode {
  gain = new FakeParam()
  frequency = new FakeParam()
  type = ''
  connect(n: unknown) {
    return n
  }
  start(at: number) {
    started.push({ freq: this.frequency.value, at })
  }
  stop() {}
}
class FakeAudioContext {
  currentTime = 10
  state = 'running'
  destination = {}
  createGain() {
    return new FakeNode()
  }
  createOscillator() {
    return new FakeNode()
  }
  resume() {
    return Promise.resolve()
  }
}

const memoryStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} }
vi.stubGlobal('window', { AudioContext: FakeAudioContext, localStorage: memoryStorage })
vi.stubGlobal('localStorage', memoryStorage)

const { playSound, useSoundSettings, SOUNDS } = await import('../lib/sound')

describe('효과음', () => {
  beforeEach(() => {
    started.length = 0
    useSoundSettings.setState({ muted: false })
  })

  it('정해진 음들을 현재 시각 + 지연 시간에 맞춰 재생한다', () => {
    playSound('correct', 0.5)
    expect(started).toHaveLength(SOUNDS.correct.length)
    expect(started[0]).toEqual({ freq: SOUNDS.correct[0].freq, at: 10.5 })
    expect(started.at(-1)!.at).toBeCloseTo(10.5 + SOUNDS.correct.at(-1)!.at)
  })

  it('음소거면 아무 소리도 내지 않는다', () => {
    useSoundSettings.getState().toggleMuted()
    expect(useSoundSettings.getState().muted).toBe(true)
    playSound('wrong')
    playSound('badge')
    expect(started).toHaveLength(0)
  })

  it('모든 효과음은 짧다 (1초 이내)', () => {
    for (const notes of Object.values(SOUNDS)) {
      for (const n of notes) expect(n.at + n.dur).toBeLessThanOrEqual(1)
    }
  })
})
