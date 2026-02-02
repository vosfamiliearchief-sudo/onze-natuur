import React from 'react'

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md'
}

export default function Button({ variant = 'primary', size = 'md', className = '', children, ...rest }: Props) {
  const base = 'btn font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--color-green)] inline-flex items-center justify-center gap-2'
  const variants: Record<string, string> = {
    primary: 'bg-[var(--color-green)] text-white hover:opacity-90',
    secondary: 'bg-white dark:bg-[var(--color-dark-green)] border-2 border-[var(--color-green)] text-[var(--color-green)] hover:bg-[var(--color-green)]/5',
    ghost: 'bg-white/70 backdrop-blur-sm text-[var(--color-green)] hover:bg-white/90',
  }
  const sizes: Record<string, string> = {
    sm: 'text-sm px-3 py-1.5',
    md: 'text-base px-5 py-2.5',
  }
  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...rest}>
      {children}
    </button>
  )
}
