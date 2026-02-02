import React from 'react'

interface Props {
  children: React.ReactNode
  className?: string
  onClick?: () => void
}

export default function Card({ children, className = '', onClick }: Props) {
  return (
    <div
      className={`card bg-white dark:bg-gray-800 shadow-sm border border-[var(--color-green)]/20 p-[var(--density-px)] ${onClick ? 'cursor-pointer hover:shadow-md transition-shadow' : ''} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  )
}
