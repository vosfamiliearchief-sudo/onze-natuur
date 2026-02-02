import { NavLink } from 'react-router-dom'

const items = [
  { to: '/', label: 'Home', icon: '🌿' },
  { to: '/tips', label: 'Tips', icon: '🌱' },
  { to: '/actielijst', label: 'Mijn Acties', icon: '📋' },
  { to: '/badges', label: 'Badges', icon: '🏅' },
  { to: '/beloningen', label: 'Voor Jou', icon: '🌻' },
]

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 inset-x-0 bg-[var(--color-off-white)] dark:bg-[var(--color-dark-green)] border-t-[3px] border-[var(--color-green)] z-50 pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_8px_rgba(0,0,0,0.08)]">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-2 py-1 text-xs font-medium transition-colors min-w-[56px] ${
                isActive ? 'text-[var(--color-green)]' : 'text-[var(--color-brown)] dark:text-[var(--color-off-white)]/60'
              }`
            }
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
