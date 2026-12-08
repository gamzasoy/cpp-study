import { chapters } from '../content'
import { levelFromXp } from './level'
import { memoryScenarios } from '../content/memoryScenarios'

/** 배지 조건 판정에 필요한 진행 상황 요약 */
export interface BadgeContext {
  xp: number
  streak: number
  problems: Record<string, { completed: boolean; hintsUsed: number; attempts?: number }>
  /** 완료한 메모리 실험 (이전 버전 저장 데이터에는 없을 수 있음) */
  labs?: Record<string, unknown>
}

export interface Badge {
  id: string
  emoji: string
  name: string
  description: string
  earned: (ctx: BadgeContext) => boolean
}

const solved = (ctx: BadgeContext) => Object.values(ctx.problems).filter((p) => p.completed)

function chapterClear(chapterId: number): (ctx: BadgeContext) => boolean {
  return (ctx) => {
    const chapter = chapters.find((c) => c.id === chapterId)
    return Boolean(chapter && chapter.problems.every((p) => ctx.problems[p.id]?.completed))
  }
}

export const BADGES: Badge[] = [
  {
    id: 'first-step',
    emoji: '👣',
    name: '첫걸음',
    description: '첫 번째 문제를 해결했어요',
    earned: (ctx) => solved(ctx).length >= 1,
  },
  {
    id: 'one-shot',
    emoji: '🎯',
    name: '원샷 원킬',
    description: '한 번의 제출로 정답을 맞혔어요',
    earned: (ctx) => solved(ctx).some((p) => p.attempts === 1),
  },
  {
    id: 'self-made',
    emoji: '🧠',
    name: '스스로 해냈다',
    description: '힌트 없이 문제를 해결했어요',
    earned: (ctx) => solved(ctx).some((p) => p.hintsUsed === 0),
  },
  {
    id: 'never-give-up',
    emoji: '💪',
    name: '포기를 모르는 자',
    description: '5번 이상 도전한 끝에 문제를 해결했어요',
    earned: (ctx) => solved(ctx).some((p) => (p.attempts ?? 0) >= 5),
  },
  {
    id: 'no-hint-5',
    emoji: '🦉',
    name: '지혜로운 올빼미',
    description: '힌트 없이 5문제를 해결했어요',
    earned: (ctx) => solved(ctx).filter((p) => p.hintsUsed === 0).length >= 5,
  },
  {
    id: 'world-1',
    emoji: '🏡',
    name: '기초 마을 졸업',
    description: '월드 1을 모두 클리어했어요',
    earned: chapterClear(1),
  },
  {
    id: 'world-2',
    emoji: '🌲',
    name: '숲의 길잡이',
    description: '월드 2를 모두 클리어했어요',
    earned: chapterClear(2),
  },
  {
    id: 'world-3',
    emoji: '🌀',
    name: '동굴 탐험가',
    description: '월드 3을 모두 클리어했어요',
    earned: chapterClear(3),
  },
  {
    id: 'world-4',
    emoji: '🗼',
    name: '탑의 정복자',
    description: '월드 4를 모두 클리어했어요',
    earned: chapterClear(4),
  },
  {
    id: 'world-5',
    emoji: '⚓',
    name: '항구의 선장',
    description: '월드 5를 모두 클리어했어요',
    earned: chapterClear(5),
  },
  {
    id: 'world-6',
    emoji: '🗝️',
    name: '미궁 탈출',
    description: '월드 6을 모두 클리어했어요',
    earned: chapterClear(6),
  },
  {
    id: 'world-7',
    emoji: '🏰',
    name: '성의 주인',
    description: '월드 7을 모두 클리어했어요',
    earned: chapterClear(7),
  },
  {
    id: 'world-8',
    emoji: '👑',
    name: '왕국의 계승자',
    description: '월드 8을 모두 클리어했어요',
    earned: chapterClear(8),
  },
  {
    id: 'world-9',
    emoji: '🛒',
    name: '시장의 거상',
    description: '월드 9를 모두 클리어했어요',
    earned: chapterClear(9),
  },
  {
    id: 'world-10',
    emoji: '⛩️',
    name: '신전의 수호자',
    description: '월드 10을 모두 클리어했어요',
    earned: chapterClear(10),
  },
  {
    id: 'legend',
    emoji: '🐉',
    name: '전설의 C++ 용사',
    description: '모든 월드의 모든 스테이지를 클리어했어요',
    earned: (ctx) => chapters.every((c) => c.problems.every((p) => ctx.problems[p.id]?.completed)),
  },
  {
    id: 'lab-first',
    emoji: '🔬',
    name: '첫 실험',
    description: '메모리 실험실에서 실험 하나를 끝까지 마쳤어요',
    earned: (ctx) => Object.keys(ctx.labs ?? {}).length >= 1,
  },
  {
    id: 'lab-all',
    emoji: '🧭',
    name: '메모리 탐험가',
    description: '메모리 실험실의 모든 실험을 마쳤어요',
    earned: (ctx) => memoryScenarios.every((m) => m.id in (ctx.labs ?? {})),
  },
  {
    id: 'streak-3',
    emoji: '🔥',
    name: '불붙었다',
    description: '3일 연속으로 공부했어요',
    earned: (ctx) => ctx.streak >= 3,
  },
  {
    id: 'streak-7',
    emoji: '☄️',
    name: '일주일 개근',
    description: '7일 연속으로 공부했어요',
    earned: (ctx) => ctx.streak >= 7,
  },
  {
    id: 'level-3',
    emoji: '🥉',
    name: '견습 코더',
    description: '레벨 3에 도달했어요',
    earned: (ctx) => levelFromXp(ctx.xp).level >= 3,
  },
  {
    id: 'level-5',
    emoji: '🥈',
    name: '숙련 코더',
    description: '레벨 5에 도달했어요',
    earned: (ctx) => levelFromXp(ctx.xp).level >= 5,
  },
]

export const badgeById = (id: string): Badge | undefined => BADGES.find((b) => b.id === id)

/** 조건을 만족했지만 아직 갖고 있지 않은 배지 id 목록 */
export function newlyEarnedBadges(ctx: BadgeContext, owned: Record<string, unknown>): string[] {
  return BADGES.filter((b) => !(b.id in owned) && b.earned(ctx)).map((b) => b.id)
}
