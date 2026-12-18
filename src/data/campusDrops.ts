import type { CampusDropZone } from '@/types'

// Illustrative locations only. Actual delivery permissions, campus access,
// and designated handoff points require formal approval from VIT Vellore and Swiggy.
export const CAMPUS_DROP_ZONES: CampusDropZone[] = [
  {
    id: 'zone-mens-hostel',
    name: "Men's Hostel Zone",
    shortLabel: "Men's Hostel",
    description: 'Illustrative coordinated handoff perimeter near residential blocks for evening and late-night drops.',
    estimatedWalkMins: '2–4 min walk (illustrative)',
    activeSlots: ['6:30 PM', '8:00 PM', '9:30 PM', '11:00 PM'],
    approvalNote: 'Subject to VIT Vellore & Swiggy approval',
  },
  {
    id: 'zone-womens-hostel',
    name: "Women's Hostel Zone",
    shortLabel: "Women's Hostel",
    description: 'Illustrative single-batch handoff concept designed to reduce scattered gate pickups during peak dinner hours.',
    estimatedWalkMins: '2–3 min walk (illustrative)',
    activeSlots: ['6:00 PM', '7:30 PM', '8:45 PM', '9:45 PM'],
    approvalNote: 'Subject to VIT Vellore & Swiggy approval',
  },
  {
    id: 'zone-academic-block',
    name: 'Academic Block Area',
    shortLabel: 'Academic Blocks',
    description: 'Illustrative daytime zone for lab teams, club sprints, and between-lecture group lunches.',
    estimatedWalkMins: '3–5 min walk (illustrative)',
    activeSlots: ['12:30 PM', '1:30 PM', '4:30 PM', '6:00 PM'],
    approvalNote: 'Subject to VIT Vellore & Swiggy approval',
  },
  {
    id: 'zone-library',
    name: 'Library Zone',
    shortLabel: 'Library',
    description: 'Illustrative quiet-study handoff window for exam-prep groups grabbing coffee, rolls, or quick bowls.',
    estimatedWalkMins: '2–4 min walk (illustrative)',
    activeSlots: ['4:00 PM', '6:30 PM', '8:30 PM', '10:30 PM'],
    approvalNote: 'Subject to VIT Vellore & Swiggy approval',
  },
  {
    id: 'zone-common-area',
    name: 'Campus Common Area',
    shortLabel: 'Common Area',
    description: 'Illustrative open social meeting zone suitable for club gatherings, hackathon nights, and weekend hangouts.',
    estimatedWalkMins: '3–6 min walk (illustrative)',
    activeSlots: ['1:00 PM', '5:00 PM', '7:30 PM', '9:30 PM'],
    approvalNote: 'Subject to VIT Vellore & Swiggy approval',
  },
]
