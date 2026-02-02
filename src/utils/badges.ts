import type { ActionItem } from '../storage/localStorage'
import { getSeasonFromDate } from './season'

export interface Badge {
  id: string
  name: string
  description: string
  icon: string
  check: (completed: ActionItem[]) => boolean
  progress: (completed: ActionItem[]) => { current: number; target: number }
}

export const BADGES: Badge[] = [
  {
    id: 'gestart',
    name: 'Gestart!',
    description: '1 taak afgerond',
    icon: '🌱',
    check: (c) => c.length >= 1,
    progress: (c) => ({ current: Math.min(c.length, 1), target: 1 }),
  },
  {
    id: 'brons',
    name: 'Brons',
    description: '3 taken afgerond',
    icon: '🥉',
    check: (c) => c.length >= 3,
    progress: (c) => ({ current: Math.min(c.length, 3), target: 3 }),
  },
  {
    id: 'zilver',
    name: 'Zilver',
    description: '7 taken afgerond',
    icon: '🥈',
    check: (c) => c.length >= 7,
    progress: (c) => ({ current: Math.min(c.length, 7), target: 7 }),
  },
  {
    id: 'goud',
    name: 'Goud',
    description: '15 taken afgerond',
    icon: '🥇',
    check: (c) => c.length >= 15,
    progress: (c) => ({ current: Math.min(c.length, 15), target: 15 }),
  },
]

export function getEarnedBadges(completed: ActionItem[]): Badge[] {
  return BADGES.filter((b) => b.check(completed))
}

export function hasAnyBadge(completed: ActionItem[]): boolean {
  return BADGES.some((b) => b.check(completed))
}

export function getNextBadge(completed: ActionItem[]): Badge | null {
  return BADGES.find((b) => !b.check(completed)) ?? null
}
