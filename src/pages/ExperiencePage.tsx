import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, BookOpen, Coffee, Moon, Sparkles, Sun, Users, Utensils } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { CAMPUS_DROP_ZONES } from '@/data/campusDrops'
import { Button, Card, ProvenanceBadge, SectionHeader } from '@/components/ui/primitives'
import { FoodImage } from '@/components/ui/FoodImage'

const ROUTINES = [
  {
    id: 'morning',
    time: '8:30 AM',
    title: 'Quick Hostel Tiffin',
    zoneId: 'zone-mens-hostel',
    slot: '6:30 PM',
    budgetHint: '₹100–₹130 / student',
    icon: Coffee,
    story: 'Roommates pool a quick South Indian breakfast or filter coffee order to skip individual delivery fees.',
    recommendedAction: 'Filter meals under ₹150',
    route: '/discover?budget=150',
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'lunch',
    time: '1:00 PM',
    title: 'Academic Block Lab Lunch',
    zoneId: 'zone-academic-block',
    slot: '1:30 PM',
    budgetHint: '₹150–₹200 / student',
    icon: Sun,
    story: 'Project teammates between classes schedule one batched drop near the Academic Block Area (subject to campus approval).',
    recommendedAction: 'Open Club / Team Circle',
    route: '/circles',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'club',
    time: '5:00 PM',
    title: 'Club Meeting Chai & Snacks',
    zoneId: 'zone-common-area',
    slot: '5:00 PM',
    budgetHint: '₹90–₹140 / student',
    icon: Users,
    story: 'Student clubs combine chai flasks, brownies, and sandwiches in one shared cart with upfront contribution tracking.',
    recommendedAction: 'Inspect Shared Cart Split',
    route: '/cart',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'night',
    time: '10:00 PM',
    title: 'Exam Week Night Owls',
    zoneId: 'zone-library',
    slot: '10:30 PM',
    budgetHint: '₹140–₹200 / student',
    icon: Moon,
    story: 'Five friends studying late hit the ₹1,000 group threshold together using biryani bowls, rolls, and shared fries.',
    recommendedAction: 'Run Circle Intelligence AI',
    route: '/ai-intelligence',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80',
  },
]

