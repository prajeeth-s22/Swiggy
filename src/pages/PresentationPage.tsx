import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Download,
  Printer,
} from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { BUSINESS_SCENARIOS, ROADMAP_PHASES } from '@/data/roadmapAndBusiness'
import { downloadFile, formatCompactINR, formatINR } from '@/lib/utils'
import { Button, ProvenanceBadge, SectionHeader } from '@/components/ui/primitives'

const SLIDE_TITLES = [
  '1 · CAMPUS INSIGHT',
  '2 · PROPOSED SOLUTION',
  '3 · USER JOURNEY',
  '4 · BUSINESS IMPACT',
  '5 · EXECUTION',
]

export function PresentationPage() {
  const { surveyResponses, businessAssumptions, activeCircle, cartSubtotal } = useApp()
  const [slideIdx, setSlideIdx] = useState(0)

  const actualCount = surveyResponses.filter((r) => r.source === 'actual').length
  const baseWeeklyGmv = businessAssumptions.weeklyGroupOrders * businessAssumptions.avgGroupOrderValue
  const baseMonthlyGmv = baseWeeklyGmv * 4.33
  const baseEstRev = baseMonthlyGmv * (businessAssumptions.takeRatePct / 100)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setSlideIdx((i) => Math.min(4, i + 1))
      if (e.key === 'ArrowLeft') setSlideIdx((i) => Math.max(0, i - 1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const exportMarkdownDeck = () => {
    const md = `# SWIGGY CAMPUS CIRCLES — 5-Slide Competition Deck
Food for Thought 2.0 | VIT Vellore Pilot Concept (Independent Student Concept)

## Slide 1: Campus Insight
- Core Hypotheses: Fragmented solo orders, delivery fee & MOV friction, WhatsApp coordination, mixed-preference discovery.
- Methodology: Anonymized student survey (zero PII). Validated entries recorded so far: ${actualCount}.
- Note: No unverified research numbers are presented as facts.

## Slide 2: Proposed Solution
- Swiggy Campus Circles: "Food tastes better together."
- Differentiators: Shared Cart & Split Ledger, Budget-First Discovery (<₹150), Configurable Reward Thresholds, Deterministic Circle Intelligence AI, Swiggy Food MCP adapter layer.

## Slide 3: User Journey
- Create Circle (${activeCircle.name} · ${activeCircle.inviteCode}) → Discover affordable meals → Build shared cart (${formatINR(cartSubtotal)} / ${formatINR(activeCircle.rewardThreshold)}) → Unlock group reward → Circle AI combo → Simulated Campus Drops handoff.

## Slide 4: Business Impact (Illustrative Assumptions Only)
- Weekly GMV = ${businessAssumptions.weeklyGroupOrders} × ${formatINR(businessAssumptions.avgGroupOrderValue)} = ${formatCompactINR(baseWeeklyGmv)}
- Monthly GMV = Weekly GMV × 4.33 = ${formatCompactINR(baseMonthlyGmv)}
- Est. Monthly Revenue (${businessAssumptions.takeRatePct}% illustrative take rate) = ${formatCompactINR(baseEstRev)}

## Slide 5: Execution Roadmap
${ROADMAP_PHASES.map((p) => `- ${p.phase} (${p.timeline}) — ${p.title} [${p.status}] · ${p.estimatedCostBand}`).join('\n')}
`
    downloadFile(md, 'swiggy-campus-circles-5-slide-deck.md', 'text/markdown;charset=utf-8;')
  }

  const slides = [
    // Slide 1
    <div key="s1" className="print-slide flex flex-col justify-between min-h-[500px] rounded-3xl border border-[#18202B]/12 bg-white p-8 md:p-12 shadow-xl">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FC8019]">
            Slide 01 / 05 · Campus Insight
          </span>
          <ProvenanceBadge
            type={actualCount > 0 ? 'validated' : 'hypothesis'}
            label={actualCount > 0 ? `${actualCount} Validated Entries` : 'Research Hypotheses'}
          />
        </div>
        <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#18202B] leading-tight">
          Why college students still struggle to order together
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#18202B]/55">Problem Hypotheses (VIT Vellore)</h3>
            <ul className="space-y-2.5 text-sm text-[#18202B]/80">
              <li>• Ordering individually even when eating with hostel mates</li>
              <li>• Delivery fees &amp; MOVs penalizing sub-₹150 student meals</li>
              <li>• Manual WhatsApp lists, screenshots &amp; post-meal UPI chasing</li>
              <li>• No group recommender balancing Veg &amp; Non-Veg budgets</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-[#FFF9F2] border border-[#18202B]/8 p-5 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#168C83]">Validation Methodology</h3>
            <p className="text-sm text-[#18202B]/78 leading-relaxed">
              Anonymized 13-question survey targeting <strong>150–300 VIT Vellore students</strong> across
              hostellers, day scholars, and clubs. Zero PII collected; CSV import/export ready.
            </p>
            <div className="rounded-xl bg-white border border-[#18202B]/8 px-4 py-3 text-xs font-semibold text-[#18202B]/75">
              Current Validated Entries Logged: <strong className="text-[#168C83]">{actualCount}</strong> ·
              Prototype clearly separates sample demo rows from validated data.
            </div>
          </div>
        </div>
      </div>
      <div className="pt-6 border-t border-[#18202B]/8 flex justify-between text-xs text-[#18202B]/50">
        <span>Swiggy Campus Circles · Food for Thought 2.0</span>
        <span>Opportunity: Collaborative Campus Ordering</span>
      </div>
    </div>,

    // Slide 2
    <div key="s2" className="print-slide flex flex-col justify-between min-h-[500px] rounded-3xl border border-[#18202B]/12 bg-[#18202B] text-white p-8 md:p-12 shadow-xl">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FC8019]">
            Slide 02 / 05 · Proposed Solution
          </span>
          <span className="rounded-full border border-white/20 px-3 py-0.5 text-[11px] font-bold">
            Product Architecture
          </span>
        </div>
        <h2 className="font-display text-3xl md:text-5xl font-extrabold leading-tight">
          Swiggy Campus Circles: <span className="text-[#FC8019]">Food tastes better together.</span>
        </h2>
        <p className="text-base text-white/75 max-w-3xl">
          A lightweight social coordination layer on top of Swiggy Food—turning individual campus orders
          into shared circles with upfront member splits, gamified rewards, and explainable AI combos.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {[
            { t: 'Shared Cart & Split', d: 'Member-tagged items & live contribution ledger remove UPI guesswork.' },
            { t: 'Budget Discovery', d: 'One-tap "Under ₹150" and Veg/Non-Veg filters tuned for students.' },
            { t: 'Circle Intelligence', d: 'Deterministic multi-constraint scoring across budget, diet & variety.' },
            { t: 'Swiggy MCP Ready', d: 'Documented adapter for mcp.swiggy.com/food with honest Demo fallback.' },
          ].map((box) => (
            <div key={box.t} className="rounded-2xl bg-white/8 border border-white/12 p-4 space-y-1.5">
              <div className="font-display text-base font-bold text-[#FC8019]">{box.t}</div>
              <p className="text-xs text-white/75 leading-relaxed">{box.d}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="pt-6 border-t border-white/12 flex justify-between text-xs text-white/50">
        <span>MVP Focus: Swiggy Food Group Ordering</span>
        <span>Future Expansion: Swiggy Dineout Group Offers</span>
      </div>
    </div>,

    // Slide 3
    <div key="s3" className="print-slide flex flex-col justify-between min-h-[500px] rounded-3xl border border-[#18202B]/12 bg-white p-8 md:p-12 shadow-xl">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FC8019]">
            Slide 03 / 05 · User Journey
          </span>
          <ProvenanceBadge type="demo" label="3-Minute Interactive Prototype" />
        </div>
        <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#18202B] leading-tight">
          From &ldquo;anyone ordering?&rdquo; to unlocked group reward
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2">
          {[
            { n: '1', t: 'Create Circle', d: `${activeCircle.name} (${activeCircle.inviteCode}) with 5 friends` },
            { n: '2', t: 'Discover Deals', d: 'Filter affordable meals under ₹150 & Veg/Non-Veg' },
            { n: '3', t: 'Shared Cart', d: 'Each dish tagged to its member with live split totals' },
            { n: '4', t: 'Unlock Reward', d: `${formatINR(cartSubtotal)} climbs past ₹${activeCircle.rewardThreshold} threshold` },
            { n: '5', t: 'Circle AI & Drop', d: '3 scored combos + illustrative Campus Drops slot' },
          ].map((st) => (
            <div key={st.n} className="rounded-2xl bg-[#FFF9F2] border border-[#18202B]/10 p-4 flex flex-col gap-2">
              <div className="h-8 w-8 rounded-full bg-[#18202B] text-white font-display font-bold text-sm flex items-center justify-center">
                {st.n}
              </div>
              <div className="font-display text-sm font-extrabold text-[#18202B]">{st.t}</div>
              <p className="text-xs text-[#18202B]/68 leading-relaxed">{st.d}</p>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-[#168C83]/25 bg-[#E6F5F3]/50 p-4 text-xs text-[#18202B]/80">
          <strong>Live Prototype Highlight:</strong> Start at <strong>₹899</strong> in <em>VIT NIGHT OWLS</em> → add 1× Classic Masala Fries Tub (<strong>₹101</strong>) → cross <strong>₹1,000</strong> and unlock simulated free delivery + ₹120 group perk.
        </div>
      </div>
      <div className="pt-6 border-t border-[#18202B]/8 flex justify-between text-xs text-[#18202B]/50">
        <span>Zero Real Payments · Simulated Order Confirmation</span>
        <span>Demo Mode Accessible Directly From Header</span>
      </div>
    </div>,

    // Slide 4
    <div key="s4" className="print-slide flex flex-col justify-between min-h-[500px] rounded-3xl border border-[#18202B]/12 bg-white p-8 md:p-12 shadow-xl">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FC8019]">
            Slide 04 / 05 · Business Impact
          </span>
          <ProvenanceBadge type="hypothesis" label="Illustrative Assumptions" />
        </div>
        <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#18202B] leading-tight">
          Driving AOV, frequency &amp; batched delivery efficiency
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {(['conservative', 'base', 'optimistic'] as const).map((k) => {
            const s = BUSINESS_SCENARIOS[k]
            const mGmv = s.assumptions.weeklyGroupOrders * s.assumptions.avgGroupOrderValue * 4.33
            const mRev = mGmv * (s.assumptions.takeRatePct / 100)
            return (
              <div
                key={k}
                className={`rounded-2xl border p-5 space-y-2 ${
                  k === 'base' ? 'border-[#FC8019] bg-[#FFF0E2]/40' : 'border-[#18202B]/10 bg-[#FFF9F2]/50'
                }`}
              >
                <div className="text-xs font-bold uppercase tracking-wider text-[#18202B]/60">{s.label}</div>
                <div className="font-display text-2xl font-extrabold text-[#18202B] tabular-nums">
                  {formatCompactINR(mGmv)} <span className="text-xs font-medium text-[#18202B]/55">/ mo GMV</span>
                </div>
                <div className="text-xs font-semibold text-[#168C83] tabular-nums">
                  Est. Rev ({s.assumptions.takeRatePct}%): {formatCompactINR(mRev)} / mo*
                </div>
                <div className="text-[11px] text-[#18202B]/65 pt-1 tabular-nums">
                  {s.assumptions.weeklyGroupOrders} orders/wk · Avg {formatINR(s.assumptions.avgGroupOrderValue)} · Size {s.assumptions.avgGroupSize}
                </div>
              </div>
            )
          })}
        </div>
        <p className="text-xs text-[#18202B]/65 leading-relaxed">
          *All numbers are <strong>illustrative scenario assumptions</strong> — NOT Swiggy actuals. Formula: <code>Weekly GMV = Weekly Orders × Avg Group Order Value</code>; <code>Monthly GMV = Weekly GMV × 4.33</code>. GMV is explicitly separated from estimated take-rate revenue before incentives.
        </p>
      </div>
      <div className="pt-6 border-t border-[#18202B]/8 flex justify-between text-xs text-[#18202B]/50">
        <span>Strategic Levers: Acquisition · AOV · Repeat · Batching</span>
        <span>Single-Campus Model Ready for Replication</span>
      </div>
    </div>,

    // Slide 5
    <div key="s5" className="print-slide flex flex-col justify-between min-h-[500px] rounded-3xl border border-[#18202B]/12 bg-[#FFF9F2] p-8 md:p-12 shadow-xl">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FC8019]">
            Slide 05 / 05 · Execution
          </span>
          <ProvenanceBadge type="planned" label="Approval-First Rollout" />
        </div>
        <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#18202B] leading-tight">
          Phased VIT Vellore pilot &amp; multi-campus blueprint
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ROADMAP_PHASES.map((p) => (
            <div key={p.id} className="rounded-2xl bg-white border border-[#18202B]/10 p-4 space-y-1.5">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase">
                <span className="text-[#FC8019]">{p.phase} · {p.timeline}</span>
                <span className="text-[#168C83]">{p.status}</span>
              </div>
              <div className="font-display text-sm font-extrabold text-[#18202B]">{p.title}</div>
              <div className="text-[11px] text-[#18202B]/65">{p.estimatedCostBand}</div>
            </div>
          ))}
        </div>
        <div className="rounded-2xl bg-white border border-[#18202B]/10 p-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-[#18202B]/78">
          <div>
            <strong>Key Dependencies:</strong> VIT Vellore administration permission for any campus handoff zones, Swiggy pilot partnership clearance, and partner kitchen packaging tags.
          </div>
          <div>
            <strong>Primary Risks &amp; Guardrails:</strong> Avoid discount-only repeat spikes, prevent gate congestion via staggered slots, and keep privacy anonymized with zero real-world assumptions misrepresented as approvals.
          </div>
        </div>
      </div>
      <div className="pt-6 border-t border-[#18202B]/10 flex justify-between text-xs text-[#18202B]/50">
        <span>Food for Thought 2.0 · Independent Student Concept</span>
        <span>Thank You — Questions &amp; Live Demo</span>
      </div>
    </div>,
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="no-print space-y-6">
        <SectionHeader
          eyebrow="Competition Pitch Deck"
          badge={<ProvenanceBadge type="demo" label="5 Slides · Print/PDF Ready" />}
          title="Food for Thought 2.0 Presentation"
          description="Use arrow keys or buttons below to present live, or export a clean landscape PDF deck via your browser print dialog."
          action={
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={exportMarkdownDeck}>
                <Download size={14} /> Download Notes (.md)
              </Button>
              <Button variant="primary" size="sm" onClick={() => window.print()}>
                <Printer size={14} /> Print / Save as PDF
              </Button>
            </div>
          }
        />

        {/* Slide Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {SLIDE_TITLES.map((title, idx) => (
              <button
                key={title}
                onClick={() => setSlideIdx(idx)}
                className={`rounded-xl px-3 py-2 text-xs font-bold border transition cursor-pointer ${
                  slideIdx === idx
                    ? 'bg-[#18202B] text-white border-[#18202B]'
                    : 'bg-white text-[#18202B]/70 border-[#18202B]/12 hover:border-[#FC8019]'
                }`}
              >
                {title}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              disabled={slideIdx === 0}
              onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
            >
              <ArrowLeft size={14} /> Prev
            </Button>
            <Button
              size="sm"
              variant="secondary"
              disabled={slideIdx === 4}
              onClick={() => setSlideIdx((i) => Math.min(4, i + 1))}
            >
              Next <ArrowRight size={14} />
            </Button>
          </div>
        </div>
      </div>

      {/* Screen view shows active slide; print view outputs ALL 5 slides */}
      <div className="no-print">{slides[slideIdx]}</div>
      <div className="hidden print:block space-y-6">{slides}</div>
    </div>
  )
}
