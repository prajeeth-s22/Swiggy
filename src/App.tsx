import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { Toaster } from 'sonner'
import { Lock } from 'lucide-react'
import { AppProvider } from '@/context/AppContext'
import { AppLayout } from '@/components/layout/AppLayout'
import { Button } from '@/components/ui/primitives'
import { LandingPage } from '@/pages/LandingPage'
import { ExperiencePage } from '@/pages/ExperiencePage'
import { DiscoverPage } from '@/pages/DiscoverPage'
import { CirclesPage } from '@/pages/CirclesPage'
import { SharedCartPage } from '@/pages/SharedCartPage'
import { AiIntelligencePage } from '@/pages/AiIntelligencePage'
import { CampusInsightsPage } from '@/pages/CampusInsightsPage'
import { BusinessImpactPage } from '@/pages/BusinessImpactPage'
import { RoadmapPage } from '@/pages/RoadmapPage'
import { PresentationPage } from '@/pages/PresentationPage'
import { AboutPage } from '@/pages/AboutPage'

const DEMO_PASSCODE = import.meta.env.VITE_DEMO_PASSCODE as string | undefined

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

function PasscodeGate({ children }: { children: React.ReactNode }) {
  const [unlocked, setUnlocked] = useState(() => {
    if (!DEMO_PASSCODE) return true
    return window.sessionStorage.getItem('cc_demo_unlocked') === '1'
  })
  const [input, setInput] = useState('')
  const [error, setError] = useState('')

  if (unlocked || !DEMO_PASSCODE) return <>{children}</>

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input === DEMO_PASSCODE) {
      window.sessionStorage.setItem('cc_demo_unlocked', '1')
      setUnlocked(true)
    } else {
      setError('Incorrect preview passcode.')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFF9F2] p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-3xl border border-[#18202B]/12 bg-white p-8 shadow-xl space-y-5 text-center"
      >
        <div className="mx-auto h-12 w-12 rounded-2xl bg-[#FFF0E2] text-[#FC8019] flex items-center justify-center">
          <Lock size={22} />
        </div>
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#18202B]">Private Preview</h1>
          <p className="text-sm text-[#18202B]/65 mt-1">
            Enter the preview passcode to view Swiggy Campus Circles.
          </p>
        </div>
        <input
          type="password"
          value={input}
          onChange={(e) => {
            setInput(e.target.value)
            setError('')
          }}
          placeholder="Passcode"
          className="w-full rounded-xl border border-[#18202B]/15 px-4 py-3 text-center text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#FC8019]/30"
        />
        {error && <p className="text-xs font-semibold text-rose-600">{error}</p>}
        <Button type="submit" variant="primary" className="w-full">
          Enter Demo
        </Button>
      </form>
    </div>
  )
}

export default function App() {
  return (
    <PasscodeGate>
      <AppProvider>
        <BrowserRouter>
          <ScrollToTop />
          <AppLayout>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/discover" element={<DiscoverPage />} />
              <Route path="/circles" element={<CirclesPage />} />
              <Route path="/cart" element={<SharedCartPage />} />
              <Route path="/ai-intelligence" element={<AiIntelligencePage />} />
              <Route path="/campus-insights" element={<CampusInsightsPage />} />
              <Route path="/business-impact" element={<BusinessImpactPage />} />
              <Route path="/roadmap" element={<RoadmapPage />} />
              <Route path="/presentation" element={<PresentationPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="*" element={<LandingPage />} />
            </Routes>
          </AppLayout>
          <Toaster position="top-right" richColors closeButton />
        </BrowserRouter>
      </AppProvider>
    </PasscodeGate>
  )
}
