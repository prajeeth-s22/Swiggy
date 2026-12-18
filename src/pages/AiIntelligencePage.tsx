import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Bot,
  CheckCircle2,
  Cpu,
  Database,
  PlugZap,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from 'lucide-react'
import { ALL_CUISINES, SAMPLE_RESTAURANTS } from '@/data/restaurants'
import { AI_PROXY_CONFIGURED, generateGroupRecommendations } from '@/services/circleIntelligence'
import { SWIGGY_MCP_ENDPOINT, SWIGGY_MCP_TOOLS } from '@/services/swiggyMcpService'
import { useApp } from '@/context/AppContext'
import { formatINR } from '@/lib/utils'
import type { RecommendedBundle } from '@/types'
import { Button, Card, ProvenanceBadge, SectionHeader, VegIndicator } from '@/components/ui/primitives'

export function AiIntelligencePage() {
  const { activeCircle, applyRecommendedBundle, mcpStatus, refreshMcpStatus } = useApp()
  const navigate = useNavigate()

  const [memberCount, setMemberCount] = useState(5)
  const [combinedBudget, setCombinedBudget] = useState(900)
  const [vegCount, setVegCount] = useState(3)
  const [preferredCuisines, setPreferredCuisines] = useState<string[]>(['Biryani', 'Rolls & Wraps'])
  const [occasion, setOccasion] = useState('Late-Night Study')
  const [selectedRestaurantId, setSelectedRestaurantId] = useState<string>('any')
  const [preferVariety, setPreferVariety] = useState(true)
  const [checkingMcp, setCheckingMcp] = useState(false)

  const toggleCuisine = (c: string) => {
    setPreferredCuisines((prev) =>
      prev.includes(c) ? prev.filter((item) => item !== c) : [...prev, c]
    )
  }

  const recommendations = useMemo(() => {
    const safeVeg = Math.min(memberCount, vegCount)
    return generateGroupRecommendations(
      {
        memberCount,
        combinedBudget,
        vegCount: safeVeg,
        preferredCuisines,
        occasion,
        selectedRestaurantId,
        preferVariety,
      },
      activeCircle.rewardThreshold
    )
  }, [memberCount, combinedBudget, vegCount, preferredCuisines, occasion, selectedRestaurantId, preferVariety, activeCircle.rewardThreshold])

  const loadComboToCart = (bundle: RecommendedBundle) => {
    applyRecommendedBundle(bundle)
    navigate('/cart')
  }

  const handleRefreshMcp = async () => {
    setCheckingMcp(true)
    await refreshMcpStatus()
    setCheckingMcp(false)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <SectionHeader
        eyebrow="Circle Intelligence · AI Recommendation Engine"
        badge={
          <div className="flex flex-wrap gap-2">
            <ProvenanceBadge
              type="validated"
              label="Local Scoring Engine Active"
            />
            <ProvenanceBadge
              type={AI_PROXY_CONFIGURED ? 'validated' : 'demo'}
              label={AI_PROXY_CONFIGURED ? 'LLM Proxy Configured' : 'No External LLM Connected'}
            />
          </div>
        }
        title="Smart group meals for mixed tastes &amp; budgets"
        description="Circle Intelligence scores simulated campus dishes deterministically across combined budget, vegetarian count, cuisine affinity, and occasion—never falsely claiming an external LLM is connected."
      />

      {/* Interactive Prompt Builder */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-4 p-6 space-y-5 h-fit">
          <div className="flex items-center gap-2 font-display text-lg font-extrabold text-[#18202B]">
            <Bot size={20} className="text-[#FC8019]" />
            Group Constraints
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>Group Members</span>
                <span className="text-[#FC8019] tabular-nums">{memberCount} students</span>
              </div>
              <input
                type="range"
                min={2}
                max={8}
                value={memberCount}
                onChange={(e) => {
                  const next = Number(e.target.value)
                  setMemberCount(next)
                  if (vegCount > next) setVegCount(next)
                }}
                className="w-full accent-[#FC8019]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>Combined Budget</span>
                <span className="text-[#FC8019] tabular-nums">{formatINR(combinedBudget)}</span>
              </div>
              <input
                type="range"
                min={300}
                max={2000}
                step={50}
                value={combinedBudget}
                onChange={(e) => setCombinedBudget(Number(e.target.value))}
                className="w-full accent-[#FC8019]"
              />
              <div className="text-[11px] text-[#18202B]/55 mt-0.5 tabular-nums">
                Target ~{formatINR(Math.round(combinedBudget / Math.max(1, memberCount)))} / student
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>Vegetarian Preferences</span>
                <span className="text-[#168C83] tabular-nums">
                  {Math.min(vegCount, memberCount)} Veg · {Math.max(0, memberCount - vegCount)} Flex
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={memberCount}
                value={Math.min(vegCount, memberCount)}
                onChange={(e) => setVegCount(Number(e.target.value))}
                className="w-full accent-[#168C83]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#18202B] mb-1.5">Occasion</label>
              <select
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="w-full rounded-xl border border-[#18202B]/15 bg-white px-3 py-2 text-sm"
              >
                <option>Late-Night Study</option>
                <option>Exam Week</option>
                <option>Hostel Hangout</option>
                <option>Club Event</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#18202B] mb-1.5">Restaurant Scope</label>
              <select
                value={selectedRestaurantId}
                onChange={(e) => setSelectedRestaurantId(e.target.value)}
                className="w-full rounded-xl border border-[#18202B]/15 bg-white px-3 py-2 text-sm"
              >
                <option value="any">Any Simulated Campus Kitchen</option>
                {SAMPLE_RESTAURANTS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="text-xs font-bold text-[#18202B] mb-2">Preferred Cuisines</div>
              <div className="flex flex-wrap gap-1.5">
                {ALL_CUISINES.slice(0, 8).map((c) => {
                  const active = preferredCuisines.includes(c)
                  return (
                    <button
                      key={c}
                      onClick={() => toggleCuisine(c)}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold border transition cursor-pointer ${
                        active
                          ? 'bg-[#18202B] text-white border-[#18202B]'
                          : 'bg-[#FFF9F2] text-[#18202B]/75 border-[#18202B]/12 hover:border-[#18202B]/35'
                      }`}
                    >
                      {c}
                    </button>
                  )
                })}
              </div>
            </div>

            <label className="flex items-center gap-2.5 text-xs font-semibold text-[#18202B]/80 pt-1 cursor-pointer">
              <input
                type="checkbox"
                checked={preferVariety}
                onChange={(e) => setPreferVariety(e.target.checked)}
                className="rounded accent-[#FC8019]"
              />
              Prefer multi-cuisine variety when possible
            </label>
          </div>
        </Card>

        {/* Right: Generated Explainable Bundles */}
        <div className="lg:col-span-8 space-y-5">
          {/* Natural Language Summary Banner */}
          <div className="rounded-2xl bg-[#18202B] text-white p-5 flex items-start gap-3.5">
            <div className="h-9 w-9 rounded-xl bg-[#FC8019] flex items-center justify-center shrink-0 mt-0.5">
              <Sparkles size={17} />
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-white/60 mb-1">
                Circle Intelligence Summary (Deterministic Engine)
              </div>
              <p className="text-sm sm:text-[15px] leading-relaxed text-white/95">
                &ldquo;Your group has <strong>{memberCount} members</strong>, a combined budget of{' '}
                <strong>{formatINR(combinedBudget)}</strong> and{' '}
                <strong>{Math.min(vegCount, memberCount)} vegetarian preferences</strong>. Here are{' '}
                {recommendations.length} simulated restaurant combinations ranked by budget fit, dietary match, and cuisine affinity.&rdquo;
              </p>
            </div>
          </div>

          {/* 3 Recommendation Cards */}
          <div className="space-y-4">
            {recommendations.map((bundle, index) => (
              <Card key={bundle.id} className="p-5 sm:p-6 space-y-4 hover:border-[#FC8019]/40 transition">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="rounded-full bg-[#FFF0E2] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FC8019]">
                        Option {index + 1}
                      </span>
                      <span className="rounded-full bg-[#E6F5F3] px-2.5 py-0.5 text-[10px] font-bold text-[#168C83]">
                        {bundle.compatibilityScore}% Match
                      </span>
                      {bundle.rewardUnlocked && (
                        <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-[10px] font-bold text-white">
                          Hits ₹{activeCircle.rewardThreshold} Goal
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-xl font-extrabold text-[#18202B]">{bundle.title}</h3>
                    <p className="text-xs text-[#18202B]/65 mt-0.5">{bundle.subtitle}</p>
                  </div>

                  <div className="sm:text-right shrink-0">
                    <div className="font-display text-2xl font-extrabold text-[#18202B] tabular-nums">
                      {formatINR(bundle.totalPrice)}
                    </div>
                    <div
                      className={`text-xs font-bold tabular-nums ${
                        bundle.budgetRemaining >= 0 ? 'text-[#168C83]' : 'text-rose-600'
                      }`}
                    >
                      {bundle.budgetRemaining >= 0
                        ? `${formatINR(bundle.budgetRemaining)} remaining`
                        : `${formatINR(Math.abs(bundle.budgetRemaining))} over budget`}
                    </div>
                    <div className="text-[11px] text-[#18202B]/55 tabular-nums">
                      ~{formatINR(bundle.perPersonCost)} / person
                    </div>
                  </div>
                </div>

                {/* Dish list */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {bundle.items.map((entry) => (
                    <div
                      key={entry.item.id}
                      className="flex items-center justify-between gap-2 rounded-xl bg-[#FFF9F2] border border-[#18202B]/6 px-3 py-2"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <VegIndicator isVeg={entry.item.isVeg} />
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#18202B] truncate">
                            {entry.quantity}× {entry.item.name}
                          </div>
                          <div className="text-[10px] text-[#18202B]/55 truncate">{entry.restaurantName}</div>
                        </div>
                      </div>
                      <span className="text-xs font-extrabold text-[#18202B] tabular-nums shrink-0">
                        ₹{entry.lineTotal}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Score breakdown bars */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                  {[
                    { label: 'Budget Fit', val: bundle.scoreBreakdown.budgetFit },
                    { label: 'Dietary Match', val: bundle.scoreBreakdown.dietaryMatch },
                    { label: 'Cuisine Fit', val: bundle.scoreBreakdown.cuisineMatch },
                    { label: 'Variety', val: bundle.scoreBreakdown.varietyBonus },
                  ].map((s) => (
                    <div key={s.label} className="rounded-lg bg-[#F3F4F6]/80 p-2">
                      <div className="flex justify-between text-[10px] font-bold text-[#18202B]/70 mb-1">
                        <span>{s.label}</span>
                        <span className="tabular-nums">{s.val}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white overflow-hidden">
                        <div className="h-full rounded-full bg-[#168C83]" style={{ width: `${s.val}%` }} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[#18202B]/8">
                  <p className="text-xs text-[#18202B]/70 italic max-w-xl">
                    <strong>Why recommended:</strong> {bundle.explanation}
                  </p>
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => loadComboToCart(bundle)}
                    className="shrink-0"
                  >
                    <ShoppingBag size={14} /> Load into {activeCircle.name}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Swiggy MCP Integration Layer Section */}
      <section id="mcp" className="pt-4 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#168C83]">
                Swiggy Food MCP Architecture
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase border ${
                  mcpStatus.status === 'connected'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : mcpStatus.status === 'demo'
                    ? 'bg-amber-50 text-amber-800 border-amber-200'
                    : 'bg-rose-50 text-rose-700 border-rose-200'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    mcpStatus.status === 'connected'
                      ? 'bg-emerald-500'
                      : mcpStatus.status === 'demo'
                      ? 'bg-amber-500'
                      : 'bg-rose-500'
                  }`}
                />
                Status: {mcpStatus.status === 'connected' ? 'Connected' : mcpStatus.status === 'demo' ? 'Demo Mode' : 'Unavailable'}
              </span>
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold text-[#18202B]">
              Documented Swiggy MCP Service Layer
            </h2>
            <p className="text-sm text-[#18202B]/70 leading-relaxed">
              Designed against the publicly documented Swiggy Food MCP Server (
              <code className="text-xs bg-white px-1.5 py-0.5 rounded border border-[#18202B]/10">
                {SWIGGY_MCP_ENDPOINT}
              </code>
              , Streamable HTTP JSON-RPC 2.0, OAuth 2.1 + PKCE). No live credentials exist in browser code;
              all catalog calls cleanly fall back to simulated demo data.
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={handleRefreshMcp} disabled={checkingMcp}>
            <RefreshCw size={14} className={checkingMcp ? 'animate-spin' : ''} />
            Re-check Proxy Status
          </Button>
        </div>

        {/* Architecture cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-5 space-y-2">
            <PlugZap size={19} className="text-[#FC8019]" />
            <div className="font-display text-sm font-bold">Active Data Source</div>
            <div className="text-lg font-extrabold text-[#18202B]">{mcpStatus.dataSourceLabel}</div>
            <p className="text-xs text-[#18202B]/65">{mcpStatus.summary}</p>
          </Card>
          <Card className="p-5 space-y-2">
            <ShieldCheck size={19} className="text-[#168C83]" />
            <div className="font-display text-sm font-bold">Security &amp; Auth</div>
            <div className="text-lg font-extrabold text-[#18202B]">OAuth 2.1 + PKCE</div>
            <p className="text-xs text-[#18202B]/65">
              Live MCP calls must go through a secure server-side proxy (`VITE_SWIGGY_MCP_PROXY_URL`).
              API keys and tokens are never stored in frontend bundles.
            </p>
          </Card>
          <Card className="p-5 space-y-2">
            <Cpu size={19} className="text-[#18202B]" />
            <div className="font-display text-sm font-bold">Order Safety Gate</div>
            <div className="text-lg font-extrabold text-[#18202B]">Live Orders Disabled</div>
            <p className="text-xs text-[#18202B]/65">
              `place_food_order` is intentionally disabled in this prototype to guarantee zero accidental
              real-world orders or payment processing.
            </p>
          </Card>
        </div>

        {/* Tool Mapping Table */}
        <Card className="overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#18202B]/8 bg-[#FFF9F2] flex items-center justify-between">
            <span className="font-display text-sm font-bold text-[#18202B] flex items-center gap-2">
              <Database size={15} className="text-[#168C83]" />
              Documented Swiggy Food MCP Tool Mapping
            </span>
            <span className="text-[11px] font-semibold text-[#18202B]/55">
              Reference: mcp.swiggy.com/food
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F3F4F6]/60 text-[#18202B]/65 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="px-5 py-3 font-bold">Tool Name</th>
                  <th className="px-4 py-3 font-bold">Stage</th>
                  <th className="px-4 py-3 font-bold">Prototype Status</th>
                  <th className="px-5 py-3 font-bold">Description &amp; Fallback</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#18202B]/6">
                {SWIGGY_MCP_TOOLS.map((tool) => (
                  <tr key={tool.name} className="hover:bg-[#FFF9F2]/50">
                    <td className="px-5 py-3 font-mono font-semibold text-[#18202B] whitespace-nowrap">
                      {tool.name}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-[#18202B]/70">{tool.stage}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {tool.mode === 'unavailable' ? (
                        <span className="rounded-full bg-rose-50 text-rose-700 px-2 py-0.5 font-bold text-[10px]">
                          Disabled / Unavailable
                        </span>
                      ) : tool.supportedInPrototype ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 text-amber-800 px-2 py-0.5 font-bold text-[10px]">
                          <CheckCircle2 size={10} /> Demo Fallback
                        </span>
                      ) : (
                        <span className="rounded-full bg-slate-100 text-slate-600 px-2 py-0.5 font-bold text-[10px]">
                          Planned Stub
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3 text-[#18202B]/70">
                      <div>{tool.description}</div>
                      <div className="text-[11px] text-[#18202B]/50 mt-0.5">{tool.note}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </section>
    </div>
  )
}
