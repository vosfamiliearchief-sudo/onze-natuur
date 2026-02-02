import { useState, useMemo } from 'react'
import PageShell from '../components/PageShell'
import Card from '../components/Card'
import Chip from '../components/Chip'
import Button from '../components/Button'
import { tips, type Tip } from '../data/tips'
import { getSettings, getActions, addAction } from '../storage/localStorage'
import type { Season } from '../utils/season'

const SEASONS: Season[] = ['Lente', 'Zomer', 'Herfst', 'Winter']
const DIFFICULTIES = [1, 2, 3] as const

export default function Tips() {
  const settings = getSettings()
  const [search, setSearch] = useState('')
  const [seasonFilter, setSeasonFilter] = useState<Season | null>(null)
  const [difficultyFilter, setDifficultyFilter] = useState<1 | 2 | 3 | null>(null)
  const [expandedId, setExpandedId] = useState<number | null>(null)
  const [, setRefresh] = useState(0)

  const actions = getActions()
  const actionTipIds = new Set(actions.map((a) => a.tipId))

  const filtered = useMemo(() => {
    let result = tips

    // Region + category filter
    if (settings) {
      result = result.filter(
        (t) =>
          (t.regionTags.includes('All') || t.regionTags.includes(settings.regio)) &&
          t.categoryTags.some((c) => settings.categories.includes(c))
      )
    }

    // Search
    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(
        (t) => t.title.toLowerCase().includes(q) || t.shortDescription.toLowerCase().includes(q)
      )
    }

    // Season
    if (seasonFilter) {
      result = result.filter((t) => t.seasons.includes(seasonFilter))
    }

    // Difficulty
    if (difficultyFilter) {
      result = result.filter((t) => t.difficulty === difficultyFilter)
    }

    return result
  }, [settings, search, seasonFilter, difficultyFilter])

  function handleAdd(tipId: number) {
    addAction(tipId)
    setRefresh((n) => n + 1)
  }

  return (
    <PageShell title="Tips">
      {/* Search */}
      <input
        type="search"
        placeholder="Zoek tips..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="card w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-400"
      />

      {/* Filters */}
      <div className="space-y-2">
        <div className="flex gap-2 flex-wrap">
          <Chip label="Alle seizoenen" active={!seasonFilter} onClick={() => setSeasonFilter(null)} />
          {SEASONS.map((s) => (
            <Chip key={s} label={s} active={seasonFilter === s} onClick={() => setSeasonFilter(seasonFilter === s ? null : s)} />
          ))}
        </div>
        <div className="flex gap-2 flex-wrap">
          <Chip label="Alle niveaus" active={!difficultyFilter} onClick={() => setDifficultyFilter(null)} />
          {DIFFICULTIES.map((d) => (
            <Chip
              key={d}
              label={'★'.repeat(d) + '☆'.repeat(3 - d)}
              active={difficultyFilter === d}
              onClick={() => setDifficultyFilter(difficultyFilter === d ? null : d)}
            />
          ))}
        </div>
      </div>

      {/* Results */}
      <p className="text-sm text-[var(--color-brown)] dark:text-gray-400 bg-white/70 backdrop-blur-sm rounded-lg px-3 py-1 inline-block">{filtered.length} tips gevonden</p>

      {filtered.map((tip) => (
        <TipCard
          key={tip.id}
          tip={tip}
          expanded={expandedId === tip.id}
          onToggle={() => setExpandedId(expandedId === tip.id ? null : tip.id)}
          inList={actionTipIds.has(tip.id)}
          onAdd={() => handleAdd(tip.id)}
        />
      ))}

      {filtered.length === 0 && (
        <Card className="text-center py-8">
          <p className="text-gray-400 dark:text-gray-500">Geen tips gevonden. Probeer andere filters.</p>
        </Card>
      )}
    </PageShell>
  )
}

function TipCard({ tip, expanded, onToggle, inList, onAdd }: { tip: Tip; expanded: boolean; onToggle: () => void; inList: boolean; onAdd: () => void }) {
  return (
    <Card>
      <div className="flex items-start justify-between gap-3" onClick={onToggle}>
        <div className="flex-1 min-w-0">
          <p className="font-semibold">{tip.title}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{tip.shortDescription}</p>
          <div className="flex gap-2 mt-2 flex-wrap">
            <span className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-full">{tip.estimatedTime}</span>
            <span className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-full">
              {'★'.repeat(tip.difficulty)}{'☆'.repeat(3 - tip.difficulty)}
            </span>
            {tip.seasons.map((s) => (
              <span key={s} className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-full">{s}</span>
            ))}
          </div>
        </div>
      </div>

      {expanded && (
        <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
          <p className="text-sm font-medium mb-2">Stappen:</p>
          <ol className="list-decimal list-inside space-y-1 text-sm text-gray-600 dark:text-gray-400">
            {tip.steps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
          <div className="mt-3">
            {inList ? (
              <Button variant="secondary" disabled size="sm">Op actielijst ✓</Button>
            ) : (
              <Button size="sm" onClick={(e) => { e.stopPropagation(); onAdd() }}>
                Zet op actielijst
              </Button>
            )}
          </div>
        </div>
      )}
    </Card>
  )
}
