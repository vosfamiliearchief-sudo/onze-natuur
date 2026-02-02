import type { ThemeSettings } from '../theme/theme'
import { DEFAULT_THEME } from '../theme/theme'

export type Regio = 'Noord' | 'Oost' | 'Zuid' | 'West'

export const ALL_CATEGORIES = [
  'Balkon',
  'Kleine tuin',
  'Grote tuin',
  'Schaduwrijke tuin',
  'Zonnige tuin',
  'Tegeltuin',
  'Bedrijfsterrein',
] as const

export type Category = (typeof ALL_CATEGORIES)[number]

export interface UserSettings {
  regio: Regio
  categories: Category[]
  onboarded: boolean
}

export interface ActionItem {
  tipId: number
  addedAt: string
  completedAt?: string
  notes: string
}

const KEYS = {
  settings: 'natuurlijk_settings',
  actions: 'natuurlijk_actions',
  theme: 'natuurlijk_theme',
} as const

function read<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function write<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value))
}

// --- Settings ---
export function getSettings(): UserSettings | null {
  return read<UserSettings>(KEYS.settings)
}

export function saveSettings(s: UserSettings) {
  write(KEYS.settings, s)
}

// --- Action list ---
export function getActions(): ActionItem[] {
  return read<ActionItem[]>(KEYS.actions) ?? []
}

export function saveActions(items: ActionItem[]) {
  write(KEYS.actions, items)
}

export function addAction(tipId: number) {
  const items = getActions()
  if (items.some((a) => a.tipId === tipId)) return
  items.push({ tipId, addedAt: new Date().toISOString(), notes: '' })
  saveActions(items)
}

export function toggleComplete(tipId: number) {
  const items = getActions()
  const item = items.find((a) => a.tipId === tipId)
  if (!item) return
  item.completedAt = item.completedAt ? undefined : new Date().toISOString()
  saveActions(items)
}

export function updateNotes(tipId: number, notes: string) {
  const items = getActions()
  const item = items.find((a) => a.tipId === tipId)
  if (!item) return
  item.notes = notes
  saveActions(items)
}

export function removeAction(tipId: number) {
  saveActions(getActions().filter((a) => a.tipId !== tipId))
}

// --- Theme ---
export function getTheme(): ThemeSettings {
  return read<ThemeSettings>(KEYS.theme) ?? DEFAULT_THEME
}

export function saveTheme(t: ThemeSettings) {
  write(KEYS.theme, t)
}

// --- Reset ---
export function resetAll() {
  localStorage.removeItem(KEYS.settings)
  localStorage.removeItem(KEYS.actions)
  localStorage.removeItem(KEYS.theme)
}
