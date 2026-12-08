import { useEffect, useState } from 'react'

/** 0 에서 target 까지 숫자가 올라가는 애니메이션 값 */
export function useCountUp(target: number, durationMs = 900, delayMs = 0): number {
  const [value, setValue] = useState(0)
  useEffect(() => {
    let frame = 0
    let start: number | null = null
    const tick = (t: number) => {
      if (start === null) start = t
      const elapsed = t - start - delayMs
      const k = Math.min(1, Math.max(0, elapsed / durationMs))
      const eased = 1 - Math.pow(1 - k, 3) // easeOutCubic
      setValue(Math.round(target * eased))
      if (k < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, durationMs, delayMs])
  return value
}
