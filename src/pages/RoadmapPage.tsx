import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Clock, Presentation, ShieldAlert } from 'lucide-react'
import { ROADMAP_PHASES } from '@/data/roadmapAndBusiness'
import { Button, Card, ProvenanceBadge, SectionHeader } from '@/components/ui/primitives'

export function RoadmapPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <SectionHeader
        eyebrow="Execution Plan · VIT Vellore Pilot"
        badge={<ProvenanceBadge type="planned" label="Planned vs In Progress" />}
        title="Six-phase rollout roadmap"
        description="A practical, approval-first execution plan spanning campus validation, prototype testing, controlled pilot operations, restaurant partnerships, and expansion."
        action={
          <Link to="/presentation">
            <Button variant="primary">
              <Presentation size={16} /> View 5-Slide Deck
            </Button>
          </Link>
        }
      />

      <div className="space-y-5">
        {ROADMAP_PHASES.map((phase) => (
          <Card key={phase.id} className="p-6 md:p-7 space-y-5">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-[#18202B]/8 pb-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#18202B] text-white px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">
                    {phase.phase}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#18202B]/60">
                    <Clock size={12} /> {phase.timeline}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                      phase.status === 'In Progress'
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : phase.status === 'Pending Approvals'
                        ? 'bg-amber-50 text-amber-800 border border-amber-200'
                        : 'bg-indigo-50 text-indigo-800 border border-indigo-200'
                    }`}
                  >
                    {phase.status}
                  </span>
                </div>
                <h2 className="font-display text-2xl font-extrabold text-[#18202B]">{phase.title}</h2>
                <p className="text-sm text-[#18202B]/72 max-w-3xl leading-relaxed">{phase.summary}</p>
              </div>
              <div className="rounded-xl bg-[#FFF9F2] border border-[#18202B]/8 px-4 py-2.5 shrink-0">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#18202B]/50">
                  {phase.costCategory}
                </div>
                <div className="font-display text-sm font-extrabold text-[#18202B] mt-0.5">
                  {phase.estimatedCostBand}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 text-xs">
              <div className="space-y-2">
                <div className="font-bold uppercase tracking-wider text-[#168C83]">Deliverables</div>
                <ul className="space-y-1.5 text-[#18202B]/78">
                  {phase.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-1.5">
                      <CheckCircle2 size={13} className="text-[#168C83] shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <div className="font-bold uppercase tracking-wider text-[#FC8019]">Dependencies</div>
                <ul className="space-y-1.5 text-[#18202B]/78">
                  {phase.dependencies.map((dep) => (
                    <li key={dep}>• {dep}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <div className="font-bold uppercase tracking-wider text-rose-700 flex items-center gap-1">
                  <ShieldAlert size={13} /> Risks &amp; Mitigations
                </div>
                <ul className="space-y-1.5 text-[#18202B]/78">
                  {phase.risks.map((risk, idx) => (
                    <li key={risk}>
                      <span className="font-semibold">Risk:</span> {risk}
                      {phase.mitigations[idx] && (
                        <div className="text-[#168C83] mt-0.5">
                          <span className="font-semibold">Mitigation:</span> {phase.mitigations[idx]}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <div className="font-bold uppercase tracking-wider text-[#18202B]">Success Metrics</div>
                <ul className="space-y-1.5 text-[#18202B]/78">
                  {phase.successMetrics.map((m) => (
                    <li key={m} className="rounded-lg bg-[#F3F4F6]/80 px-2.5 py-1.5 font-semibold">
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="rounded-2xl bg-[#18202B] text-white p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-extrabold">Ready to present this to Swiggy judges?</h3>
          <p className="text-sm text-white/70 mt-1">
            Open the polished five-slide competition deck with print-to-PDF export.
          </p>
        </div>
        <Link to="/presentation">
          <Button variant="primary" size="lg">
            Open 5-Slide Deck <ArrowRight size={16} />
          </Button>
        </Link>
      </div>
    </div>
  )
}
