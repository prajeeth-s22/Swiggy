import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Gift,
  MapPin,
  Minus,
  Plus,
  Sparkles,
  Trash2,
  Users,
} from 'lucide-react'
import { CAMPUS_DROP_ZONES } from '@/data/campusDrops'
import { getMenuItemById } from '@/data/restaurants'
import { useApp } from '@/context/AppContext'
import { formatINR } from '@/lib/utils'
import { Button, Card, ProvenanceBadge, SectionHeader, VegIndicator } from '@/components/ui/primitives'
import { FoodImage } from '@/components/ui/FoodImage'

const QUICK_TOPUPS = [
  { menuItemId: 'm-hrs-3', memberHint: 'Shared Top-Up' }, // Classic Masala Fries Tub ₹101 — hits ₹1,000 exact!
  { menuItemId: 'm-bcb-2', memberHint: 'Dessert Split' }, // Dark Fudge Brownie Box ₹125
  { menuItemId: 'm-tev-4', memberHint: 'Study Fuel' }, // Filter Coffee Flask ₹95
]

const ORDER_STAGES = [
  { stage: 1, title: 'Simulated Order Placed', desc: 'Shared cart locked; member split summary recorded.' },
  { stage: 2, title: 'Kitchen Batching (Demo)', desc: 'Items grouped with member tags for quick sorting.' },
  { stage: 3, title: 'En Route to Drop Zone', desc: 'Consolidated campus handoff window active.' },
  { stage: 4, title: 'Ready at Illustrative Zone', desc: 'Simulated handoff complete — zero real payment charged.' },
]

