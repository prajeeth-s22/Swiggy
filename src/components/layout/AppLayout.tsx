import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  ChevronDown,
  Menu,
  Play,
  Presentation,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { cn, formatINR } from '@/lib/utils'
import { BrandMark } from './BrandMark'
import { DemoModeBar } from '@/components/demo/DemoModeBar'

const PRIMARY_NAV = [
  { to: '/discover', label: 'Discover' },
  { to: '/circles', label: 'Circles' },
  { to: '/ai-intelligence', label: 'Circle AI' },
  { to: '/campus-insights', label: 'Insights' },
  { to: '/business-impact', label: 'Business Impact' },
]

const MORE_NAV = [
  { to: '/experience', label: 'Student Experience', desc: 'Interactive campus routine flow' },
  { to: '/roadmap', label: 'Execution Roadmap', desc: '6-phase pilot & risk plan' },
  { to: '/presentation', label: '5-Slide Competition Deck', desc: 'Print/PDF ready pitch deck' },
  { to: '/about', label: 'About & Team', desc: 'Editable project details & privacy' },
]

export function AppLayout({ children }: { children: React.ReactNode }) {
  const {
    activeCircle,
    cartSubtotal,
    rewardUnlocked,
    demoModeOpen,
    setDemoModeOpen,
    resetAllDemoData,
    mcpStatus,
  } = useApp()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const location = useLocation()

  const itemCount = activeCircle.cartItems.reduce((s, ci) => s + ci.quantity, 0)
  const isMoreActive = MORE_NAV.some((n) => location.pathname === n.to)

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9F2] text-[#18202B]">
      {/* Top Disclosure Bar */}
      <div className="no-print bg-[#18202B] text-white/85 text-[11px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#FC8019]" />
            <span>
              <strong>Independent Student Concept</strong> · Food for Thought 2.0 · VIT Vellore Pilot (Not officially affiliated with or endorsed by Swiggy)
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-3">
            <Link
              to="/ai-intelligence"
              className="inline-flex items-center gap-1.5 text-white/75 hover:text-white transition"
            >
              <span
                className={cn(
                  'h-1.5 w-1.5 rounded-full',
                  mcpStatus.status === 'connected'
                    ? 'bg-emerald-400'
                    : mcpStatus.status === 'demo'
                    ? 'bg-amber-400'
                    : 'bg-rose-400'
                )}
              />
              MCP: {mcpStatus.status === 'connected' ? 'Connected' : mcpStatus.status === 'demo' ? 'Demo Mode' : 'Unavailable'}
            </Link>
            <button
              onClick={resetAllDemoData}
              className="inline-flex items-center gap-1 text-white/70 hover:text-white transition cursor-pointer"
            >
              <RotateCcw size={11} />
              Reset Demo
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="no-print sticky top-0 z-40 border-b border-[#18202B]/8 bg-[#FFF9F2]/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link to="/" onClick={() => setMobileOpen(false)} className="shrink-0">
            <BrandMark />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'px-3 py-2 rounded-xl text-[13.5px] font-semibold transition-colors whitespace-nowrap',
                    isActive
                      ? 'bg-[#FC8019]/12 text-[#FC8019]'
                      : 'text-[#18202B]/75 hover:text-[#18202B] hover:bg-[#18202B]/5'
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}

            {/* More dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setMoreOpen(true)}
              onMouseLeave={() => setMoreOpen(false)}
            >
              <button
                onClick={() => setMoreOpen((v) => !v)}
                className={cn(
                  'inline-flex items-center gap-1 px-3 py-2 rounded-xl text-[13.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap',
                  isMoreActive
                    ? 'bg-[#FC8019]/12 text-[#FC8019]'
                    : 'text-[#18202B]/75 hover:text-[#18202B] hover:bg-[#18202B]/5'
                )}
              >
                Strategy &amp; Deck
                <ChevronDown size={14} className={cn('transition-transform', moreOpen && 'rotate-180')} />
              </button>

              {moreOpen && (
                <div className="absolute right-0 top-full pt-1.5 w-64">
                  <div className="rounded-2xl border border-[#18202B]/10 bg-white p-2 shadow-xl shadow-[#18202B]/10">
                    {MORE_NAV.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setMoreOpen(false)}
                        className={cn(
                          'block rounded-xl px-3 py-2.5 transition-colors',
                          location.pathname === item.to
                            ? 'bg-[#FFF0E2] text-[#FC8019]'
                            : 'hover:bg-[#FFF9F2] text-[#18202B]'
                        )}
                      >
                        <div className="text-sm font-semibold">{item.label}</div>
                        <div className="text-[11px] text-[#18202B]/60 mt-0.5">{item.desc}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setDemoModeOpen(!demoModeOpen)}
              className={cn(
                'hidden sm:inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold border transition cursor-pointer',
                demoModeOpen
                  ? 'bg-[#18202B] text-white border-[#18202B]'
                  : 'bg-white text-[#18202B] border-[#18202B]/15 hover:border-[#FC8019] hover:text-[#FC8019]'
              )}
            >
              {demoModeOpen ? <Sparkles size={13} className="text-[#FC8019]" /> : <Play size={12} />}
              Demo Tour
            </button>

            <Link
              to="/cart"
              className={cn(
                'inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold transition shadow-sm',
                rewardUnlocked
                  ? 'bg-[#168C83] text-white hover:bg-[#12736B]'
                  : 'bg-[#FC8019] text-white hover:bg-[#E06C0B]'
              )}
            >
              <ShoppingBag size={15} />
              <span className="tabular-nums">{formatINR(cartSubtotal)}</span>
              <span className="hidden sm:inline rounded-md bg-white/20 px-1.5 py-0.5 text-[10px]">
                {itemCount}
              </span>
            </Link>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center rounded-xl border border-[#18202B]/15 bg-white p-2 text-[#18202B] cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#18202B]/10 bg-white px-4 py-4 space-y-1 shadow-lg">
            {[
              { to: '/', label: 'Home' },
              { to: '/experience', label: 'Student Experience' },
              ...PRIMARY_NAV,
              { to: '/cart', label: 'Shared Cart' },
              { to: '/roadmap', label: 'Execution Roadmap' },
              { to: '/presentation', label: '5-Slide Competition Deck' },
              { to: '/about', label: 'About Project' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'block rounded-xl px-3.5 py-2.5 text-sm font-semibold',
                  location.pathname === item.to
                    ? 'bg-[#FFF0E2] text-[#FC8019]'
                    : 'text-[#18202B]/80 hover:bg-[#FFF9F2]'
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 flex gap-2">
              <button
                onClick={() => {
                  setDemoModeOpen(true)
                  setMobileOpen(false)
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#18202B] px-3 py-2.5 text-xs font-bold text-white"
              >
                <Play size={13} />
                Launch 3-Min Demo
              </button>
              <button
                onClick={() => {
                  resetAllDemoData()
                  setMobileOpen(false)
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#18202B]/15 px-3 py-2.5 text-xs font-semibold text-[#18202B]"
              >
                <RotateCcw size={13} />
                Reset
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className={cn('flex-1', demoModeOpen && 'pb-36')}>{children}</main>

      {/* Persistent Footer */}
      <footer className="no-print border-t border-[#18202B]/10 bg-[#18202B] text-white mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2 space-y-3">
              <BrandMark light />
              <p className="text-sm text-white/70 max-w-md leading-relaxed">
                Food tastes better together. An independent student product concept created for
                <strong className="text-white"> Food for Thought 2.0</strong> exploring collaborative
                group ordering, budget discovery, and shared rewards around VIT Vellore.
              </p>
              <p className="text-xs text-white/50 max-w-md">
                Disclaimer: This prototype is not officially launched, endorsed, or approved by Swiggy or VIT Vellore.
                All menus, ratings, carts, survey samples, and business projections are illustrative unless explicitly labeled as validated user entries.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white/50 mb-3">
                Product Prototype
              </h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li><Link to="/experience" className="hover:text-[#FC8019] transition">Student Experience</Link></li>
                <li><Link to="/discover" className="hover:text-[#FC8019] transition">Food Discovery</Link></li>
                <li><Link to="/circles" className="hover:text-[#FC8019] transition">Group Circles</Link></li>
                <li><Link to="/cart" className="hover:text-[#FC8019] transition">Shared Cart &amp; Drops</Link></li>
                <li><Link to="/ai-intelligence" className="hover:text-[#FC8019] transition">Circle Intelligence AI</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white/50 mb-3">
                Competition Case
              </h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li><Link to="/campus-insights" className="hover:text-[#FC8019] transition">Campus Research</Link></li>
                <li><Link to="/business-impact" className="hover:text-[#FC8019] transition">Business Impact</Link></li>
                <li><Link to="/roadmap" className="hover:text-[#FC8019] transition">Execution Roadmap</Link></li>
                <li>
                  <Link to="/presentation" className="inline-flex items-center gap-1.5 hover:text-[#FC8019] transition">
                    <Presentation size={14} /> 5-Slide Deck
                  </Link>
                </li>
                <li><Link to="/about" className="hover:text-[#FC8019] transition">About &amp; Privacy</Link></li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/50">
            <span>Swiggy Campus Circles · Independent Student Concept · VIT Vellore Pilot Blueprint</span>
            <span>Zero real payments · Zero personal data collected</span>
          </div>
        </div>
      </footer>

      {/* Judge Demo Mode Floating Bar */}
      <DemoModeBar />
    </div>
  )
}
