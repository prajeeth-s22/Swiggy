import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Clock,
  Gift,
  MapPin,
  MessageSquare,
  Play,
  ReceiptIndianRupee,
  ShoppingBag,
  Sparkles,
  Store,
  TrendingUp,
  Users,
  UtensilsCrossed,
  Wallet,
} from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { formatINR } from '@/lib/utils'
import { Button, Card, ProvenanceBadge } from '@/components/ui/primitives'
import { FoodImage } from '@/components/ui/FoodImage'

const HYPOTHESES = [
  {
    num: '01',
    title: 'Fragmented solo ordering',
    desc: 'Students often order individually even when sitting in the same hostel corridor or study room.',
    icon: Users,
  },
  {
    num: '02',
    title: 'Delivery fees & MOV friction',
    desc: 'Small meals under ₹150 feel disproportionately expensive once delivery fees and minimum order values apply.',
    icon: ReceiptIndianRupee,
  },
  {
    num: '03',
    title: 'Affordable discovery effort',
    desc: 'Finding reliable, pocket-friendly Veg and Non-Veg combos quickly requires too much scrolling.',
    icon: Wallet,
  },
  {
    num: '04',
    title: 'Messy WhatsApp coordination',
    desc: 'Group orders are manually stitched together via chat lists, screenshots, and post-delivery UPI follow-ups.',
    icon: MessageSquare,
  },
  {
    num: '05',
    title: 'No combined preference AI',
    desc: 'Recommendations optimize for one diner rather than mixed Veg/Non-Veg circles sharing one budget.',
    icon: Bot,
  },
  {
    num: '06',
    title: 'Occasion spikes lack structure',
    desc: 'Exam nights, hostel hangouts, and club sprints need scheduled batching and clear member attribution.',
    icon: Clock,
  },
]

