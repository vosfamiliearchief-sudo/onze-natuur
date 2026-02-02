import PageShell from '../components/PageShell'
import Card from '../components/Card'
import BadgePill from '../components/BadgePill'
import ProgressBar from '../components/ProgressBar'
import { getActions } from '../storage/localStorage'
import { BADGES, getEarnedBadges } from '../utils/badges'

export default function BadgesPage() {
  const completed = getActions().filter((a) => a.completedAt)
  const earned = new Set(getEarnedBadges(completed).map((b) => b.id))

  return (
    <PageShell title="Badges">
      {completed.length === 0 ? (
        <Card className="text-center py-8">
          <p className="text-2xl mb-2">🏅</p>
          <p className="text-gray-500 dark:text-gray-400">Rond taken af om badges te verdienen!</p>
        </Card>
      ) : (
        <>
          {/* Earned badges */}
          <div className="flex flex-wrap gap-2">
            {BADGES.map((b) => (
              <BadgePill key={b.id} icon={b.icon} name={b.name} earned={earned.has(b.id)} />
            ))}
          </div>

          {/* Progress per badge */}
          <div className="space-y-4">
            {BADGES.map((b) => {
              const progress = b.progress(completed)
              const isEarned = earned.has(b.id)
              return (
                <Card key={b.id}>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{b.icon}</span>
                    <div>
                      <p className="font-semibold">{b.name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{b.description}</p>
                    </div>
                    {isEarned && <span className="ml-auto text-green-500 text-xl">✓</span>}
                  </div>
                  <ProgressBar current={progress.current} target={progress.target} />
                </Card>
              )
            })}
          </div>
        </>
      )}
    </PageShell>
  )
}
