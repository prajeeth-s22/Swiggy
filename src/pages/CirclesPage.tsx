import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  Copy,
  Gift,
  MapPin,
  Plus,
  ShoppingBag,
  Trash2,
  UserPlus,
  Users,
} from 'lucide-react'
import { toast } from 'sonner'
import { CAMPUS_DROP_ZONES } from '@/data/campusDrops'
import { useApp } from '@/context/AppContext'
import { formatINR } from '@/lib/utils'
import type { CircleGroup, CircleMember } from '@/types'
import { Button, Card, ProvenanceBadge, SectionHeader } from '@/components/ui/primitives'

export function CirclesPage() {
  const {
    circles,
    activeCircle,
    setActiveCircleId,
    createCircle,
    joinCircleByCode,
    addMemberToActiveCircle,
    removeMemberFromActiveCircle,
    cartSubtotal,
    progressPct,
    rewardUnlocked,
    updateRewardThreshold,
  } = useApp()
  const navigate = useNavigate()

  const [copied, setCopied] = useState(false)

  // Create circle form
  const [newName, setNewName] = useState('')
  const [newOccasion, setNewOccasion] = useState<CircleGroup['occasion']>('Late-Night Study')
  const [newDesc, setNewDesc] = useState('')
  const [newThreshold, setNewThreshold] = useState(1000)
  const [newZone, setNewZone] = useState(CAMPUS_DROP_ZONES[0].id)
  const [newTime, setNewTime] = useState(CAMPUS_DROP_ZONES[0].activeSlots[2])

  // Join circle form
  const [joinCode, setJoinCode] = useState('')
  const [joinName, setJoinName] = useState('')
  const [joinDiet, setJoinDiet] = useState<CircleMember['dietaryPref']>('Veg')
  const [joinError, setJoinError] = useState('')

  // Add member form
  const [friendName, setFriendName] = useState('')
  const [friendDiet, setFriendDiet] = useState<CircleMember['dietaryPref']>('Veg')
  const [friendBudget, setFriendBudget] = useState(180)

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(activeCircle.inviteCode)
      setCopied(true)
      toast.success(`Copied invite code ${activeCircle.inviteCode}`)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.info(`Invite code: ${activeCircle.inviteCode}`)
    }
  }

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newName.trim()) {
      toast.error('Please enter a circle name.')
      return
    }
    createCircle({
      name: newName,
      occasion: newOccasion,
      description: newDesc,
      rewardThreshold: newThreshold,
      dropZoneId: newZone,
      dropTime: newTime,
    })
    setNewName('')
    setNewDesc('')
  }

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault()
    setJoinError('')
    const res = joinCircleByCode(joinCode, joinName, joinDiet)
    if (!res.ok) {
      setJoinError(res.message)
      return
    }
    setJoinCode('')
    setJoinName('')
  }

  const handleAddFriend = (e: React.FormEvent) => {
    e.preventDefault()
    addMemberToActiveCircle(friendName, friendDiet, friendBudget)
    setFriendName('')
  }

  const activeZone = CAMPUS_DROP_ZONES.find((z) => z.id === activeCircle.selectedDropZoneId) ?? CAMPUS_DROP_ZONES[0]

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <SectionHeader
        eyebrow="Smart Group Ordering"
        badge={<ProvenanceBadge type="demo" label="Interactive Demo" />}
        title="Group Circles"
        description="Create a campus circle, invite friends with a shareable code, manage dietary preferences, and configure reward thresholds."
        action={
          <Link to="/cart">
            <Button variant={rewardUnlocked ? 'teal' : 'primary'}>
              <ShoppingBag size={16} />
              Open Shared Cart ({formatINR(cartSubtotal)})
            </Button>
          </Link>
        }
      />

      {/* Active Circle Switcher */}
      <div className="flex flex-wrap gap-3">
        {circles.map((c) => {
          const total = c.cartItems.reduce((s, ci) => s + ci.price * ci.quantity, 0)
          const isCurrent = c.id === activeCircle.id
          return (
            <button
              key={c.id}
              onClick={() => setActiveCircleId(c.id)}
              className={`rounded-2xl border px-4 py-3 text-left transition-all cursor-pointer ${
                isCurrent
                  ? 'border-[#FC8019] bg-white shadow-md shadow-[#FC8019]/10 ring-1 ring-[#FC8019]/25'
                  : 'border-[#18202B]/10 bg-white/70 hover:bg-white'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${isCurrent ? 'bg-[#FC8019]' : 'bg-[#18202B]/25'}`} />
                <span className="font-display text-sm font-extrabold text-[#18202B]">{c.name}</span>
                <span className="text-[10px] font-bold rounded bg-[#F3F4F6] px-1.5 py-0.5 text-[#18202B]/70">
                  {c.inviteCode}
                </span>
              </div>
              <div className="text-xs text-[#18202B]/60 mt-1 tabular-nums">
                {c.members.length} members · {formatINR(total)} / {formatINR(c.rewardThreshold)}
              </div>
            </button>
          )
        })}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Active Circle Detail & Members */}
        <div className="lg:col-span-7 space-y-6">
          <Card className="p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="rounded-full bg-[#FFF0E2] px-2.5 py-0.5 text-[11px] font-bold text-[#FC8019]">
                    {activeCircle.occasion}
                  </span>
                  <span className="text-xs text-[#18202B]/55 inline-flex items-center gap-1">
                    <MapPin size={12} /> {activeZone.name} · {activeCircle.selectedDropTime}
                  </span>
                </div>
                <h2 className="font-display text-2xl font-extrabold text-[#18202B]">
                  {activeCircle.name}
                </h2>
                <p className="text-sm text-[#18202B]/68 mt-1">{activeCircle.description}</p>
              </div>

              {/* Shareable invite code */}
              <div className="rounded-2xl border border-[#18202B]/12 bg-[#FFF9F2] px-4 py-3 text-center">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#18202B]/50">
                  Shareable Invite Code
                </div>
                <div className="font-display text-xl font-extrabold tracking-wider text-[#18202B] mt-0.5">
                  {activeCircle.inviteCode}
                </div>
                <button
                  onClick={copyCode}
                  className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-[#FC8019] hover:underline cursor-pointer"
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  {copied ? 'Copied!' : 'Copy Code'}
                </button>
              </div>
            </div>

            {/* Configurable Reward Threshold */}
            <div className="rounded-2xl bg-[#18202B] text-white p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/70">
                  <Gift size={14} className="text-[#FC8019]" />
                  Configurable Group Reward Threshold
                </div>
                <span className="font-display text-lg font-extrabold tabular-nums">
                  {formatINR(cartSubtotal)} / {formatINR(activeCircle.rewardThreshold)}
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-white/15 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${rewardUnlocked ? 'bg-[#168C83]' : 'bg-[#FC8019]'}`}
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <label className="flex items-center gap-3 text-xs text-white/80 flex-1">
                  <span className="whitespace-nowrap">Target threshold:</span>
                  <input
                    type="range"
                    min={400}
                    max={2000}
                    step={50}
                    value={activeCircle.rewardThreshold}
                    onChange={(e) => updateRewardThreshold(Number(e.target.value))}
                    className="w-full accent-[#FC8019]"
                  />
                  <span className="font-bold tabular-nums w-14 text-right">
                    ₹{activeCircle.rewardThreshold}
                  </span>
                </label>
                <Button size="sm" variant="primary" onClick={() => navigate('/cart')}>
                  Go to Cart <ArrowRight size={13} />
                </Button>
              </div>
            </div>

            {/* Member Roster */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-extrabold text-[#18202B] flex items-center gap-2">
                  <Users size={17} className="text-[#168C83]" />
                  Circle Members ({activeCircle.members.length})
                </h3>
                <span className="text-xs text-[#18202B]/55">
                  {activeCircle.members.filter((m) => m.dietaryPref === 'Veg').length} Veg ·{' '}
                  {activeCircle.members.filter((m) => m.dietaryPref !== 'Veg').length} Non-Veg/Egg
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeCircle.members.map((m) => {
                  const contrib = activeCircle.cartItems
                    .filter((ci) => ci.addedByMemberId === m.id)
                    .reduce((s, ci) => s + ci.price * ci.quantity, 0)
                  return (
                    <div
                      key={m.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#18202B]/8 bg-[#FFF9F2]/60 p-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          style={{ backgroundColor: m.accentColor }}
                          className="h-9 w-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                        >
                          {m.avatarInitials}
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-[#18202B] truncate flex items-center gap-1.5">
                            {m.name}
                            {m.role === 'Host' && (
                              <span className="text-[9px] uppercase font-bold rounded bg-[#FC8019]/15 text-[#FC8019] px-1.5 py-0.5">
                                Host
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-[#18202B]/60">
                            {m.dietaryPref} · Hint ₹{m.budgetHint} · Cart <strong className="tabular-nums">₹{contrib}</strong>
                          </div>
                        </div>
                      </div>
                      {activeCircle.members.length > 1 && m.role !== 'Host' && (
                        <button
                          onClick={() => removeMemberFromActiveCircle(m.id)}
                          title={`Remove ${m.name}`}
                          className="p-1.5 rounded-lg text-[#18202B]/40 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  )
                })}
              </div>

              {/* Add Friend Form */}
              <form onSubmit={handleAddFriend} className="pt-3 border-t border-[#18202B]/8 grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                <input
                  type="text"
                  value={friendName}
                  onChange={(e) => setFriendName(e.target.value)}
                  placeholder="Add friend (e.g. Student 6)"
                  className="sm:col-span-5 rounded-xl border border-[#18202B]/15 bg-white px-3 py-2 text-sm"
                />
                <select
                  value={friendDiet}
                  onChange={(e) => setFriendDiet(e.target.value as CircleMember['dietaryPref'])}
                  className="sm:col-span-3 rounded-xl border border-[#18202B]/15 bg-white px-2.5 py-2 text-sm"
                >
                  <option value="Veg">Veg</option>
                  <option value="Non-Veg">Non-Veg</option>
                  <option value="Eggetarian">Eggetarian</option>
                </select>
                <input
                  type="number"
                  min={80}
                  max={600}
                  value={friendBudget}
                  onChange={(e) => setFriendBudget(Number(e.target.value))}
                  aria-label="Member budget hint"
                  className="sm:col-span-2 rounded-xl border border-[#18202B]/15 bg-white px-2.5 py-2 text-sm tabular-nums"
                />
                <Button type="submit" size="sm" variant="teal" className="sm:col-span-2">
                  <UserPlus size={14} /> Add
                </Button>
              </form>
            </div>
          </Card>
        </div>

        {/* Right: Create & Join Circle Forms */}
        <div className="lg:col-span-5 space-y-6">
          {/* Join by Code */}
          <Card className="p-6 space-y-4">
            <h3 className="font-display text-lg font-extrabold text-[#18202B]">
              Join Existing Circle
            </h3>
            <p className="text-xs text-[#18202B]/65">
              Try sample invite codes <code className="font-bold text-[#FC8019]">VIT-OWL5</code> or{' '}
              <code className="font-bold text-[#168C83]">VIT-DES4</code>.
            </p>
            <form onSubmit={handleJoin} className="space-y-3">
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  type="text"
                  value={joinCode}
                  onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                  placeholder="Invite code (VIT-OWL5)"
                  required
                  className="rounded-xl border border-[#18202B]/15 bg-[#FFF9F2]/50 px-3 py-2.5 text-sm font-bold tracking-wide uppercase"
                />
                <select
                  value={joinDiet}
                  onChange={(e) => setJoinDiet(e.target.value as CircleMember['dietaryPref'])}
                  className="rounded-xl border border-[#18202B]/15 bg-white px-3 py-2.5 text-sm"
                >
                  <option value="Veg">Veg</option>
                  <option value="Non-Veg">Non-Veg</option>
                  <option value="Eggetarian">Eggetarian</option>
                </select>
              </div>
              <input
                type="text"
                value={joinName}
                onChange={(e) => setJoinName(e.target.value)}
                placeholder="Display name (e.g. Guest Student)"
                className="w-full rounded-xl border border-[#18202B]/15 bg-white px-3 py-2.5 text-sm"
              />
              {joinError && <p className="text-xs font-semibold text-rose-600">{joinError}</p>}
              <Button type="submit" variant="secondary" className="w-full">
                Join Circle
              </Button>
            </form>
          </Card>

          {/* Create New Circle */}
          <Card className="p-6 space-y-4">
            <h3 className="font-display text-lg font-extrabold text-[#18202B] flex items-center gap-2">
              <Plus size={18} className="text-[#FC8019]" />
              Create New Circle
            </h3>
            <form onSubmit={handleCreate} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#18202B]/70 mb-1">Circle Name</label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. M-Block Midnight Squad"
                  required
                  className="w-full rounded-xl border border-[#18202B]/15 bg-white px-3 py-2.5 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-[#18202B]/70 mb-1">Occasion</label>
                  <select
                    value={newOccasion}
                    onChange={(e) => setNewOccasion(e.target.value as CircleGroup['occasion'])}
                    className="w-full rounded-xl border border-[#18202B]/15 bg-white px-3 py-2.5 text-sm"
                  >
                    <option>Late-Night Study</option>
                    <option>Hostel Hangout</option>
                    <option>Exam Week</option>
                    <option>Club Event</option>
                    <option>Weekend Feast</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#18202B]/70 mb-1">Reward Goal (₹)</label>
                  <input
                    type="number"
                    min={300}
                    max={3000}
                    step={50}
                    value={newThreshold}
                    onChange={(e) => setNewThreshold(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#18202B]/15 bg-white px-3 py-2.5 text-sm tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-[#18202B]/70 mb-1">Drop Zone (Illustrative)</label>
                  <select
                    value={newZone}
                    onChange={(e) => {
                      const zId = e.target.value
                      setNewZone(zId)
                      const z = CAMPUS_DROP_ZONES.find((item) => item.id === zId)
                      if (z) setNewTime(z.activeSlots[0])
                    }}
                    className="w-full rounded-xl border border-[#18202B]/15 bg-white px-2.5 py-2.5 text-sm"
                  >
                    {CAMPUS_DROP_ZONES.map((z) => (
                      <option key={z.id} value={z.id}>
                        {z.shortLabel}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#18202B]/70 mb-1">Preferred Slot</label>
                  <select
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="w-full rounded-xl border border-[#18202B]/15 bg-white px-2.5 py-2.5 text-sm"
                  >
                    {(CAMPUS_DROP_ZONES.find((z) => z.id === newZone) ?? CAMPUS_DROP_ZONES[0]).activeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#18202B]/70 mb-1">Short Note</label>
                <input
                  type="text"
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Optional description"
                  className="w-full rounded-xl border border-[#18202B]/15 bg-white px-3 py-2.5 text-sm"
                />
              </div>

              <Button type="submit" variant="primary" className="w-full">
                Create Circle &amp; Generate Code
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  )
}