export function LandingPage() {
  const { activeCircle, cartSubtotal, amountToThreshold, progressPct, rewardUnlocked, setDemoModeOpen, setDemoStep } = useApp()
  const navigate = useNavigate()

  const startDemoTour = () => {
    setDemoStep(1)
    setDemoModeOpen(true)
  }

  return (
    <div className="overflow-x-clip">
      {/* HERO SECTION */}
      <section className="relative border-b border-[#18202B]/8 bg-campus-grid">
        <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#FC8019]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-[#168C83]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 md:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="flex flex-wrap items-center gap-2">
                <ProvenanceBadge type="simulated" label="Food for Thought 2.0 Concept" />
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#18202B]/10 px-3 py-1 text-xs font-semibold text-[#18202B]/80">
                  <MapPin size={12} className="text-[#168C83]" />
                  VIT Vellore Pilot Blueprint
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[60px] font-extrabold tracking-tight text-[#18202B] leading-[1.05]">
                Food tastes better{' '}
                <span className="text-[#FC8019] relative inline-block">
                  together.
                  <span className="absolute -bottom-1 left-0 right-0 h-2 bg-[#FC8019]/18 rounded-full -z-10" />
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#18202B]/72 max-w-xl leading-relaxed">
                Discover affordable meals, bring your friends together and unlock better food
                experiences across your campus. Built to turn individual food orders into
                collaborative campus food experiences.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button size="lg" variant="primary" onClick={() => navigate('/circles')}>
                  Explore Campus Circles
                  <ArrowRight size={17} />
                </Button>
                <Button size="lg" variant="outline" onClick={startDemoTour}>
                  <Play size={15} />
                  See How It Works
                </Button>
              </div>

              {/* Compact Trust / Integrity Strip */}
              <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#18202B]/65">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#168C83]" />
                  Zero-auth interactive demo
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#168C83]" />
                  Explainable local AI engine
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#168C83]" />
                  Honest data provenance
                </span>
              </div>
            </motion.div>

            {/* Right: Live Interactive Product Preview Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-3xl border border-[#18202B]/10 bg-white p-5 sm:p-6 shadow-[0_24px_60px_rgba(24,32,43,0.10)]">
                {/* Preview header */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#168C83]">
                        Live Demo Circle · {activeCircle.inviteCode}
                      </span>
                    </div>
                    <h2 className="font-display text-xl font-extrabold text-[#18202B]">
                      {activeCircle.name}
                    </h2>
                    <p className="text-xs text-[#18202B]/60">
                      {activeCircle.members.length} members · {activeCircle.occasion} · {activeCircle.selectedDropTime} drop (illustrative)
                    </p>
                  </div>
                  <ProvenanceBadge type="demo" />
                </div>

                {/* Member Avatars */}
                <div className="flex items-center justify-between rounded-2xl bg-[#FFF9F2] border border-[#18202B]/6 px-4 py-3 mb-4">
                  <div className="flex items-center">
                    <div className="flex -space-x-2">
                      {activeCircle.members.slice(0, 5).map((m) => (
                        <div
                          key={m.id}
                          style={{ backgroundColor: m.accentColor }}
                          title={`${m.name} (${m.dietaryPref})`}
                          className="h-8 w-8 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold text-white shadow-sm"
                        >
                          {m.avatarInitials}
                        </div>
                      ))}
                    </div>
                    <span className="ml-3 text-xs font-semibold text-[#18202B]/80">
                      {activeCircle.members.filter((m) => m.dietaryPref === 'Veg').length} Veg ·{' '}
                      {activeCircle.members.filter((m) => m.dietaryPref !== 'Veg').length} Non-Veg
                    </span>
                  </div>
                  <Link
                    to="/circles"
                    className="text-xs font-bold text-[#FC8019] hover:underline whitespace-nowrap"
                  >
                    Manage
                  </Link>
                </div>

                {/* Hero Food Strip */}
                <div className="grid grid-cols-3 gap-2.5 mb-4">
                  {activeCircle.cartItems.slice(0, 3).map((ci) => (
                    <div
                      key={ci.id}
                      className="rounded-xl border border-[#18202B]/8 overflow-hidden bg-white"
                    >
                      <FoodImage src={ci.image} alt={ci.name} className="h-20 w-full" iconSize={20} />
                      <div className="p-2">
                        <div className="text-[11px] font-bold text-[#18202B] truncate">{ci.name}</div>
                        <div className="flex items-center justify-between mt-0.5">
                          <span className="text-[10px] text-[#18202B]/55">{ci.addedByName}</span>
                          <span className="text-[11px] font-bold text-[#FC8019] tabular-nums">
                            ₹{ci.price * ci.quantity}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Reward Progress Bar */}
                <div className="rounded-2xl bg-[#18202B] text-white p-4">
                  <div className="flex items-end justify-between gap-3 mb-2">
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-white/60 font-semibold">
                        Shared Cart Subtotal
                      </div>
                      <div className="font-display text-2xl font-extrabold tabular-nums">
                        {formatINR(cartSubtotal)}
                        <span className="text-sm font-medium text-white/55 ml-1.5">
                          / {formatINR(activeCircle.rewardThreshold)}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      {rewardUnlocked ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#168C83] px-2.5 py-1 text-[11px] font-bold text-white">
                          <Gift size={12} /> Reward Unlocked
                        </span>
                      ) : (
                        <span className="text-xs font-semibold text-[#FC8019] tabular-nums">
                          {formatINR(amountToThreshold)} away from reward
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-white/15 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPct}%` }}
                      transition={{ duration: 0.7, ease: 'easeOut' }}
                      className={`h-full rounded-full ${rewardUnlocked ? 'bg-[#168C83]' : 'bg-[#FC8019]'}`}
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[11px] text-white/65">
                    <span>Illustrative threshold unlocks Free Delivery + ₹120 off</span>
                    <Link
                      to="/cart"
                      className="font-bold text-white hover:text-[#FC8019] inline-flex items-center gap-1 transition"
                    >
                      Open Cart <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* A. THE STUDENT PROBLEM */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#FC8019]">
                A · The Student Problem
              </span>
              <ProvenanceBadge type="hypothesis" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[#18202B]">
              Six ordering frictions we are validating at VIT Vellore
            </h2>
            <p className="mt-2.5 text-[#18202B]/70">
              These are structured research hypotheses — not established facts. Our Campus Insights
              dashboard lets actual anonymized student survey responses validate or challenge each one.
            </p>
          </div>
          <Link to="/campus-insights" className="text-sm font-bold text-[#168C83] hover:underline inline-flex items-center gap-1 shrink-0">
            Open Research Dashboard <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {HYPOTHESES.map((item) => {
            const Icon = item.icon
            return (
              <Card key={item.num} className="p-6 hover:border-[#FC8019]/35 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-10 w-10 rounded-xl bg-[#FFF0E2] text-[#FC8019] flex items-center justify-center">
                    <Icon size={19} />
                  </div>
                  <span className="font-display text-xs font-bold text-[#18202B]/35">{item.num}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#18202B] mb-1.5">{item.title}</h3>
                <p className="text-sm text-[#18202B]/68 leading-relaxed">{item.desc}</p>
              </Card>
            )
          })}
        </div>
      </section>

      {/* B. OUR SOLUTION + C. HOW IT WORKS */}
      <section className="border-y border-[#18202B]/8 bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden shadow-xl shadow-[#18202B]/10">
                <FoodImage
                  src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=80"
                  alt="College friends enjoying a shared meal together"
                  className="h-80 sm:h-96 w-full"
                  iconSize={48}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#18202B]/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="inline-block rounded-full bg-[#FC8019] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider mb-2">
                    Core Proposition
                  </span>
                  <p className="font-display text-xl font-bold leading-snug">
                    &ldquo;Turn individual food orders into collaborative campus food experiences.&rdquo;
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#FC8019]">
                  B · Our Solution
                </span>
                <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[#18202B] mt-2">
                  One campus layer uniting discovery, shared carts, and rewards
                </h2>
                <p className="mt-3 text-[#18202B]/70 leading-relaxed">
                  Instead of rebuilding food delivery from scratch, Swiggy Campus Circles proposes a
                  lightweight social coordination layer around Swiggy’s existing restaurant network:
                  students form circles around hostel floors, study groups, or clubs, combine orders
                  into one transparent cart, and unlock illustrative group perks together.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { title: 'Shared Cart & Split Ledger', desc: 'Every item stays tagged to the friend who added it—zero manual UPI guesswork.' },
                  { title: 'Budget-First Discovery', desc: 'Find filling meals under ₹150 alongside shareable late-night group combos.' },
                  { title: 'Gamified Reward Thresholds', desc: 'Watch the cart climb together toward free delivery and group perks.' },
                  { title: 'Circle Intelligence AI', desc: 'Deterministic multi-constraint suggestions balancing budget, veg count, and taste.' },
                ].map((f) => (
                  <div key={f.title} className="rounded-2xl bg-[#FFF9F2] border border-[#18202B]/8 p-4">
                    <div className="font-display text-sm font-bold text-[#18202B]">{f.title}</div>
                    <div className="text-xs text-[#18202B]/65 mt-1 leading-relaxed">{f.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* C. How Campus Circles Works */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#168C83]">
                C · How Campus Circles Works
              </span>
              <h2 className="font-display text-3xl font-extrabold text-[#18202B] mt-2">
                From &ldquo;anyone hungry?&rdquo; to one batched drop in four steps
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { step: '1', title: 'Create a Circle', desc: 'Start a group like VIT NIGHT OWLS and share a 4-char invite code.' },
                { step: '2', title: 'Pick Meals Together', desc: 'Friends browse affordable menus or let Circle AI suggest a balanced combo.' },
                { step: '3', title: 'Unlock Group Perks', desc: 'Hit the configurable cart milestone (e.g. ₹1,000) for simulated group savings.' },
                { step: '4', title: 'Coordinate Campus Drop', desc: 'Select an illustrative zone & time window—subject to VIT & Swiggy approval.' },
              ].map((s) => (
                <div key={s.step} className="rounded-2xl border border-[#18202B]/8 bg-[#FFF9F2] p-5 relative">
                  <div className="h-9 w-9 rounded-full bg-[#18202B] text-white font-display font-bold text-sm flex items-center justify-center mb-4">
                    {s.step}
                  </div>
                  <h3 className="font-display text-base font-bold text-[#18202B]">{s.title}</h3>
                  <p className="text-xs text-[#18202B]/68 mt-1.5 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* D. CORE FEATURES + E. CAMPUS AI */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-20 space-y-16">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#FC8019]">
            D · Core Interactive Modules
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[#18202B] mt-2 mb-8">
            Explore the live prototype
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: 'Food Discovery',
                desc: 'Filter by Veg, cuisine, and "Meals Under ₹150" across simulated campus kitchens.',
                to: '/discover',
                icon: UtensilsCrossed,
                cta: 'Browse menus',
              },
              {
                title: 'Group Circles',
                desc: 'Create groups, join via invite code, manage members, and set reward thresholds.',
                to: '/circles',
                icon: Users,
                cta: 'Open circles',
              },
              {
                title: 'Shared Cart & Drops',
                desc: 'Track member splits, unlock rewards live, and simulate Campus Drops confirmation.',
                to: '/cart',
                icon: ShoppingBag,
                cta: 'View cart',
              },
              {
                title: 'Circle Intelligence',
                desc: 'Score-driven group meal recommendations plus documented Swiggy MCP status.',
                to: '/ai-intelligence',
                icon: Sparkles,
                cta: 'Launch AI',
              },
            ].map((card) => {
              const Icon = card.icon
              return (
                <Link
                  key={card.title}
                  to={card.to}
                  className="group rounded-2xl border border-[#18202B]/10 bg-white p-6 hover:border-[#FC8019] hover:shadow-lg hover:shadow-[#FC8019]/10 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="h-11 w-11 rounded-xl bg-[#FFF0E2] text-[#FC8019] flex items-center justify-center mb-4 group-hover:bg-[#FC8019] group-hover:text-white transition-colors">
                      <Icon size={20} />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#18202B]">{card.title}</h3>
                    <p className="text-sm text-[#18202B]/68 mt-1.5 leading-relaxed">{card.desc}</p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-[#FC8019]">
                    {card.cta} <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>

        {/* E. Campus AI Spotlight */}
        <div className="rounded-3xl bg-[#18202B] text-white p-7 md:p-12 overflow-hidden relative">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#FC8019]/20 blur-3xl" />
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FC8019] px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                  <Bot size={12} /> E · Circle Intelligence
                </span>
                <span className="rounded-full border border-white/20 px-2.5 py-0.5 text-[11px] font-semibold text-white/80">
                  Deterministic Local Engine + Optional Proxy
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold leading-tight">
                &ldquo;5 members, ₹900 budget, 3 veg preferences — here are 3 combinations.&rdquo;
              </h2>
              <p className="text-sm md:text-base text-white/75 max-w-2xl leading-relaxed">
                No black-box hallucination or fake LLM claims. Circle Intelligence runs an actual
                deterministic scoring algorithm covering budget fit, dietary constraints, cuisine
                overlap, and kitchen variety — ready to load straight into your shared cart.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Button variant="primary" size="lg" onClick={() => navigate('/ai-intelligence')}>
                  Try Circle Intelligence
                  <ArrowRight size={16} />
                </Button>
                <Button
                  variant="ghost"
                  size="lg"
                  className="text-white hover:bg-white/10 hover:text-white border border-white/20"
                  onClick={() => navigate('/ai-intelligence#mcp')}
                >
                  Inspect Swiggy MCP Layer
                </Button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/12 bg-white/6 backdrop-blur-sm p-5 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-white/60">
                  Scoring Transparency Preview
                </div>
                {[
                  { label: 'Budget Fit Weight', pct: 35, color: 'bg-[#FC8019]' },
                  { label: 'Dietary Match Weight', pct: 35, color: 'bg-[#168C83]' },
                  { label: 'Cuisine Preference Weight', pct: 20, color: 'bg-amber-400' },
                  { label: 'Variety / Batching Weight', pct: 10, color: 'bg-sky-400' },
                ].map((bar) => (
                  <div key={bar.label}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-white/85">{bar.label}</span>
                      <span className="font-bold tabular-nums">{bar.pct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <div className={`h-full rounded-full ${bar.color}`} style={{ width: `${bar.pct * 2.2}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* F. BUSINESS OPPORTUNITY + G. VIT VELLORE PILOT */}
      <section className="border-t border-[#18202B]/8 bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#FC8019]">
                F · Business Opportunity
              </span>
              <ProvenanceBadge type="hypothesis" label="Strategic Hypothesis" />
            </div>
            <h2 className="font-display text-3xl font-extrabold text-[#18202B]">
              Why group ordering compounds campus economics
            </h2>
            <p className="text-[#18202B]/70 leading-relaxed">
              Campus Circles is designed to lift value for both students and Swiggy — without
              overstating projections. Explore interactive Conservative, Base, and Optimistic GMV
              scenarios clearly separated from illustrative Swiggy take-rate revenue.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Higher Basket Size', icon: TrendingUp },
                { label: 'Student Acquisition', icon: Users },
                { label: 'Demand Aggregation', icon: Store },
                { label: 'Dineout Cross-Sell', icon: BarChart3 },
              ].map((b) => {
                const Icon = b.icon
                return (
                  <div key={b.label} className="rounded-xl border border-[#18202B]/8 bg-[#FFF9F2] p-3.5 flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-white text-[#168C83] flex items-center justify-center shrink-0 shadow-sm">
                      <Icon size={16} />
                    </div>
                    <span className="text-sm font-semibold text-[#18202B]">{b.label}</span>
                  </div>
                )
              })}
            </div>
            <Link to="/business-impact" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FC8019] hover:underline">
              Explore GMV Scenario Modeler <ArrowRight size={15} />
            </Link>
          </div>

          <div className="rounded-3xl border border-[#168C83]/20 bg-[#E6F5F3]/50 p-7 space-y-5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#168C83]">
                G · VIT Vellore Pilot Concept
              </span>
              <ProvenanceBadge type="planned" />
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#18202B]">
              Starting small, measurable, and approval-first
            </h2>
            <p className="text-sm text-[#18202B]/75 leading-relaxed">
              Dense residential hostels, active technical clubs, and predictable exam-week peaks make
              VIT Vellore a practical testbed hypothesis. Any live pilot, campus zone, or handoff
              schedule strictly requires formal approval from both VIT Vellore and Swiggy.
            </p>
            <ul className="space-y-2.5 text-sm text-[#18202B]/80">
              {[
                'MVP focused strictly on Swiggy Food shared ordering first',
                'Swiggy Dineout positioned as a future Phase 4+ expansion opportunity',
                'Configurable handoff zones (Hostels, Academic Blocks, Library, Common Area)',
                'Clear 6-phase roadmap with dependencies, risks, and cost bands',
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-[#168C83] shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button variant="teal" onClick={() => navigate('/roadmap')}>
                View Execution Roadmap
              </Button>
              <Button variant="outline" onClick={() => navigate('/presentation')}>
                Open 5-Slide Deck
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* H. FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="rounded-3xl bg-gradient-to-br from-[#FC8019] to-[#E06C0B] text-white p-8 md:p-14 text-center shadow-xl shadow-[#FC8019]/20">
          <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight max-w-2xl mx-auto leading-tight">
            Walk through the entire experience in three minutes.
          </h2>
          <p className="mt-4 text-white/90 text-base md:text-lg max-w-xl mx-auto">
            Launch Judge Demo Mode to jump across Discover, VIT NIGHT OWLS, reward unlocking,
            Circle Intelligence, simulated order confirmation, and Business Impact.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              size="lg"
              variant="secondary"
              onClick={startDemoTour}
              className="bg-[#18202B] text-white hover:bg-[#263242]"
            >
              <Play size={15} />
              Launch 3-Min Judge Demo
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate('/cart')}
              className="bg-white/15 border-white/30 text-white hover:bg-white/25 hover:text-white"
            >
              Jump to Shared Cart (₹{cartSubtotal})
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
