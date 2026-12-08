/**
 * 서버 없이 브라우저에서 바로 채점하는 문제 유형(코드 퍼즐, 출력 맞히기)용 도구.
 */

/** 중괄호 깊이에 맞춰 들여쓰기를 자동으로 붙인다 (4칸) */
export function autoIndent(lines: string[]): string[] {
  let depth = 0
  return lines.map((raw) => {
    const line = raw.trim()
    if (line.startsWith('}')) depth = Math.max(0, depth - 1)
    const out = ' '.repeat(depth * 4) + line
    if (line.endsWith('{')) depth++
    return out
  })
}

/** 앞뒤 공백을 무시하고 줄 순서가 정답과 같은지 비교 */
export function isPuzzleSolved(answer: string[], solution: string[]): boolean {
  return answer.length === solution.length && answer.every((line, i) => line.trim() === solution[i].trim())
}

/**
 * 처음부터 몇 번째 줄까지 맞았는지. 틀린 첫 줄을 알려 주는 데 쓴다.
 */
export function correctPrefixLength(answer: string[], solution: string[]): number {
  let i = 0
  while (i < answer.length && i < solution.length && answer[i].trim() === solution[i].trim()) i++
  return i
}

/** Fisher-Yates 셔플. 결과가 원래 순서와 같으면 다시 섞는다 (줄이 2개 이상이고 서로 다를 때) */
export function shuffle<T>(items: T[], random: () => number = Math.random, same?: (a: T[], b: T[]) => boolean): T[] {
  const eq = same ?? ((a, b) => a.every((x, i) => x === b[i]))
  const canDiffer = new Set(items.map((x) => JSON.stringify(x))).size > 1
  for (let attempt = 0; attempt < 20; attempt++) {
    const out = [...items]
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1))
      ;[out[i], out[j]] = [out[j], out[i]]
    }
    if (!canDiffer || !eq(out, items)) return out
  }
  return [...items].reverse()
}
