import { useState } from 'react'
import Button from '../components/Button'

const PASSCODE = 'SDG15NBNOnzeNatuur!'
const STORAGE_KEY = 'natuurlijk_auth'

export function isAuthenticated(): boolean {
  return sessionStorage.getItem(STORAGE_KEY) === 'true'
}

export function setAuthenticated() {
  sessionStorage.setItem(STORAGE_KEY, 'true')
}

interface Props {
  onSuccess: () => void
}

export default function PasswordGate({ onSuccess }: Props) {
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (value === PASSCODE) {
      setAuthenticated()
      onSuccess()
    } else {
      setError(true)
      setValue('')
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-5"
      style={{
        backgroundImage: "url('/bg.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="w-full max-w-sm relative z-10">
        <div className="text-center mb-8 bg-white/80 backdrop-blur-sm rounded-2xl py-6 px-4 shadow-sm">
          <h1 className="text-4xl font-bold text-[var(--color-dark-green)] mb-2">Onze Natuur</h1>
          <p className="text-[var(--color-brown)] italic">Doe iets kleins, maak verschil.</p>
          <div className="w-16 h-1 bg-[var(--color-green)] mx-auto mt-4 rounded-full" />
        </div>

        <form onSubmit={handleSubmit} className="card bg-white shadow-md border border-[var(--color-green)]/20 p-6 space-y-4">
          <label htmlFor="password" className="block text-sm font-medium text-[var(--color-dark-green)]">
            Voer het wachtwoord in om verder te gaan
          </label>
          <input
            id="password"
            type="password"
            value={value}
            onChange={(e) => { setValue(e.target.value); setError(false) }}
            placeholder="Wachtwoord"
            autoFocus
            className="card w-full px-4 py-3 border-2 border-[var(--color-green)]/20 focus:border-[var(--color-green)] focus:outline-none text-[var(--color-dark-green)]"
          />
          {error && (
            <p className="text-sm text-red-600">Onjuist wachtwoord. Probeer het opnieuw.</p>
          )}
          <Button type="submit" className="w-full" disabled={!value.trim()}>
            Openen
          </Button>
        </form>
      </div>
    </div>
  )
}
