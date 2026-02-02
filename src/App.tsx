import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import BottomNav from './components/BottomNav'
import PasswordGate, { isAuthenticated } from './pages/PasswordGate'
import Welcome from './pages/Welcome'
import Onboarding from './pages/Onboarding'
import Home from './pages/Home'
import Tips from './pages/Tips'
import Actielijst from './pages/Actielijst'
import BadgesPage from './pages/Badges'
import Beloningen from './pages/Beloningen'
import Instellingen from './pages/Instellingen'
import StijlPanel from './pages/StijlPanel'
import { getSettings } from './storage/localStorage'
import { getTheme } from './storage/localStorage'
import { applyTheme } from './theme/theme'

export default function App() {
  const [authed, setAuthed] = useState(() => isAuthenticated())
  const [welcomed, setWelcomed] = useState(() => sessionStorage.getItem('natuurlijk_welcomed') === 'true')
  const [onboarded, setOnboarded] = useState(() => !!getSettings()?.onboarded)

  useEffect(() => {
    applyTheme(getTheme())
  }, [])

  if (!authed) {
    return <PasswordGate onSuccess={() => setAuthed(true)} />
  }

  if (!welcomed) {
    return <Welcome onContinue={() => { sessionStorage.setItem('natuurlijk_welcomed', 'true'); setWelcomed(true) }} />
  }

  if (!onboarded) {
    return <Onboarding onComplete={() => setOnboarded(true)} />
  }

  return (
    <div className="dark:bg-gray-900 dark:text-gray-100 min-h-screen">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tips" element={<Tips />} />
        <Route path="/actielijst" element={<Actielijst />} />
        <Route path="/badges" element={<BadgesPage />} />
        <Route path="/beloningen" element={<Beloningen />} />
        <Route path="/instellingen" element={<Instellingen />} />
        <Route path="/stijl" element={<StijlPanel />} />
      </Routes>
      <BottomNav />
    </div>
  )
}
