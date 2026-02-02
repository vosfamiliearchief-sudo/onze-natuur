import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import PageShell from '../components/PageShell'
import Card from '../components/Card'
import ProgressBar from '../components/ProgressBar'
import Button from '../components/Button'
import { getActions, getSettings, addAction } from '../storage/localStorage'
import { tips } from '../data/tips'
import { getNextBadge, getEarnedBadges } from '../utils/badges'
import { getCurrentSeason } from '../utils/season'

export default function Home() {
  const actions = getActions()
  const settings = getSettings()
  const completed = actions.filter((a) => a.completedAt)
  const earnedBadges = getEarnedBadges(completed)
  const nextBadge = getNextBadge(completed)
  const season = getCurrentSeason()

  const filteredTips = useMemo(() => {
    if (!settings) return tips
    return tips.filter(
      (t) =>
        (t.regionTags.includes('All') || t.regionTags.includes(settings.regio)) &&
        t.categoryTags.some((c) => settings.categories.includes(c))
    )
  }, [settings])

  const actionTipIds = new Set(actions.map((a) => a.tipId))

  const suggested = filteredTips.filter((t) => !actionTipIds.has(t.id)).slice(0, 3)

  const quickTip = filteredTips.find(
    (t) => !actionTipIds.has(t.id) && t.difficulty === 1 && t.estimatedTime.includes('15')
  ) ?? filteredTips.find((t) => !actionTipIds.has(t.id) && t.difficulty === 1)

  return (
    <PageShell title="Onze Natuur">
      <div className="text-center py-2 bg-white/70 backdrop-blur-sm rounded-xl px-3">
        <p className="text-sm text-[var(--color-brown)] dark:text-gray-400 italic">Doe iets kleins, maak verschil.</p>
      </div>

      {/* Stats */}
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-3xl font-bold accent-text">{completed.length}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">taken afgerond</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-semibold">{earnedBadges.length} / 5</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">badges behaald</p>
          </div>
        </div>
      </Card>

      {/* Next badge */}
      {nextBadge && (
        <Card>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Volgende badge: {nextBadge.icon} {nextBadge.name}</p>
          <ProgressBar {...nextBadge.progress(completed)} />
        </Card>
      )}

      {/* Quick tip */}
      {quickTip && (
        <Card>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium accent-text uppercase tracking-wide mb-1">Vandaag &middot; {season}</p>
              <p className="font-semibold">{quickTip.title}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{quickTip.shortDescription}</p>
            </div>
            <Button size="sm" onClick={() => { addAction(quickTip.id); window.location.reload() }}>
              + Actie
            </Button>
          </div>
        </Card>
      )}

      {/* Suggested tips */}
      {suggested.length > 0 && (
        <div>
          <h2 className="font-semibold mb-2 bg-white/70 backdrop-blur-sm rounded-lg px-3 py-1 inline-block">Aanbevolen tips</h2>
          <div className="flex flex-col gap-[var(--density-gap)]">
            {suggested.map((tip) => (
              <Card key={tip.id}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium">{tip.title}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{tip.shortDescription}</p>
                    <div className="flex gap-2 mt-2 flex-wrap">
                      <span className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-full">{tip.estimatedTime}</span>
                      <span className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-full">
                        {'★'.repeat(tip.difficulty)}{'☆'.repeat(3 - tip.difficulty)}
                      </span>
                    </div>
                  </div>
                  <Button size="sm" variant="secondary" onClick={() => { addAction(tip.id); window.location.reload() }}>
                    +
                  </Button>
                </div>
              </Card>
            ))}
          </div>
          <Link to="/tips" className="block text-center mt-3">
            <Button variant="ghost" className="w-full">Alle tips bekijken</Button>
          </Link>
        </div>
      )}

      {/* Empty state */}
      {filteredTips.length === 0 && (
        <Card className="text-center py-8">
          <p className="text-lg">🌿</p>
          <p className="text-gray-500 dark:text-gray-400 mt-2">Geen tips gevonden voor je profiel. Pas je instellingen aan.</p>
          <Link to="/instellingen">
            <Button variant="secondary" className="mt-3">Instellingen</Button>
          </Link>
        </Card>
      )}
    </PageShell>
  )
}
