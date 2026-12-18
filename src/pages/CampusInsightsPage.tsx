import { useMemo, useRef, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  AlertCircle,
  ClipboardList,
  Download,
  RefreshCw,
  Trash2,
  Upload,
} from 'lucide-react'
import { toast } from 'sonner'
import { SURVEY_DESIRED_FEATURES, SURVEY_PROBLEMS } from '@/data/demoSurveyData'
import { CAMPUS_DROP_ZONES } from '@/data/campusDrops'
import { useApp } from '@/context/AppContext'
import { downloadFile } from '@/lib/utils'
import { exportSurveyToCsv, importSurveyFromCsv } from '@/services/csvService'
import type { SurveyResponse } from '@/types'
import { Button, Card, ProvenanceBadge, SectionHeader } from '@/components/ui/primitives'

const CHART_COLORS = ['#FC8019', '#168C83', '#18202B', '#D97706', '#6366F1', '#64748B']

function countBy<T extends string>(items: T[]) {
  const map = new Map<string, number>()
  items.forEach((v) => map.set(v, (map.get(v) ?? 0) + 1))
  return Array.from(map.entries()).map(([name, value]) => ({ name, value }))
}

export function CampusInsightsPage() {
  const {
    surveyResponses,
    addSurveyResponse,
    importSurveyResponses,
    clearDemoSurveyData,
    restoreDemoSurveyData,
  } = useApp()

  const [tab, setTab] = useState<'dashboard' | 'survey'>('dashboard')
  const [sourceFilter, setSourceFilter] = useState<'all' | 'actual' | 'demo'>('all')
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Survey Form State (All 13 fields + open-ended)
  const [academicYear, setAcademicYear] = useState<SurveyResponse['academicYear']>('3rd Year')
  const [livingType, setLivingType] = useState<SurveyResponse['livingType']>('Hosteller')
  const [orderingFrequency, setOrderingFrequency] = useState<SurveyResponse['orderingFrequency']>('1–2x / week')
  const [avgOrderBudget, setAvgOrderBudget] = useState<SurveyResponse['avgOrderBudget']>('₹120–₹200')
  const [groupOrderingHabit, setGroupOrderingHabit] = useState<SurveyResponse['groupOrderingHabit']>('Often')
  const [mainProblems, setMainProblems] = useState<string[]>([SURVEY_PROBLEMS[0]])
  const [deliveryFeeSensitivity, setDeliveryFeeSensitivity] = useState<1 | 2 | 3 | 4 | 5>(4)
  const [movConcern, setMovConcern] = useState<SurveyResponse['movConcern']>('High')
  const [whatsappCoordination, setWhatsappCoordination] = useState<SurveyResponse['whatsappCoordination']>('Yes, weekly')
  const [sharedCartInterest, setSharedCartInterest] = useState<1 | 2 | 3 | 4 | 5>(5)
  const [groupRewardInterest, setGroupRewardInterest] = useState<1 | 2 | 3 | 4 | 5>(5)
  const [preferredDropZone, setPreferredDropZone] = useState<string>(CAMPUS_DROP_ZONES[0].name)
  const [desiredFeatures, setDesiredFeatures] = useState<string[]>([SURVEY_DESIRED_FEATURES[0], SURVEY_DESIRED_FEATURES[1]])
  const [openFeedback, setOpenFeedback] = useState('')

  const actualCount = surveyResponses.filter((r) => r.source === 'actual').length
  const demoCount = surveyResponses.filter((r) => r.source === 'demo').length

  const scopedResponses = useMemo(() => {
    if (sourceFilter === 'actual') return surveyResponses.filter((r) => r.source === 'actual')
    if (sourceFilter === 'demo') return surveyResponses.filter((r) => r.source === 'demo')
    return surveyResponses
  }, [surveyResponses, sourceFilter])

  const analytics = useMemo(() => {
    const n = scopedResponses.length
    if (n === 0) {
      return {
        n: 0,
        avgFeeSensitivity: 0,
        avgSharedCartInterest: 0,
        avgRewardInterest: 0,
        whatsappWeeklyPct: 0,
        livingData: [],
        freqData: [],
        budgetData: [],
        groupData: [],
        featureData: [],
      }
    }

    const avg = (arr: number[]) => arr.reduce((a, b) => a + b, 0) / n
    const whatsappWeekly = scopedResponses.filter((r) => r.whatsappCoordination === 'Yes, weekly').length

    const featureMap = new Map<string, number>()
    scopedResponses.forEach((r) =>
      r.desiredFeatures.forEach((f) => featureMap.set(f, (featureMap.get(f) ?? 0) + 1))
    )

    return {
      n,
      avgFeeSensitivity: Number(avg(scopedResponses.map((r) => r.deliveryFeeSensitivity)).toFixed(1)),
      avgSharedCartInterest: Number(avg(scopedResponses.map((r) => r.sharedCartInterest)).toFixed(1)),
      avgRewardInterest: Number(avg(scopedResponses.map((r) => r.groupRewardInterest)).toFixed(1)),
      whatsappWeeklyPct: Math.round((whatsappWeekly / n) * 100),
      livingData: countBy(scopedResponses.map((r) => r.livingType)),
      freqData: countBy(scopedResponses.map((r) => r.orderingFrequency)),
      budgetData: countBy(scopedResponses.map((r) => r.avgOrderBudget)),
      groupData: countBy(scopedResponses.map((r) => r.groupOrderingHabit)),
      featureData: Array.from(featureMap.entries())
        .map(([name, value]) => ({ name: name.length > 26 ? `${name.slice(0, 26)}…` : name, fullName: name, value }))
        .sort((a, b) => b.value - a.value),
    }
  }, [scopedResponses])

  const handleToggleArray = (current: string[], val: string, setter: (next: string[]) => void) => {
    setter(current.includes(val) ? current.filter((i) => i !== val) : [...current, val])
  }

  const handleSubmitSurvey = (e: React.FormEvent) => {
    e.preventDefault()
    addSurveyResponse({
      academicYear,
      livingType,
      orderingFrequency,
      avgOrderBudget,
      groupOrderingHabit,
      mainProblems,
      deliveryFeeSensitivity,
      movConcern,
      whatsappCoordination,
      sharedCartInterest,
      groupRewardInterest,
      preferredDropZone,
      desiredFeatures,
      openFeedback: openFeedback.trim(),
    })
    setOpenFeedback('')
    setTab('dashboard')
  }

  const handleExportCsv = () => {
    const csv = exportSurveyToCsv(scopedResponses)
    downloadFile(csv, `vit-campus-circles-survey-${sourceFilter}.csv`, 'text/csv;charset=utf-8;')
    toast.success(`Exported ${scopedResponses.length} responses to CSV`)
  }

  const handleImportCsv = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const text = await file.text()
    const { imported, errors } = importSurveyFromCsv(text)
    if (errors.length > 0) {
      toast.warning(`Imported with ${errors.length} warning(s)`, { description: errors[0] })
    }
    if (imported.length > 0) {
      importSurveyResponses(imported, false)
    } else {
      toast.error('No valid rows found in CSV.')
    }
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <SectionHeader
        eyebrow="Campus Primary Research · VIT Vellore"
        badge={
          <div className="flex flex-wrap gap-2">
            <ProvenanceBadge
              type={actualCount > 0 ? 'validated' : 'demo'}
              label={actualCount > 0 ? `${actualCount} Validated Entries` : 'Showing Sample Data Only'}
            />
            {demoCount > 0 && <ProvenanceBadge type="demo" label={`${demoCount} Sample Rows`} />}
          </div>
        }
        title="Campus Intelligence &amp; Survey Lab"
        description="Collect anonymized VIT Vellore student responses and inspect live distributions. Sample entries are strictly tagged as demo data so primary research integrity stays airtight."
        action={
          <div className="flex flex-wrap gap-2">
            <Button
              variant={tab === 'dashboard' ? 'secondary' : 'outline'}
              onClick={() => setTab('dashboard')}
            >
              Dashboard
            </Button>
            <Button
              variant={tab === 'survey' ? 'primary' : 'outline'}
              onClick={() => setTab('survey')}
            >
              <ClipboardList size={15} /> Take Survey
            </Button>
          </div>
        }
      />

      {/* Research Integrity Disclosure */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50/90 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5 text-xs text-amber-950">
          <AlertCircle size={16} className="shrink-0 mt-0.5 text-amber-700" />
          <div>
            <strong>Research Integrity Notice:</strong> Initial responses ({demoCount} rows) are clearly labeled{' '}
            <strong>illustrative sample data</strong> created to demonstrate the analytics interface — NOT real VIT Vellore survey findings.
            Submitting the form or importing a CSV records entries tagged as <strong>actual/validated</strong> (anonymized, stored locally).
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <input ref={fileInputRef} type="file" accept=".csv" onChange={handleImportCsv} className="hidden" />
          <Button size="sm" variant="outline" onClick={() => fileInputRef.current?.click()}>
            <Upload size={13} /> Import CSV
          </Button>
          <Button size="sm" variant="outline" onClick={handleExportCsv}>
            <Download size={13} /> Export CSV
          </Button>
        </div>
      </div>

      {tab === 'survey' ? (
        <Card className="p-6 md:p-8 max-w-4xl">
          <div className="mb-6">
            <h2 className="font-display text-2xl font-extrabold text-[#18202B]">
              Anonymized VIT Vellore Student Food Survey
            </h2>
            <p className="text-sm text-[#18202B]/65 mt-1">
              Zero personal identifiers collected (no name, email, phone, or room number).
            </p>
          </div>

          <form onSubmit={handleSubmitSurvey} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#18202B]/75 mb-1">1. Academic Year</label>
                <select value={academicYear} onChange={(e) => setAcademicYear(e.target.value as SurveyResponse['academicYear'])} className="w-full rounded-xl border border-[#18202B]/15 bg-white px-3 py-2.5 text-sm">
                  {['1st Year', '2nd Year', '3rd Year', '4th Year', 'PG / Research'].map((v) => <option key={v}>{v}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#18202B]/75 mb-1">2. Living Type</label>
                <select value={livingType} onChange={(e) => setLivingType(e.target.value as SurveyResponse['livingType'])} className="w-full rounded-xl border border-[#18202B]/15 bg-white px-3 py-2.5 text-sm">
                  <option>Hosteller</option>
                  <option>Day Scholar</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#18202B]/75 mb-1">3. Ordering Frequency</label>
                <select value={orderingFrequency} onChange={(e) => setOrderingFrequency(e.target.value as SurveyResponse['orderingFrequency'])} className="w-full rounded-xl border border-[#18202B]/15 bg-white px-3 py-2.5 text-sm">
                  {['Daily', '3–5x / week', '1–2x / week', '2–3x / month', 'Rarely'].map((v) => <option key={v}>{v}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#18202B]/75 mb-1">4. Average Order Budget</label>
                <select value={avgOrderBudget} onChange={(e) => setAvgOrderBudget(e.target.value as SurveyResponse['avgOrderBudget'])} className="w-full rounded-xl border border-[#18202B]/15 bg-white px-3 py-2.5 text-sm">
                  {['Under ₹120', '₹120–₹200', '₹200–₹350', '₹350–₹500', 'Above ₹500'].map((v) => <option key={v}>{v}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#18202B]/75 mb-1">5. Group Ordering Habit</label>
                <select value={groupOrderingHabit} onChange={(e) => setGroupOrderingHabit(e.target.value as SurveyResponse['groupOrderingHabit'])} className="w-full rounded-xl border border-[#18202B]/15 bg-white px-3 py-2.5 text-sm">
                  {['Almost always', 'Often', 'Sometimes', 'Rarely', 'Never'].map((v) => <option key={v}>{v}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#18202B]/75 mb-1">8. MOV Concern</label>
                <select value={movConcern} onChange={(e) => setMovConcern(e.target.value as SurveyResponse['movConcern'])} className="w-full rounded-xl border border-[#18202B]/15 bg-white px-3 py-2.5 text-sm">
                  {['Very high', 'High', 'Moderate', 'Low'].map((v) => <option key={v}>{v}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#18202B]/75 mb-2">6. Main Food Delivery Problems (select all that apply)</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SURVEY_PROBLEMS.map((prob) => (
                  <label key={prob} className="flex items-center gap-2.5 rounded-xl border border-[#18202B]/10 bg-[#FFF9F2]/50 px-3 py-2.5 text-xs font-medium cursor-pointer hover:border-[#FC8019]">
                    <input
                      type="checkbox"
                      checked={mainProblems.includes(prob)}
                      onChange={() => handleToggleArray(mainProblems, prob, setMainProblems)}
                      className="accent-[#FC8019]"
                    />
                    {prob}
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-xl border border-[#18202B]/10 p-3.5">
                <label className="block text-xs font-bold text-[#18202B] mb-2">
                  7. Delivery Fee Sensitivity: <span className="text-[#FC8019]">{deliveryFeeSensitivity}/5</span>
                </label>
                <input type="range" min={1} max={5} value={deliveryFeeSensitivity} onChange={(e) => setDeliveryFeeSensitivity(Number(e.target.value) as 1 | 2 | 3 | 4 | 5)} className="w-full accent-[#FC8019]" />
              </div>
              <div className="rounded-xl border border-[#18202B]/10 p-3.5">
                <label className="block text-xs font-bold text-[#18202B] mb-2">
                  10. Shared Cart Interest: <span className="text-[#168C83]">{sharedCartInterest}/5</span>
                </label>
                <input type="range" min={1} max={5} value={sharedCartInterest} onChange={(e) => setSharedCartInterest(Number(e.target.value) as 1 | 2 | 3 | 4 | 5)} className="w-full accent-[#168C83]" />
              </div>
              <div className="rounded-xl border border-[#18202B]/10 p-3.5">
                <label className="block text-xs font-bold text-[#18202B] mb-2">
                  11. Group Reward Interest: <span className="text-[#168C83]">{groupRewardInterest}/5</span>
                </label>
                <input type="range" min={1} max={5} value={groupRewardInterest} onChange={(e) => setGroupRewardInterest(Number(e.target.value) as 1 | 2 | 3 | 4 | 5)} className="w-full accent-[#168C83]" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#18202B]/75 mb-1">9. WhatsApp Group Order Coordination</label>
                <select value={whatsappCoordination} onChange={(e) => setWhatsappCoordination(e.target.value as SurveyResponse['whatsappCoordination'])} className="w-full rounded-xl border border-[#18202B]/15 bg-white px-3 py-2.5 text-sm">
                  {['Yes, weekly', 'Yes, occasionally', 'Rarely', 'Never'].map((v) => <option key={v}>{v}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#18202B]/75 mb-1">12. Preferred Campus Handoff (Illustrative)</label>
                <select value={preferredDropZone} onChange={(e) => setPreferredDropZone(e.target.value)} className="w-full rounded-xl border border-[#18202B]/15 bg-white px-3 py-2.5 text-sm">
                  {CAMPUS_DROP_ZONES.map((z) => <option key={z.id} value={z.name}>{z.name}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#18202B]/75 mb-2">13. Desired Swiggy Student Features</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SURVEY_DESIRED_FEATURES.map((feat) => (
                  <label key={feat} className="flex items-center gap-2.5 rounded-xl border border-[#18202B]/10 bg-[#FFF9F2]/50 px-3 py-2.5 text-xs font-medium cursor-pointer hover:border-[#168C83]">
                    <input
                      type="checkbox"
                      checked={desiredFeatures.includes(feat)}
                      onChange={() => handleToggleArray(desiredFeatures, feat, setDesiredFeatures)}
                      className="accent-[#168C83]"
                    />
                    {feat}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#18202B]/75 mb-1.5">
                Open-ended: What is one thing you wish Swiggy would build for college students?
              </label>
              <textarea
                rows={3}
                value={openFeedback}
                onChange={(e) => setOpenFeedback(e.target.value)}
                placeholder="Share your idea (avoid adding personal details)..."
                className="w-full rounded-xl border border-[#18202B]/15 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#FC8019]/30"
              />
            </div>

            <div className="flex gap-3">
              <Button type="submit" size="lg" variant="primary">
                Submit Anonymized Response
              </Button>
              <Button type="button" size="lg" variant="outline" onClick={() => setTab('dashboard')}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      ) : (
        <>
          {/* Source Filter & Methodology Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'all', label: `All (${surveyResponses.length})` },
                { id: 'actual', label: `Validated Only (${actualCount})` },
                { id: 'demo', label: `Sample Demo Only (${demoCount})` },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setSourceFilter(f.id as 'all' | 'actual' | 'demo')}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold border transition cursor-pointer ${
                    sourceFilter === f.id
                      ? 'bg-[#18202B] text-white border-[#18202B]'
                      : 'bg-white text-[#18202B]/75 border-[#18202B]/15 hover:border-[#18202B]/35'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              {demoCount > 0 ? (
                <Button size="sm" variant="danger" onClick={clearDemoSurveyData}>
                  <Trash2 size={13} /> Clear Sample Data
                </Button>
              ) : (
                <Button size="sm" variant="outline" onClick={restoreDemoSurveyData}>
                  <RefreshCw size={13} /> Restore Sample Data
                </Button>
              )}
            </div>
          </div>

          {analytics.n === 0 ? (
            <Card className="p-12 text-center space-y-3">
              <h3 className="font-display text-lg font-bold text-[#18202B]">No responses in this view</h3>
              <p className="text-sm text-[#18202B]/65">
                Submit a real anonymized response via the Survey tab or import a CSV to see validated insights here.
              </p>
              <Button variant="primary" onClick={() => setTab('survey')}>
                Open Survey Form
              </Button>
            </Card>
          ) : (
            <>
              {/* KPI Insight Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="p-5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#18202B]/55">Sample Size (n)</div>
                  <div className="font-display text-3xl font-extrabold text-[#18202B] mt-1 tabular-nums">{analytics.n}</div>
                  <div className="text-xs text-[#18202B]/60 mt-1">
                    Target Phase 1: 150–300 students
                  </div>
                </Card>
                <Card className="p-5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#18202B]/55">Delivery Fee Sensitivity</div>
                  <div className="font-display text-3xl font-extrabold text-[#FC8019] mt-1 tabular-nums">{analytics.avgFeeSensitivity} / 5</div>
                  <div className="text-xs text-[#18202B]/60 mt-1">Mean rating in current view</div>
                </Card>
                <Card className="p-5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#18202B]/55">Shared Cart Interest</div>
                  <div className="font-display text-3xl font-extrabold text-[#168C83] mt-1 tabular-nums">{analytics.avgSharedCartInterest} / 5</div>
                  <div className="text-xs text-[#18202B]/60 mt-1">Reward interest: {analytics.avgRewardInterest}/5</div>
                </Card>
                <Card className="p-5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#18202B]/55">Weekly WhatsApp Coord.</div>
                  <div className="font-display text-3xl font-extrabold text-[#18202B] mt-1 tabular-nums">{analytics.whatsappWeeklyPct}%</div>
                  <div className="text-xs text-[#18202B]/60 mt-1">Manually coordinate weekly</div>
                </Card>
              </div>

              {/* Charts Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-5 space-y-3">
                  <h3 className="font-display text-base font-extrabold text-[#18202B]">Hosteller vs Day Scholar</h3>
                  <div className="h-60">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={analytics.livingData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={4}>
                          {analytics.livingData.map((entry, idx) => (
                            <Cell key={entry.name} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex justify-center gap-6 text-xs font-semibold">
                    {analytics.livingData.map((d, idx) => (
                      <span key={d.name} className="inline-flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: CHART_COLORS[idx % CHART_COLORS.length] }} />
                        {d.name}: {d.value}
                      </span>
                    ))}
                  </div>
                </Card>

                <Card className="p-5 space-y-3">
                  <h3 className="font-display text-base font-extrabold text-[#18202B]">Ordering Frequency</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={analytics.freqData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                        <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                        <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                        <Tooltip />
                        <Bar dataKey="value" fill="#FC8019" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </Card>

                <Card className="p-5 space-y-3">
                  <h3 className="font-display text-base font-extrabold text-[#18202B]">Average Budget Distribution</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={analytics.budgetData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                        <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                        <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                        <Tooltip />
                        <Bar dataKey="value" fill="#168C83" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </Card>

                <Card className="p-5 space-y-3">
                  <h3 className="font-display text-base font-extrabold text-[#18202B]">Desired Feature Demand</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={analytics.featureData} layout="vertical" margin={{ left: 10 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                        <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11 }} />
                        <YAxis type="category" dataKey="name" width={150} tick={{ fontSize: 10 }} />
                        <Tooltip />
                        <Bar dataKey="value" fill="#18202B" radius={[0, 8, 8, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </Card>
              </div>

              {/* Open-ended Voices */}
              <Card className="p-6 space-y-4">
                <h3 className="font-display text-lg font-extrabold text-[#18202B]">
                  Student Wishlist Responses
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {scopedResponses
                    .filter((r) => r.openFeedback)
                    .slice(0, 6)
                    .map((r) => (
                      <div key={r.id} className="rounded-xl border border-[#18202B]/8 bg-[#FFF9F2] p-4 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold text-[#18202B]/65">
                            {r.academicYear} · {r.livingType}
                          </span>
                          <ProvenanceBadge
                            type={r.source === 'actual' ? 'validated' : 'demo'}
                            label={r.source === 'actual' ? 'Actual' : 'Sample'}
                          />
                        </div>
                        <p className="text-xs text-[#18202B]/80 leading-relaxed">&ldquo;{r.openFeedback}&rdquo;</p>
                      </div>
                    ))}
                </div>
              </Card>
            </>
          )}
        </>
      )}
    </div>
  )
}
