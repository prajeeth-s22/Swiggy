import { useMemo } from 'react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { AlertCircle, Store, TrendingUp, Users } from 'lucide-react'
import { BUSINESS_SCENARIOS } from '@/data/roadmapAndBusiness'
import { useApp } from '@/context/AppContext'
import { formatCompactINR, formatINR } from '@/lib/utils'
import { Button, Card, ProvenanceBadge, SectionHeader } from '@/components/ui/primitives'

function computeMetrics(a: {
  weeklyGroupOrders: number
  avgGroupOrderValue: number
  takeRatePct: number
  soloAovBaseline: number
}) {
  const weeklyGmv = a.weeklyGroupOrders * a.avgGroupOrderValue
  const monthlyGmv = weeklyGmv * 4.33
  const annualRunRateGmv = monthlyGmv * 12
  const estMonthlyRevenue = monthlyGmv * (a.takeRatePct / 100)
  const aovLiftPct = Math.round(((a.avgGroupOrderValue - a.soloAovBaseline) / Math.max(1, a.soloAovBaseline)) * 100)
  return { weeklyGmv, monthlyGmv, annualRunRateGmv, estMonthlyRevenue, aovLiftPct }
}

export function BusinessImpactPage() {
  const { businessAssumptions, setBusinessAssumptions, applyBusinessScenario } = useApp()

  const active = useMemo(() => computeMetrics(businessAssumptions), [businessAssumptions])

  const scenarioComparison = useMemo(() => {
    return (['conservative', 'base', 'optimistic'] as const).map((key) => {
      const s = BUSINESS_SCENARIOS[key]
      const m = computeMetrics(s.assumptions)
      return {
        name: s.label,
        monthlyGmvLakhs: Number((m.monthlyGmv / 100000).toFixed(2)),
        estRevenueLakhs: Number((m.estMonthlyRevenue / 100000).toFixed(2)),
        weeklyOrders: s.assumptions.weeklyGroupOrders,
      }
    })
  }, [])

  // Illustrative 6-month ramp curve (assuming linear ramp from 30% to 100% of steady-state monthly GMV)
  const rampData = useMemo(() => {
    const weights = [0.25, 0.42, 0.60, 0.76, 0.90, 1.0]
    return weights.map((w, idx) => ({
      month: `M${idx + 1}`,
      gmvLakhs: Number(((active.monthlyGmv * w) / 100000).toFixed(2)),
      revenueLakhs: Number(((active.estMonthlyRevenue * w) / 100000).toFixed(2)),
    }))
  }, [active])

  const update = (key: keyof typeof businessAssumptions, value: number) => {
    setBusinessAssumptions((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <SectionHeader
        eyebrow="Business Impact & Unit Economics"
        badge={<ProvenanceBadge type="hypothesis" label="Illustrative Assumptions" />}
        title="Model the VIT Vellore pilot opportunity"
        description="Adjust pilot assumptions to explore Conservative, Base, and Optimistic scenarios. GMV is explicitly separated from illustrative Swiggy take-rate revenue."
        action={
          <div className="flex flex-wrap gap-2">
            {(['conservative', 'base', 'optimistic'] as const).map((sc) => (
              <Button
                key={sc}
                size="sm"
                variant={sc === 'base' ? 'primary' : 'outline'}
                onClick={() => applyBusinessScenario(sc)}
              >
                {BUSINESS_SCENARIOS[sc].label}
              </Button>
            ))}
          </div>
        }
      />

      {/* Explicit GMV vs Revenue Notice */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50/90 p-4 flex items-start gap-2.5 text-xs text-amber-950">
        <AlertCircle size={16} className="shrink-0 mt-0.5 text-amber-700" />
        <div>
          <strong>Disclosure:</strong> All figures below are <strong>illustrative scenario assumptions</strong> — NOT Swiggy actuals or verified campus forecasts.
          Formula used: <code className="font-bold">Weekly GMV = Weekly Group Orders × Avg Group Order Value</code> and{' '}
          <code className="font-bold">Monthly GMV = Weekly GMV × 4.33</code>. Estimated Revenue applies an illustrative {businessAssumptions.takeRatePct}% take rate on GMV (before delivery &amp; promo subsidies).
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5 bg-[#18202B] text-white border-[#18202B]">
          <div className="text-[11px] font-bold uppercase tracking-wider text-white/60">Weekly GMV (Illustrative)</div>
          <div className="font-display text-3xl font-extrabold mt-1 tabular-nums">{formatCompactINR(active.weeklyGmv)}</div>
          <div className="text-xs text-white/65 mt-1 tabular-nums">
            {businessAssumptions.weeklyGroupOrders} orders × {formatINR(businessAssumptions.avgGroupOrderValue)}
          </div>
        </Card>
        <Card className="p-5 border-[#FC8019]/30 bg-white">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#FC8019]">Monthly GMV (× 4.33)</div>
          <div className="font-display text-3xl font-extrabold text-[#18202B] mt-1 tabular-nums">{formatCompactINR(active.monthlyGmv)}</div>
          <div className="text-xs text-[#18202B]/60 mt-1 tabular-nums">
            Annualized run-rate: {formatCompactINR(active.annualRunRateGmv)}
          </div>
        </Card>
        <Card className="p-5 border-[#168C83]/30 bg-white">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#168C83]">Est. Monthly Revenue*</div>
          <div className="font-display text-3xl font-extrabold text-[#18202B] mt-1 tabular-nums">{formatCompactINR(active.estMonthlyRevenue)}</div>
          <div className="text-xs text-[#18202B]/60 mt-1 tabular-nums">
            At illustrative {businessAssumptions.takeRatePct}% take rate (not GMV)
          </div>
        </Card>
        <Card className="p-5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#18202B]/55">Basket vs Solo Baseline</div>
          <div className="font-display text-3xl font-extrabold text-[#18202B] mt-1 tabular-nums">{formatINR(businessAssumptions.avgGroupOrderValue)}</div>
          <div className="text-xs text-[#168C83] font-semibold mt-1 tabular-nums">
            +{active.aovLiftPct}% vs ₹{businessAssumptions.soloAovBaseline} solo baseline
          </div>
        </Card>
      </div>

      {/* Controls + Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-5 p-6 space-y-4">
          <h2 className="font-display text-lg font-extrabold text-[#18202B]">Adjustable Assumptions</h2>

          {[
            { key: 'activatedStudents' as const, label: 'Activated Students', min: 300, max: 12000, step: 100, suffix: '' },
            { key: 'weeklyGroupOrders' as const, label: 'Weekly Group Orders', min: 50, max: 4000, step: 10, suffix: '/wk' },
            { key: 'avgGroupOrderValue' as const, label: 'Avg Group Order Value', min: 400, max: 1600, step: 20, prefix: '₹', suffix: '' },
            { key: 'avgGroupSize' as const, label: 'Average Group Size', min: 2, max: 7, step: 0.1, suffix: ' students' },
            { key: 'repeatOrderRatePct' as const, label: 'Repeat Order Rate', min: 10, max: 85, step: 1, suffix: '%' },
            { key: 'restaurantParticipationPct' as const, label: 'Restaurant Participation', min: 10, max: 90, step: 1, suffix: '%' },
            { key: 'campusAdoptionPct' as const, label: 'Campus Adoption Rate', min: 2, max: 50, step: 1, suffix: '%' },
            { key: 'takeRatePct' as const, label: 'Illustrative Take Rate', min: 8, max: 28, step: 1, suffix: '%' },
          ].map((ctrl) => (
            <div key={ctrl.key}>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-[#18202B]/80">{ctrl.label}</span>
                <span className="text-[#FC8019] tabular-nums">
                  {ctrl.prefix ?? ''}
                  {ctrl.key === 'avgGroupSize' ? businessAssumptions[ctrl.key].toFixed(1) : businessAssumptions[ctrl.key]}
                  {ctrl.suffix}
                </span>
              </div>
              <input
                type="range"
                min={ctrl.min}
                max={ctrl.max}
                step={ctrl.step}
                value={businessAssumptions[ctrl.key]}
                onChange={(e) => update(ctrl.key, Number(e.target.value))}
                className="w-full accent-[#FC8019]"
              />
            </div>
          ))}
        </Card>

        <div className="lg:col-span-7 space-y-6">
          <Card className="p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-extrabold text-[#18202B]">
                Scenario Comparison (₹ Lakhs / Month)
              </h3>
              <ProvenanceBadge type="hypothesis" label="GMV vs Est. Revenue" />
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={scenarioComparison}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(val: number) => `₹${val} L`} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="monthlyGmvLakhs" name="Monthly GMV (₹L)" fill="#FC8019" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="estRevenueLakhs" name="Est. Revenue (₹L)" fill="#168C83" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="p-6 space-y-3">
            <h3 className="font-display text-base font-extrabold text-[#18202B]">
              Illustrative 6-Month Ramp Trajectory (₹ Lakhs)
            </h3>
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={rampData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(val: number) => `₹${val} L`} />
                  <Area type="monotone" dataKey="gmvLakhs" name="Monthly GMV (₹L)" stroke="#FC8019" fill="#FC8019" fillOpacity={0.18} strokeWidth={2.5} />
                  <Area type="monotone" dataKey="revenueLakhs" name="Est. Revenue (₹L)" stroke="#168C83" fill="#168C83" fillOpacity={0.18} strokeWidth={2.5} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>

      {/* Strategic Impact Levers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          {
            icon: Users,
            title: 'Acquisition & Retention',
            desc: 'Each invited friend joins organically inside hostel corridors and clubs, turning single-player orders into habitual social ordering.',
          },
          {
            icon: TrendingUp,
            title: 'Basket Size & Frequency',
            desc: 'Shared reward thresholds incentivize pooling an extra drink or starter, lifting basket size while lowering per-student delivery cost.',
          },
          {
            icon: Store,
            title: 'Demand Aggregation & Ops',
            desc: 'Scheduled campus handoff windows consolidate multiple dinners into fewer trips—helping restaurants batch prep during exam-week peaks.',
          },
        ].map((card) => {
          const Icon = card.icon
          return (
            <Card key={card.title} className="p-6 space-y-2.5">
              <div className="h-10 w-10 rounded-xl bg-[#FFF0E2] text-[#FC8019] flex items-center justify-center">
                <Icon size={19} />
              </div>
              <h3 className="font-display text-lg font-bold text-[#18202B]">{card.title}</h3>
              <p className="text-sm text-[#18202B]/70 leading-relaxed">{card.desc}</p>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
