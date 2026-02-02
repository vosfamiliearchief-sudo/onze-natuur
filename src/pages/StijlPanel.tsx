import { useState } from 'react'
import PageShell from '../components/PageShell'
import Card from '../components/Card'
import Button from '../components/Button'
import { getTheme, saveTheme } from '../storage/localStorage'
import {
  type ThemeSettings,
  ACCENT_PRESETS,
  RADIUS_PRESETS,
  DENSITY_PRESETS,
  FONT_SCALE_PRESETS,
  DEFAULT_THEME,
  applyTheme,
} from '../theme/theme'

export default function StijlPanel() {
  const [theme, setTheme] = useState<ThemeSettings>(getTheme())

  function update(patch: Partial<ThemeSettings>) {
    const next = { ...theme, ...patch }
    setTheme(next)
    saveTheme(next)
    applyTheme(next)
  }

  function reset() {
    setTheme(DEFAULT_THEME)
    saveTheme(DEFAULT_THEME)
    applyTheme(DEFAULT_THEME)
  }

  return (
    <PageShell title="Stijl">
      <p className="text-sm text-[var(--color-brown)] dark:text-gray-400 bg-white/70 backdrop-blur-sm rounded-lg px-3 py-1 inline-block">
        Pas het uiterlijk aan. Wijzigingen zijn direct zichtbaar.
      </p>

      {/* Accent color */}
      <Card>
        <h3 className="font-semibold mb-3">Accentkleur</h3>
        <div className="flex gap-3 flex-wrap">
          {Object.entries(ACCENT_PRESETS).map(([key, preset]) => (
            <button
              key={key}
              onClick={() => update({ accent: key })}
              className={`w-12 h-12 rounded-full transition-transform ${
                theme.accent === key ? 'ring-4 ring-offset-2 ring-gray-400 scale-110' : 'hover:scale-105'
              }`}
              style={{ backgroundColor: preset.color }}
              title={preset.label}
            />
          ))}
        </div>
      </Card>

      {/* Corner radius */}
      <Card>
        <h3 className="font-semibold mb-3">Hoekradius</h3>
        <div className="flex gap-2">
          {Object.entries(RADIUS_PRESETS).map(([key, preset]) => (
            <button
              key={key}
              onClick={() => update({ radius: key })}
              className={`flex-1 py-3 border-2 font-medium text-sm transition-all ${
                theme.radius === key ? 'accent-border accent-bg-light accent-text' : 'border-gray-200 dark:border-gray-600'
              }`}
              style={{ borderRadius: preset.value }}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </Card>

      {/* Density */}
      <Card>
        <h3 className="font-semibold mb-3">Dichtheid</h3>
        <div className="flex gap-2">
          {Object.entries(DENSITY_PRESETS).map(([key, preset]) => (
            <button
              key={key}
              onClick={() => update({ density: key })}
              className={`flex-1 card py-3 border-2 font-medium text-sm transition-all ${
                theme.density === key ? 'accent-border accent-bg-light accent-text' : 'border-gray-200 dark:border-gray-600'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </Card>

      {/* Font scale */}
      <Card>
        <h3 className="font-semibold mb-3">Tekstgrootte</h3>
        <div className="flex gap-2">
          {Object.entries(FONT_SCALE_PRESETS).map(([key, preset]) => (
            <button
              key={key}
              onClick={() => update({ fontScale: key })}
              className={`flex-1 card py-3 border-2 font-medium text-sm transition-all ${
                theme.fontScale === key ? 'accent-border accent-bg-light accent-text' : 'border-gray-200 dark:border-gray-600'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </Card>

      {/* Dark mode */}
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold">Donkere modus</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Schakel de donkere modus in of uit</p>
          </div>
          <button
            onClick={() => update({ darkMode: !theme.darkMode })}
            className={`relative w-14 h-8 rounded-full transition-colors ${
              theme.darkMode ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
            }`}
          >
            <span
              className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow transition-transform ${
                theme.darkMode ? 'translate-x-6' : ''
              }`}
            />
          </button>
        </div>
      </Card>

      {/* Reset */}
      <Button variant="secondary" onClick={reset} className="w-full">
        Standaard herstellen
      </Button>
    </PageShell>
  )
}
