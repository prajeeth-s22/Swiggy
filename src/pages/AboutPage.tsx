import { useState } from 'react'
import { CheckCircle2, Edit3, Lock, ShieldCheck, User } from 'lucide-react'
import { toast } from 'sonner'
import { useApp } from '@/context/AppContext'
import { BACKEND_STATUS } from '@/services/supabaseClient'
import { Button, Card, ProvenanceBadge, SectionHeader } from '@/components/ui/primitives'

export function AboutPage() {
  const { teamMembers, updateTeamMember } = useApp()
  const [editing, setEditing] = useState(false)

  const toggleEdit = () => {
    if (editing) toast.success('Saved team placeholders locally')
    setEditing((v) => !v)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <SectionHeader
        eyebrow="About Project"
        badge={<ProvenanceBadge type="simulated" label="Independent Student Concept" />}
        title="Swiggy Campus Circles"
        description="Created for Food for Thought 2.0 (Swiggy Innovation Competition 2026–27) with an initial pilot concept focused on VIT Vellore, Tamil Nadu."
      />

      {/* Project Facts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { k: 'Project', v: 'Swiggy Campus Circles' },
          { k: 'Competition', v: 'Food for Thought 2.0' },
          { k: 'Institution', v: 'VIT Vellore' },
          { k: 'Backend Mode', v: BACKEND_STATUS.mode },
        ].map((item) => (
          <Card key={item.k} className="p-5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#18202B]/50">{item.k}</div>
            <div className="font-display text-lg font-extrabold text-[#18202B] mt-1">{item.v}</div>
          </Card>
        ))}
      </div>

      {/* Editable Team Member Placeholders */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#18202B]">
              Team &amp; Contributors (Editable Placeholders)
            </h2>
            <p className="text-sm text-[#18202B]/65 mt-0.5">
              No fictional team names or achievements are included. Customize these fields locally before your presentation.
            </p>
          </div>
          <Button variant={editing ? 'teal' : 'outline'} size="sm" onClick={toggleEdit}>
            <Edit3 size={14} /> {editing ? 'Save Placeholders' : 'Edit Team Details'}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {teamMembers.map((m) => (
            <Card key={m.id} className="p-6 space-y-3">
              <div className="h-10 w-10 rounded-full bg-[#FFF0E2] text-[#FC8019] flex items-center justify-center">
                <User size={18} />
              </div>
              {editing ? (
                <div className="space-y-2.5 text-xs">
                  <input
                    value={m.name}
                    onChange={(e) => updateTeamMember(m.id, { name: e.target.value })}
                    className="w-full rounded-lg border border-[#18202B]/15 px-2.5 py-1.5 font-bold"
                  />
                  <input
                    value={m.role}
                    onChange={(e) => updateTeamMember(m.id, { role: e.target.value })}
                    className="w-full rounded-lg border border-[#18202B]/15 px-2.5 py-1.5"
                  />
                  <input
                    value={m.branch}
                    onChange={(e) => updateTeamMember(m.id, { branch: e.target.value })}
                    className="w-full rounded-lg border border-[#18202B]/15 px-2.5 py-1.5"
                  />
                  <input
                    value={m.emailPlaceholder}
                    onChange={(e) => updateTeamMember(m.id, { emailPlaceholder: e.target.value })}
                    className="w-full rounded-lg border border-[#18202B]/15 px-2.5 py-1.5"
                  />
                  <textarea
                    rows={2}
                    value={m.contribution}
                    onChange={(e) => updateTeamMember(m.id, { contribution: e.target.value })}
                    className="w-full rounded-lg border border-[#18202B]/15 px-2.5 py-1.5"
                  />
                </div>
              ) : (
                <div className="space-y-1">
                  <h3 className="font-display text-lg font-extrabold text-[#18202B]">{m.name}</h3>
                  <div className="text-xs font-bold text-[#FC8019]">{m.role}</div>
                  <div className="text-xs text-[#18202B]/65">{m.branch}</div>
                  <div className="text-xs text-[#168C83] font-medium pt-1">{m.emailPlaceholder}</div>
                  <p className="text-xs text-[#18202B]/65 pt-2 leading-relaxed">{m.contribution}</p>
                </div>
              )}
            </Card>
          ))}
        </div>
      </section>

      {/* Privacy, Safety & Compliance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-2 font-display text-lg font-extrabold text-[#18202B]">
            <ShieldCheck size={20} className="text-[#168C83]" />
            Privacy, Safety &amp; Competition Compliance
          </div>
          <ul className="space-y-2.5 text-sm text-[#18202B]/78">
            {[
              'Zero real payments or live order placement anywhere in the app',
              'Zero unnecessary personal information collected in surveys',
              'Anonymized survey dataset stored locally unless CSV exported',
              'Clear distinction between Demo Data, Hypotheses, and Validated Entries',
              'No claim of official Swiggy or VIT Vellore endorsement or approval',
              'Original Campus Circles visual mark (no proprietary Swiggy logo)',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#168C83] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-6 space-y-4 bg-[#FFF9F2]">
          <div className="flex items-center gap-2 font-display text-lg font-extrabold text-[#18202B]">
            <Lock size={18} className="text-[#FC8019]" />
            Private Judge Preview Support
          </div>
          <p className="text-sm text-[#18202B]/75 leading-relaxed">
            For private competition sharing, keep deployment access restricted using platform-level
            password protection (such as Vercel or Netlify deployment auth) and avoid indexing public
            search engines.
          </p>
          <p className="text-xs text-[#18202B]/65 leading-relaxed">
            This repository also supports an optional <code>VITE_DEMO_PASSCODE</code> preview gate for
            quick judge presentations, though true security should always live at the hosting layer.
            See <code>.env.example</code> and <code>README.md</code> for setup details.
          </p>
        </Card>
      </div>
    </div>
  )
}
