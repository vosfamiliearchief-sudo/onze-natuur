import PageShell from '../components/PageShell'
import Card from '../components/Card'
import { getActions, getSettings } from '../storage/localStorage'
import { hasAnyBadge, getEarnedBadges } from '../utils/badges'

const REGION_INFO: Record<string, { mix: string; description: string; locations: string[] }> = {
  Noord: {
    mix: 'Noord-mix (klei/veen)',
    description: 'Geschikt voor het koelere, nattere klimaat van Noord-Nederland. Bevat soorten voor klei- en veengrond, zoals dotterbloem, echte koekoeksbloem en pinksterbloem.',
    locations: ['Natuurbegraafplaats Landgoed Kardinge (Groningen)'],
  },
  Oost: {
    mix: 'Oost-mix (zand/bosrand)',
    description: 'Afgestemd op de drogere zandgronden en bosranden van Oost-Nederland. Bevat soorten als wilde marjolein, gewone agrimonie en boshyacint.',
    locations: ['Natuurbegraafplaats Landgoed Christinalust (Enschede)', 'Natuurbegraafplaats Heidepol (Arnhem)'],
  },
  Zuid: {
    mix: 'Zuid-mix (kalk/lemig)',
    description: 'Voor het warmere klimaat en kalk- of lemige grond van Zuid-Nederland. Bloemrijk grasland-soorten zoals margriet, klaversoorten en veldsalie.',
    locations: ['Natuurbegraafplaats Maashorst (Schaijk)', 'Natuurbegraafplaats Schoorsveld (Eindhoven)', 'Natuurbegraafplaats Huis ter Heide (Tilburg)'],
  },
  West: {
    mix: 'West-mix (duin/klei/kust)',
    description: 'Aangepast aan de kustinvloed, duingrond en natte polders van West-Nederland. Bevat soorten als zeekraal-aanvullers, rolklaver en echte valeriaan.',
    locations: ['Natuurbegraafplaats Staelduinen (Rotterdam)'],
  },
}

export default function Beloningen() {
  const completed = getActions().filter((a) => a.completedAt)
  const unlocked = hasAnyBadge(completed)
  const earned = getEarnedBadges(completed)
  const settings = getSettings()
  const regio = settings?.regio ?? 'Noord'
  const info = REGION_INFO[regio]

  return (
    <PageShell title="Beloningen">
      {!unlocked ? (
        <Card className="text-center py-8">
          <p className="text-3xl mb-3">🎁</p>
          <p className="font-semibold text-lg">Verdien je eerste badge</p>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Rond minimaal 1 taak af om je beloning te ontgrendelen.
          </p>
        </Card>
      ) : (
        <>
          <Card className="border-2 accent-border">
            <div className="text-center">
              <p className="text-3xl mb-2">🌻</p>
              <h2 className="text-xl font-bold">Gratis inheemse zaden!</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Regio-specifiek zadenmengsel</p>
            </div>
          </Card>

          {/* Region seed info */}
          <Card>
            <h3 className="font-semibold mb-2">Jouw mengsel: {info.mix}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">{info.description}</p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-3 italic">
              Regionale inheemse mengsels (bijv. Cruydt-Hoeck).
            </p>
          </Card>

          {/* Pickup instructions */}
          <Card>
            <h3 className="font-semibold mb-3">Zo haal je je zaden op</h3>
            <ol className="space-y-3 text-sm">
              <li className="flex gap-3">
                <span className="accent-bg text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">1</span>
                <span>Laat je badge zien in de app</span>
              </li>
              <li className="flex gap-3">
                <span className="accent-bg text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">2</span>
                <span>Afhalen op een natuurbegraafplaats bij jou in de buurt</span>
              </li>
            </ol>
          </Card>

          {/* Pickup locations */}
          <Card>
            <h3 className="font-semibold mb-3">Ophaallocatie{info.locations.length > 1 ? 's' : ''} in {regio}</h3>
            <ul className="space-y-2 text-sm">
              {info.locations.map((loc, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[var(--color-green)] mt-0.5">📍</span>
                  <span>{loc}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Earned badges summary */}
          <Card>
            <h3 className="font-semibold mb-2">Je behaalde badges</h3>
            <div className="flex flex-wrap gap-2">
              {earned.map((b) => (
                <span key={b.id} className="text-sm accent-bg-light accent-text px-3 py-1 card">
                  {b.icon} {b.name}
                </span>
              ))}
            </div>
          </Card>
        </>
      )}
    </PageShell>
  )
}