export function ExperiencePage() {
  const [selectedId, setSelectedId] = useState('night')
  const { updateDropSelection } = useApp()
  const navigate = useNavigate()

  const active = ROUTINES.find((r) => r.id === selectedId) ?? ROUTINES[3]
  const zone = CAMPUS_DROP_ZONES.find((z) => z.id === active.zoneId) ?? CAMPUS_DROP_ZONES[0]

  const tryRoutine = () => {
    updateDropSelection(active.zoneId, active.slot)
    navigate(active.route)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <SectionHeader
        eyebrow="Student Experience"
        badge={<ProvenanceBadge type="simulated" label="Illustrative Routines" />}
        title="Built around how campus days actually flow"
        description="Explore four illustrative student meal moments around VIT Vellore and see how Campus Circles replaces manual WhatsApp coordination with structured group flows."
      />

      {/* Routine Selector Timeline */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {ROUTINES.map((routine) => {
          const Icon = routine.icon
          const isActive = routine.id === active.id
          return (
            <button
              key={routine.id}
              onClick={() => setSelectedId(routine.id)}
              className={`text-left rounded-2xl border p-5 transition-all cursor-pointer ${
                isActive
                  ? 'border-[#FC8019] bg-white shadow-lg shadow-[#FC8019]/10 ring-1 ring-[#FC8019]/20'
                  : 'border-[#18202B]/10 bg-white/70 hover:bg-white hover:border-[#18202B]/25'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className={`h-9 w-9 rounded-xl flex items-center justify-center ${
                    isActive ? 'bg-[#FC8019] text-white' : 'bg-[#FFF0E2] text-[#FC8019]'
                  }`}
                >
                  <Icon size={18} />
                </div>
                <span className="text-xs font-bold text-[#18202B]/55 tabular-nums">{routine.time}</span>
              </div>
              <h3 className="font-display text-base font-bold text-[#18202B]">{routine.title}</h3>
              <p className="text-xs text-[#18202B]/65 mt-1">{routine.budgetHint}</p>
            </button>
          )
        })}
      </div>

      {/* Active Routine Showcase */}
      <Card className="overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-6 relative min-h-[280px]">
          <FoodImage src={active.image} alt={active.title} className="h-full w-full absolute inset-0" iconSize={44} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#18202B]/75 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 text-white">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur px-3 py-1 text-xs font-semibold">
              {zone.name} · {active.slot} (Illustrative)
            </span>
          </div>
        </div>
        <div className="lg:col-span-6 p-7 md:p-10 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FC8019]">
              <BookOpen size={14} /> {active.time} Moment
            </div>
            <h2 className="font-display text-3xl font-extrabold text-[#18202B]">{active.title}</h2>
            <p className="text-[#18202B]/72 leading-relaxed">{active.story}</p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="rounded-xl bg-[#FFF9F2] border border-[#18202B]/8 p-3.5">
                <div className="text-[11px] font-bold uppercase text-[#18202B]/50">Old Way (Hypothesis)</div>
                <div className="text-xs font-semibold text-[#18202B] mt-1">
                  Separate apps, chat lists, manual UPI splits &amp; individual fees.
                </div>
              </div>
              <div className="rounded-xl bg-[#E6F5F3]/70 border border-[#168C83]/20 p-3.5">
                <div className="text-[11px] font-bold uppercase text-[#168C83]">Campus Circles</div>
                <div className="text-xs font-semibold text-[#18202B] mt-1">
                  One invite link, upfront split totals, and shared reward progress.
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button variant="primary" size="lg" onClick={tryRoutine}>
              {active.recommendedAction}
              <ArrowRight size={16} />
            </Button>
            <Button variant="outline" size="lg" onClick={() => navigate('/discover')}>
              <Utensils size={15} />
              Browse Menus
            </Button>
          </div>
        </div>
      </Card>

      {/* Food + Dineout Ecosystem Concept */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <h2 className="font-display text-2xl md:text-3xl font-extrabold text-[#18202B]">
            Swiggy Food + Dineout Ecosystem Vision
          </h2>
          <ProvenanceBadge type="planned" label="Dineout = Future Expansion" />
        </div>
        <p className="text-sm md:text-base text-[#18202B]/70 max-w-3xl">
          The initial MVP stays tightly focused on <strong>Swiggy Food group ordering</strong>. Once validated,
          Campus Circles could naturally bridge into <strong>Swiggy Dineout</strong> for weekend celebrations and
          club dinners—keeping Dineout clearly positioned as a future opportunity, not a built integration.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6 border-[#FC8019]/25 bg-gradient-to-br from-white to-[#FFF9F2]">
            <div className="flex items-center justify-between mb-4">
              <span className="inline-flex items-center gap-2 font-display text-lg font-extrabold text-[#18202B]">
                <Utensils size={18} className="text-[#FC8019]" /> Swiggy Food (MVP Focus)
              </span>
              <ProvenanceBadge type="simulated" label="Prototype Built" />
            </div>
            <ul className="space-y-2.5 text-sm text-[#18202B]/78">
              <li>• Shared group ordering &amp; invite codes</li>
              <li>• Budget-first meal discovery (under ₹150)</li>
              <li>• Configurable group reward milestones</li>
              <li>• Transparent per-member cart contributions</li>
            </ul>
          </Card>

          <Card className="p-6 border-[#168C83]/25 bg-gradient-to-br from-white to-[#E6F5F3]/35">
            <div className="flex items-center justify-between mb-4">
              <span className="inline-flex items-center gap-2 font-display text-lg font-extrabold text-[#18202B]">
                <Sparkles size={18} className="text-[#168C83]" /> Swiggy Dineout (Future Concept)
              </span>
              <ProvenanceBadge type="planned" label="Expansion Phase" />
            </div>
            <ul className="space-y-2.5 text-sm text-[#18202B]/78">
              <li>• Student group dining offers for 4+ friends</li>
              <li>• Post-exam &amp; birthday celebration discovery</li>
              <li>• Club dinner reservation coordination</li>
              <li>• Cross-reward vouchers unlocked via Food Circles</li>
            </ul>
          </Card>
        </div>
      </section>
    </div>
  )
}