export function SharedCartPage() {
  const {
    activeCircle,
    cartSubtotal,
    amountToThreshold,
    progressPct,
    unlockedTier,
    rewardUnlocked,
    memberContributions,
    updateCartItemQuantity,
    removeCartItem,
    clearActiveCart,
    addItemToCart,
    updateDropSelection,
    updateRewardThreshold,
    lastConfirmation,
    confirmSimulatedOrder,
    advanceOrderStage,
    dismissConfirmation,
  } = useApp()

  const [quickAddMemberId, setQuickAddMemberId] = useState<string>(activeCircle.members[0]?.id ?? '')

  const selectedZone =
    CAMPUS_DROP_ZONES.find((z) => z.id === activeCircle.selectedDropZoneId) ?? CAMPUS_DROP_ZONES[0]

  const deliveryFeeBefore = activeCircle.members.length * 35 // Illustrative solo fees combined
  const deliveryFeeAfter = unlockedTier?.freeDelivery ? 0 : 29
  const discountAmount = unlockedTier?.discountAmount ?? 0
  const finalTotal = Math.max(0, cartSubtotal - discountAmount + deliveryFeeAfter)
  const totalSavings = discountAmount + Math.max(0, deliveryFeeBefore - deliveryFeeAfter)

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <SectionHeader
        eyebrow={`Shared Cart · ${activeCircle.name}`}
        badge={<ProvenanceBadge type="simulated" label="No Real Payments" />}
        title="One cart, live member splits"
        description="Track every friend's contribution upfront, cross the configurable reward threshold, select an illustrative Campus Drops zone, and simulate order confirmation."
        action={
          <div className="flex flex-wrap gap-2">
            <Link to="/discover">
              <Button variant="outline">
                <Plus size={15} /> Add More Dishes
              </Button>
            </Link>
            <Link to="/ai-intelligence">
              <Button variant="secondary">
                <Sparkles size={15} /> Ask Circle AI
              </Button>
            </Link>
          </div>
        }
      />

      {/* Simulated Order Confirmation Banner */}
      {lastConfirmation && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl border-2 border-[#168C83] bg-white p-6 shadow-xl shadow-[#168C83]/10 space-y-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#168C83] px-3 py-1 text-xs font-bold text-white">
                  <CheckCircle2 size={13} /> Simulated Order Confirmed
                </span>
                <span className="text-xs font-bold text-[#18202B]/55">{lastConfirmation.orderId}</span>
                <ProvenanceBadge type="simulated" label="Demo Only · ₹0 Charged" />
              </div>
              <h2 className="font-display text-2xl font-extrabold text-[#18202B]">
                {lastConfirmation.groupName} → {lastConfirmation.dropZoneName}
              </h2>
              <p className="text-sm text-[#18202B]/68">
                Illustrative slot: <strong>{lastConfirmation.dropTime}</strong> · {lastConfirmation.memberCount} members ·
                Final simulated total: <strong className="tabular-nums">{formatINR(lastConfirmation.finalTotal)}</strong>
              </p>
            </div>
            <div className="flex gap-2">
              {lastConfirmation.statusStage < 4 && (
                <Button size="sm" variant="teal" onClick={advanceOrderStage}>
                  Advance Demo Status <ArrowRight size={13} />
                </Button>
              )}
              <Button size="sm" variant="ghost" onClick={dismissConfirmation}>
                Dismiss
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {ORDER_STAGES.map((st) => {
              const done = lastConfirmation.statusStage >= st.stage
              return (
                <div
                  key={st.stage}
                  className={`rounded-2xl border p-3.5 transition-all ${
                    done
                      ? 'border-[#168C83]/40 bg-[#E6F5F3]/60'
                      : 'border-[#18202B]/8 bg-[#F3F4F6]/50 opacity-65'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`h-5 w-5 rounded-full text-[10px] font-bold flex items-center justify-center ${
                        done ? 'bg-[#168C83] text-white' : 'bg-[#18202B]/20 text-[#18202B]'
                      }`}
                    >
                      {done ? '✓' : st.stage}
                    </span>
                    <span className="text-xs font-bold text-[#18202B]">{st.title}</span>
                  </div>
                  <p className="text-[11px] text-[#18202B]/65">{st.desc}</p>
                </div>
              )
            })}
          </div>
        </motion.div>
      )}

      {/* Animated Reward Milestone Progress Banner */}
      <Card
        className={`p-6 transition-colors ${
          rewardUnlocked
            ? 'bg-gradient-to-r from-[#168C83] to-[#0F6C65] text-white border-[#168C83]'
            : 'bg-[#18202B] text-white border-[#18202B]'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/80">
              <Gift size={15} className={rewardUnlocked ? 'text-amber-300' : 'text-[#FC8019]'} />
              {rewardUnlocked ? 'Group Reward Unlocked!' : 'Group Reward Progress'}
            </div>
            <div className="font-display text-3xl font-extrabold tabular-nums">
              {formatINR(cartSubtotal)}
              <span className="text-base font-medium text-white/65 ml-2">
                of {formatINR(activeCircle.rewardThreshold)} illustrative target
              </span>
            </div>
            <p className="text-sm text-white/85">
              {rewardUnlocked
                ? `Unlocked "${unlockedTier?.label ?? 'Circle Unlock'}": ${unlockedTier?.perkText ?? 'Simulated free delivery + discount'}.`
                : `Add just ${formatINR(amountToThreshold)} more to unlock free delivery + ₹120 illustrative group reward.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-xs">
              <span className="text-white/75">Goal:</span>
              <input
                type="number"
                min={300}
                max={3000}
                step={50}
                value={activeCircle.rewardThreshold}
                onChange={(e) => updateRewardThreshold(Number(e.target.value))}
                className="w-20 rounded-lg bg-white/15 px-2 py-1 font-bold text-white tabular-nums focus:outline-none"
              />
            </label>
          </div>
        </div>

        <div className="h-3.5 w-full rounded-full bg-white/15 overflow-hidden relative">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className={`h-full rounded-full ${rewardUnlocked ? 'bg-amber-300' : 'bg-[#FC8019]'}`}
          />
        </div>

        <div className="mt-2.5 flex flex-wrap justify-between text-[11px] text-white/75 tabular-nums">
          <span>₹0</span>
          <span>Starter ₹500</span>
          <span className="font-bold text-white">Circle Unlock ₹{activeCircle.rewardThreshold}</span>
          <span>Feast ₹1,500</span>
        </div>
      </Card>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Cart Items + Quick Top-Ups */}
        <div className="lg:col-span-7 space-y-6">
          <Card className="p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-extrabold text-[#18202B]">
                Shared Basket ({activeCircle.cartItems.reduce((s, ci) => s + ci.quantity, 0)} items)
              </h2>
              {activeCircle.cartItems.length > 0 && (
                <button
                  onClick={clearActiveCart}
                  className="text-xs font-semibold text-rose-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 size={13} /> Clear Cart
                </button>
              )}
            </div>

            {activeCircle.cartItems.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#18202B]/20 bg-[#FFF9F2] p-10 text-center space-y-3">
                <p className="font-display text-lg font-bold text-[#18202B]">Your shared cart is empty</p>
                <p className="text-sm text-[#18202B]/65">
                  Browse simulated restaurants or load a balanced group combo from Circle Intelligence.
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  <Link to="/discover">
                    <Button variant="primary">Browse Discover</Button>
                  </Link>
                  <Link to="/ai-intelligence">
                    <Button variant="outline">Run Circle AI</Button>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="divide-y divide-[#18202B]/8">
                {activeCircle.cartItems.map((ci) => (
                  <div key={ci.id} className="py-4 flex items-center gap-3.5 sm:gap-4">
                    <FoodImage
                      src={ci.image}
                      alt={ci.name}
                      className="h-16 w-16 sm:h-18 sm:w-18 rounded-xl shrink-0"
                      iconSize={20}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <VegIndicator isVeg={ci.isVeg} />
                        <h3 className="font-display text-sm font-bold text-[#18202B] truncate">
                          {ci.name}
                        </h3>
                      </div>
                      <div className="text-xs text-[#18202B]/60 mt-0.5 truncate">
                        {ci.restaurantName}
                      </div>
                      <div className="flex flex-wrap items-center gap-2 mt-1.5">
                        <span className="inline-flex items-center rounded-full bg-[#FFF0E2] px-2 py-0.5 text-[10px] font-bold text-[#FC8019]">
                          {ci.addedByName}
                        </span>
                        {ci.note && (
                          <span className="text-[10px] text-[#18202B]/55 italic">{ci.note}</span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <div className="font-display text-sm font-extrabold text-[#18202B] tabular-nums">
                        {formatINR(ci.price * ci.quantity)}
                      </div>
                      <div className="inline-flex items-center gap-1 rounded-xl border border-[#18202B]/15 bg-[#FFF9F2] p-0.5">
                        <button
                          onClick={() => updateCartItemQuantity(ci.id, -1)}
                          className="h-7 w-7 rounded-lg flex items-center justify-center hover:bg-white text-[#18202B] cursor-pointer"
                          aria-label={`Decrease quantity of ${ci.name}`}
                        >
                          <Minus size={13} />
                        </button>
                        <span className="w-6 text-center text-xs font-bold tabular-nums">
                          {ci.quantity}
                        </span>
                        <button
                          onClick={() => updateCartItemQuantity(ci.id, 1)}
                          className="h-7 w-7 rounded-lg flex items-center justify-center hover:bg-white text-[#18202B] cursor-pointer"
                          aria-label={`Increase quantity of ${ci.name}`}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeCartItem(ci.id)}
                        className="text-[10px] font-semibold text-[#18202B]/45 hover:text-rose-600 cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Smart Cart Top-Ups (Perfect to unlock ₹1,000!) */}
          <Card className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-base font-extrabold text-[#18202B]">
                  {rewardUnlocked
                    ? 'Popular Shareable Add-ons'
                    : `Quick Top-Ups to Cross ${formatINR(activeCircle.rewardThreshold)}`}
                </h3>
                <p className="text-xs text-[#18202B]/60">
                  {!rewardUnlocked && amountToThreshold === 101
                    ? 'Tip: Adding Classic Masala Fries Tub (₹101) takes ₹899 → exactly ₹1,000!'
                    : 'Assign a shared side or beverage to any member in one tap.'}
                </p>
              </div>
              <select
                value={quickAddMemberId || activeCircle.members[0]?.id}
                onChange={(e) => setQuickAddMemberId(e.target.value)}
                className="rounded-lg border border-[#18202B]/15 bg-white px-2.5 py-1.5 text-xs font-semibold"
              >
                {activeCircle.members.map((m) => (
                  <option key={m.id} value={m.id}>
                    Assign: {m.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {QUICK_TOPUPS.map((t) => {
                const lookup = getMenuItemById(t.menuItemId)
                if (!lookup) return null
                const { item, restaurant } = lookup
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[#18202B]/10 bg-[#FFF9F2]/60 p-3 flex flex-col justify-between gap-2.5"
                  >
                    <div>
                      <div className="flex items-center gap-1.5">
                        <VegIndicator isVeg={item.isVeg} />
                        <span className="text-xs font-bold text-[#18202B] line-clamp-1">
                          {item.name}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#18202B]/55 mt-0.5">{t.memberHint}</div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-extrabold text-[#18202B] tabular-nums">
                        ₹{item.price}
                      </span>
                      <Button
                        size="sm"
                        variant={item.price === amountToThreshold ? 'primary' : 'outline'}
                        onClick={() =>
                          addItemToCart(
                            item,
                            restaurant.name,
                            quickAddMemberId || activeCircle.members[0]?.id,
                            1,
                            'Top-up to unlock reward'
                          )
                        }
                      >
                        <Plus size={12} /> Add
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>
        </div>

        {/* Right: Member Split + Campus Drops + Bill Summary */}
        <div className="lg:col-span-5 space-y-6">
          {/* Individual Member Contributions */}
          <Card className="p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-extrabold text-[#18202B] flex items-center gap-2">
                <Users size={18} className="text-[#168C83]" />
                Individual Contributions
              </h3>
              <span className="text-xs font-semibold text-[#18202B]/55">Pre-discount split</span>
            </div>

            <div className="space-y-3">
              {memberContributions.map(({ member, total, itemCount }) => {
                const sharePct = cartSubtotal > 0 ? Math.round((total / cartSubtotal) * 100) : 0
                return (
                  <div key={member.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          style={{ backgroundColor: member.accentColor }}
                          className="h-7 w-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0"
                        >
                          {member.avatarInitials}
                        </div>
                        <div className="min-w-0">
                          <div className="font-bold text-[#18202B] text-xs truncate">{member.name}</div>
                          <div className="text-[10px] text-[#18202B]/55">
                            {itemCount} item{itemCount === 1 ? '' : 's'} · {member.dietaryPref}
                          </div>
                        </div>
                      </div>
                      <div className="text-right tabular-nums">
                        <div className="font-display text-sm font-extrabold text-[#18202B]">
                          {formatINR(total)}
                        </div>
                        <div className="text-[10px] text-[#18202B]/50">{sharePct}% share</div>
                      </div>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#F3F4F6] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${sharePct}%`, backgroundColor: member.accentColor }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>

          {/* Campus Drops Coordinator */}
          <Card className="p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-extrabold text-[#18202B] flex items-center gap-2">
                <MapPin size={18} className="text-[#FC8019]" />
                Campus Drops
              </h3>
              <ProvenanceBadge type="planned" label="Concept Zone" />
            </div>

            <div className="space-y-2">
              {CAMPUS_DROP_ZONES.map((zone) => {
                const active = zone.id === selectedZone.id
                return (
                  <button
                    key={zone.id}
                    onClick={() => updateDropSelection(zone.id, zone.activeSlots[0])}
                    className={`w-full text-left rounded-xl border p-3 transition cursor-pointer ${
                      active
                        ? 'border-[#FC8019] bg-[#FFF0E2]/55'
                        : 'border-[#18202B]/8 bg-white hover:bg-[#FFF9F2]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#18202B]">{zone.name}</span>
                      <span className="text-[10px] text-[#18202B]/55">{zone.estimatedWalkMins}</span>
                    </div>
                    {active && (
                      <p className="text-[11px] text-[#18202B]/68 mt-1">{zone.description}</p>
                    )}
                  </button>
                )
              })}
            </div>

            <div>
              <div className="text-xs font-bold text-[#18202B]/70 mb-2 flex items-center gap-1.5">
                <Clock size={13} /> Preferred Handoff Slot (Illustrative)
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedZone.activeSlots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => updateDropSelection(selectedZone.id, slot)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold border transition cursor-pointer ${
                      activeCircle.selectedDropTime === slot
                        ? 'bg-[#18202B] text-white border-[#18202B]'
                        : 'bg-white text-[#18202B]/75 border-[#18202B]/15 hover:border-[#18202B]/35'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 flex items-start gap-2 text-[11px] text-amber-900">
              <AlertTriangle size={14} className="shrink-0 mt-0.5 text-amber-700" />
              <span>
                Actual delivery permissions, campus gate access, and designated handoff points require formal approval from <strong>VIT Vellore</strong> and <strong>Swiggy</strong>. Locations above are illustrative only.
              </span>
            </div>
          </Card>

          {/* Simulated Bill Summary */}
          <Card className="p-5 sm:p-6 space-y-4">
            <h3 className="font-display text-lg font-extrabold text-[#18202B]">
              Simulated Bill Summary
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[#18202B]/75">
                <span>Shared Cart Subtotal</span>
                <span className="font-semibold tabular-nums">{formatINR(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-[#18202B]/75">
                <span>Illustrative Delivery Fee</span>
                <span className="tabular-nums">
                  {unlockedTier?.freeDelivery ? (
                    <span className="font-bold text-[#168C83]">
                      <s className="text-[#18202B]/40 mr-1.5">₹{deliveryFeeBefore}</s> FREE
                    </span>
                  ) : (
                    <span>₹{deliveryFeeAfter}</span>
                  )}
                </span>
              </div>
              <div className="flex justify-between text-[#18202B]/75">
                <span>Illustrative Group Reward</span>
                <span className={`font-bold tabular-nums ${discountAmount > 0 ? 'text-[#168C83]' : 'text-[#18202B]/45'}`}>
                  −{formatINR(discountAmount)}
                </span>
              </div>
              <div className="pt-3 border-t border-[#18202B]/10 flex justify-between items-baseline">
                <span className="font-display font-bold text-[#18202B]">Simulated Total</span>
                <span className="font-display text-2xl font-extrabold text-[#18202B] tabular-nums">
                  {formatINR(finalTotal)}
                </span>
              </div>
              {totalSavings > 0 && (
                <div className="rounded-xl bg-[#E6F5F3] text-[#168C83] px-3 py-2 text-xs font-bold text-center">
                  Estimated group savings vs {activeCircle.members.length} solo orders: {formatINR(totalSavings)} (illustrative)
                </div>
              )}
            </div>

            <Button
              size="lg"
              variant="primary"
              className="w-full"
              disabled={activeCircle.cartItems.length === 0}
              onClick={confirmSimulatedOrder}
            >
              Simulate Order Confirmation (₹0 Charged)
            </Button>
            <p className="text-[11px] text-center text-[#18202B]/55">
              Demo simulation only — no payment gateway, no live Swiggy order placed.
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}
