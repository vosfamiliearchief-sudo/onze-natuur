import React from 'react'
import { Link } from 'react-router-dom'

interface Props {
  title: string
  children: React.ReactNode
  actions?: React.ReactNode
}

export default function PageShell({ title, children, actions }: Props) {
  return (
    <div className="pb-24 min-h-screen">
      <header className="sticky top-0 z-40 bg-[var(--color-off-white)] dark:bg-[var(--color-dark-green)] border-b-[3px] border-[var(--color-green)] shadow-sm">
        <div className="max-w-lg mx-auto flex items-center justify-between px-5 h-14">
          <h1 className="text-lg font-bold text-[var(--color-dark-green)] dark:text-[var(--color-off-white)]">{title}</h1>
          <div className="flex items-center gap-2">
            {actions}
            <Link to="/stijl" className="text-xl" title="Stijl">🎨</Link>
            <Link to="/instellingen" className="text-xl" title="Instellingen">⚙️</Link>
          </div>
        </div>
      </header>
      <main className="max-w-lg mx-auto px-5 py-[var(--density-py)] flex flex-col gap-[var(--density-gap)]">
        {children}
      </main>
    </div>
  )
}
