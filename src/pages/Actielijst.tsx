import { useState } from 'react'
import PageShell from '../components/PageShell'
import Card from '../components/Card'
import Chip from '../components/Chip'
import { getActions, toggleComplete, updateNotes, removeAction, type ActionItem } from '../storage/localStorage'
import { tips } from '../data/tips'

type SortMode = 'nieuw' | 'tijd' | 'moeilijkheid'

export default function Actielijst() {
  const [sort, setSort] = useState<SortMode>('nieuw')
  const [, setRefresh] = useState(0)
  const bump = () => setRefresh((n) => n + 1)

  const actions = getActions()
  const pending = actions.filter((a) => !a.completedAt)
  const completed = actions.filter((a) => a.completedAt)

  const tipMap = new Map(tips.map((t) => [t.id, t]))

  function sorted(items: ActionItem[]) {
    const copy = [...items]
    switch (sort) {
      case 'nieuw':
        return copy.sort((a, b) => new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime())
      case 'tijd': {
        const timeVal = (s: string) => {
          const n = parseInt(s) || 0
          if (s.includes('uur')) return n * 60
          return n
        }
        return copy.sort((a, b) => timeVal(tipMap.get(a.tipId)?.estimatedTime ?? '0') - timeVal(tipMap.get(b.tipId)?.estimatedTime ?? '0'))
      }
      case 'moeilijkheid':
        return copy.sort((a, b) => (tipMap.get(a.tipId)?.difficulty ?? 0) - (tipMap.get(b.tipId)?.difficulty ?? 0))
    }
  }

  return (
    <PageShell title="Mijn Actielijst">
      {actions.length === 0 ? (
        <Card className="text-center py-8">
          <p className="text-2xl mb-2">📋</p>
          <p className="text-gray-500 dark:text-gray-400">Je actielijst is leeg.</p>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Voeg tips toe vanuit de Tips pagina.</p>
        </Card>
      ) : (
        <>
          {/* Sort */}
          <div className="flex gap-2 flex-wrap">
            <Chip label="Nieuw" active={sort === 'nieuw'} onClick={() => setSort('nieuw')} />
            <Chip label="Tijd" active={sort === 'tijd'} onClick={() => setSort('tijd')} />
            <Chip label="Moeilijkheid" active={sort === 'moeilijkheid'} onClick={() => setSort('moeilijkheid')} />
          </div>

          {/* Pending */}
          <div>
            <h2 className="font-semibold text-sm text-[var(--color-brown)] dark:text-gray-400 uppercase tracking-wide mb-2 bg-white/70 backdrop-blur-sm rounded-lg px-3 py-1 inline-block">
              Te doen ({pending.length})
            </h2>
            {sorted(pending).map((item) => (
              <ActionCard key={item.tipId} item={item} tip={tipMap.get(item.tipId)} onUpdate={bump} />
            ))}
            {pending.length === 0 && (
              <p className="text-sm text-[var(--color-brown)] dark:text-gray-500 py-2 bg-white/70 backdrop-blur-sm rounded-lg px-3 inline-block">Alles afgerond! 🎉</p>
            )}
          </div>

          {/* Completed */}
          {completed.length > 0 && (
            <details className="group">
              <summary className="font-semibold text-sm text-[var(--color-brown)] dark:text-gray-400 uppercase tracking-wide cursor-pointer bg-white/70 backdrop-blur-sm rounded-lg px-3 py-1 inline-block">
                Afgerond ({completed.length})
              </summary>
              <div className="mt-2 space-y-2 opacity-75">
                {sorted(completed).map((item) => (
                  <ActionCard key={item.tipId} item={item} tip={tipMap.get(item.tipId)} onUpdate={bump} />
                ))}
              </div>
            </details>
          )}
        </>
      )}
    </PageShell>
  )
}

function ActionCard({ item, tip, onUpdate }: { item: ActionItem; tip: ReturnType<typeof tips.find>; onUpdate: () => void }) {
  const [showNotes, setShowNotes] = useState(false)

  if (!tip) return null

  return (
    <Card className="mb-2">
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={!!item.completedAt}
          onChange={() => { toggleComplete(item.tipId); onUpdate() }}
          className="mt-1 w-5 h-5 accent-green-600 rounded"
        />
        <div className="flex-1 min-w-0">
          <p className={`font-medium ${item.completedAt ? 'line-through text-gray-400' : ''}`}>{tip.title}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">{tip.shortDescription}</p>
          <div className="flex gap-2 mt-1 flex-wrap">
            <span className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-full">{tip.estimatedTime}</span>
            <span className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-full">
              {'★'.repeat(tip.difficulty)}
            </span>
          </div>

          <div className="flex gap-2 mt-2">
            <button onClick={() => setShowNotes(!showNotes)} className="text-xs accent-text hover:underline">
              {showNotes ? 'Notitie verbergen' : item.notes ? 'Notitie bewerken' : 'Notitie toevoegen'}
            </button>
            <button onClick={() => { removeAction(item.tipId); onUpdate() }} className="text-xs text-red-500 hover:underline">
              Verwijderen
            </button>
          </div>

          {showNotes && (
            <textarea
              value={item.notes}
              onChange={(e) => { updateNotes(item.tipId, e.target.value); onUpdate() }}
              placeholder="Notitie..."
              className="mt-2 w-full card border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 p-2 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-green-400"
              rows={2}
            />
          )}
        </div>
      </div>
    </Card>
  )
}
