import { useState } from 'react'
import Button from '../components/Button'
import Card from '../components/Card'
import Chip from '../components/Chip'
import { type Regio, type Category, ALL_CATEGORIES, saveSettings } from '../storage/localStorage'

const REGIOS: Regio[] = ['Noord', 'Oost', 'Zuid', 'West']

interface Props {
  onComplete: () => void
}

export default function Onboarding({ onComplete }: Props) {
  const [step, setStep] = useState(0)
  const [regio, setRegio] = useState<Regio | null>(null)
  const [categories, setCategories] = useState<Category[]>([])

  function toggleCategory(c: Category) {
    setCategories((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]))
  }

  function finish() {
    if (!regio || categories.length === 0) return
    saveSettings({ regio, categories, onboarded: true })
    onComplete()
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-off-white)] px-5"
      style={{ backgroundImage: "url('/bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8 bg-white/80 backdrop-blur-sm rounded-2xl py-6 px-4 shadow-sm">
          <h1 className="text-4xl font-bold text-[var(--color-dark-green)] mb-2">Onze Natuur</h1>
          <p className="text-[var(--color-brown)] text-lg italic">Doe iets kleins, maak verschil.</p>
          <div className="w-16 h-1 bg-[var(--color-green)] mx-auto mt-4 rounded-full" />
        </div>

        {step === 0 && (
          <Card className="space-y-4">
            <h2 className="text-xl font-semibold">Welkom! Wat is je regio?</h2>
            <div className="grid grid-cols-2 gap-3">
              {REGIOS.map((r) => (
                <button
                  key={r}
                  onClick={() => setRegio(r)}
                  className={`card p-4 text-center font-medium border-2 transition-all ${
                    regio === r ? 'border-[var(--color-green)] bg-[var(--color-green)]/10 text-[var(--color-dark-green)]' : 'border-[var(--color-green)]/20 hover:border-[var(--color-green)]/40'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
            <Button onClick={() => regio && setStep(1)} disabled={!regio} className="w-full">
              Volgende
            </Button>
          </Card>
        )}

        {step === 1 && (
          <Card className="space-y-4">
            <h2 className="text-xl font-semibold">Kies je categorieen</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">Selecteer alles dat van toepassing is.</p>
            <div className="flex flex-wrap gap-2">
              {ALL_CATEGORIES.map((c) => (
                <Chip key={c} label={c} active={categories.includes(c)} onClick={() => toggleCategory(c)} />
              ))}
            </div>
            <div className="flex gap-3">
              <Button variant="ghost" onClick={() => setStep(0)} className="flex-1">
                Terug
              </Button>
              <Button onClick={finish} disabled={categories.length === 0} className="flex-1">
                Start!
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
