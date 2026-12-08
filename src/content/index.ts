import type { Chapter, Problem } from '../types'
import chapter01 from './chapter01'
import chapter02 from './chapter02'
import chapter03 from './chapter03'
import chapter04 from './chapter04'
import chapter05 from './chapter05'
import chapter06 from './chapter06'
import chapter07 from './chapter07'
import chapter08 from './chapter08'
import chapter09 from './chapter09'
import chapter10 from './chapter10'

export const chapters: Chapter[] = [
  chapter01, chapter02, chapter03, chapter04, chapter05, chapter06,
  chapter07, chapter08, chapter09, chapter10,
]

/** 학습 순서대로 펼친 전체 문제 목록 */
export const allProblems: Problem[] = chapters.flatMap((c) => c.problems)

export function findProblem(id: string): { chapter: Chapter; problem: Problem; index: number } | null {
  for (const chapter of chapters) {
    const index = chapter.problems.findIndex((p) => p.id === id)
    if (index >= 0) return { chapter, problem: chapter.problems[index], index }
  }
  return null
}

/**
 * 바로 앞 문제를 풀었으면 해금. 첫 문제와 이미 푼 문제는 항상 열려 있음
 * (새 문제가 중간에 추가돼도 이미 푼 스테이지가 잠기지 않도록)
 */
export function isUnlocked(problemId: string, isCompleted: (id: string) => boolean): boolean {
  const i = allProblems.findIndex((p) => p.id === problemId)
  if (i < 0) return false
  return i === 0 || isCompleted(problemId) || isCompleted(allProblems[i - 1].id)
}

export function nextProblem(problemId: string): Problem | null {
  const i = allProblems.findIndex((p) => p.id === problemId)
  return i >= 0 && i + 1 < allProblems.length ? allProblems[i + 1] : null
}
