import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageShell from '../components/PageShell'
import Card from '../components/Card'
import Chip from '../components/Chip'
import Button from '../components/Button'
import { type Regio, type Category, ALL_CATEGORIES, getSettings, saveSettings, resetAll } from '../storage/localStorage'

const REGIOS: Regio[] = ['Noord', 'Oost', 'Zuid', 'West']

export default function Instellingen() {
  const navigate = useNavigate()
  const current = getSettings()
  const [regio, setRegio] = useState<Regio>(current?.regio ?? 'Noord')
  const [categories, setCategories] = useState<Category[]>(current?.categories ?? [])
  const [saved, setSaved] = useState(false)

  function toggleCategory(c: Category) {
    setCategories((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]))
    setSaved(false)
  }

  function save() {
    saveSettings({ regio, categories, onboarded: true })
    setSaved(true)
  }

  function handleReset() {
    if (confirm('Weet je zeker dat je alles wilt resetten? Dit verwijdert al je voortgang.')) {
      resetAll()
      navigate(0) // reload
    }
  }

  return (
    <PageShell title="Instellingen">
      <Card>
        <h2 className="font-semibold mb-3">Regio</h2>
        <div className="grid grid-cols-2 gap-2">
          {REGIOS.map((r) => (
            <button
              key={r}
              onClick={() => { setRegio(r); setSaved(false) }}
              className={`card p-3 text-center font-medium border-2 transition-all text-sm ${
                regio === r ? 'accent-border accent-bg-light accent-text' : 'border-gray-200 dark:border-gray-600'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="font-semibold mb-3">Categorieen</h2>
        <div className="flex flex-wrap gap-2">
          {ALL_CATEGORIES.map((c) => (
            <Chip key={c} label={c} active={categories.includes(c)} onClick={() => toggleCategory(c)} />
          ))}
        </div>
      </Card>

      <Button onClick={save} disabled={categories.length === 0} className="w-full">
        {saved ? 'Opgeslagen ✓' : 'Opslaan'}
      </Button>

      <hr className="border-gray-200 dark:border-gray-700" />

      <Card className="border-red-200 dark:border-red-800">
        <h2 className="font-semibold text-red-600 dark:text-red-400 mb-2">Reset alles</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
          Verwijdert alle opgeslagen gegevens: instellingen, actielijst, badges en thema.
        </p>
        <Button variant="ghost" onClick={handleReset} className="text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20">
          Alles resetten
        </Button>
      </Card>
    </PageShell>
  )
}
