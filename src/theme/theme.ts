export interface ThemeSettings {
  accent: string
  radius: string
  density: string
  fontScale: string
  darkMode: boolean
}

export const ACCENT_PRESETS: Record<string, { h: number; s: string; l: string; label: string; color: string }> = {
  donkergroen: { h: 100, s: '32%', l: '22%', label: 'Donkergroen', color: '#314a26' },
  groen:       { h: 74,  s: '55%', l: '35%', label: 'Groen',       color: '#778929' },
  lichtgroen:  { h: 62,  s: '68%', l: '57%', label: 'Lichtgroen',  color: '#d7dc46' },
  bruin:       { h: 28,  s: '46%', l: '25%', label: 'Bruin',       color: '#5e4323' },
  bos:        { h: 140, s: '40%', l: '30%', label: 'Bos',         color: '#2e6b45' },
  goud:        { h: 48,  s: '80%', l: '45%', label: 'Goud',        color: '#ccaa14' },
}

export const RADIUS_PRESETS: Record<string, { value: string; label: string }> = {
  soft:   { value: '6px',  label: 'Zacht' },
  medium: { value: '10px', label: 'Medium' },
  round:  { value: '20px', label: 'Rond' },
}

export const DENSITY_PRESETS: Record<string, { py: string; px: string; gap: string; label: string }> = {
  compact:  { py: '0.75rem', px: '0.75rem', gap: '0.75rem', label: 'Compact' },
  normal:   { py: '1.25rem', px: '1.25rem', gap: '1rem',    label: 'Normaal' },
  spacious: { py: '1.75rem', px: '1.5rem',  gap: '1.5rem',  label: 'Ruim' },
}

export const FONT_SCALE_PRESETS: Record<string, { value: string; label: string }> = {
  small:  { value: '0.875', label: 'Klein' },
  normal: { value: '1',     label: 'Normaal' },
  large:  { value: '1.125', label: 'Groot' },
}

export const DEFAULT_THEME: ThemeSettings = {
  accent: 'groen',
  radius: 'medium',
  density: 'normal',
  fontScale: 'normal',
  darkMode: false,
}

export function applyTheme(settings: ThemeSettings) {
  const root = document.documentElement
  const accent = ACCENT_PRESETS[settings.accent] ?? ACCENT_PRESETS.groen
  const radius = RADIUS_PRESETS[settings.radius] ?? RADIUS_PRESETS.medium
  const density = DENSITY_PRESETS[settings.density] ?? DENSITY_PRESETS.normal
  const fontScale = FONT_SCALE_PRESETS[settings.fontScale] ?? FONT_SCALE_PRESETS.normal

  root.style.setProperty('--accent-h', String(accent.h))
  root.style.setProperty('--accent-s', accent.s)
  root.style.setProperty('--accent-l', accent.l)
  root.style.setProperty('--radius', radius.value)
  root.style.setProperty('--density-py', density.py)
  root.style.setProperty('--density-px', density.px)
  root.style.setProperty('--density-gap', density.gap)
  root.style.setProperty('--font-scale', fontScale.value)

  // Also update the CSS custom properties for the accent color hex
  root.style.setProperty('--color-green', accent.color)

  if (settings.darkMode) {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
}
