import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  Clock,
  MapPin,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  UserCheck,
  X,
} from 'lucide-react'
import { ALL_CATEGORIES, ALL_CUISINES, SAMPLE_RESTAURANTS } from '@/data/restaurants'
import { useApp } from '@/context/AppContext'
import { formatINR } from '@/lib/utils'
import type { MenuItem, Restaurant } from '@/types'
import { Button, Card, ProvenanceBadge, SectionHeader, VegIndicator } from '@/components/ui/primitives'
import { FoodImage } from '@/components/ui/FoodImage'

export function DiscoverPage() {
  const { activeCircle, addItemToCart, cartSubtotal, amountToThreshold, rewardUnlocked, mcpStatus } = useApp()
  const [searchParams] = useSearchParams()

  const [query, setQuery] = useState('')
  const [dietFilter, setDietFilter] = useState<'all' | 'veg' | 'non-veg'>('all')
  const [cuisine, setCuisine] = useState<string>('All')
  const [category, setCategory] = useState<string>('All')
  const [maxPrice, setMaxPrice] = useState<number>(searchParams.get('budget') ? Number(searchParams.get('budget')) : 400)
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null)
  const [selectedMemberId, setSelectedMemberId] = useState<string>(activeCircle.members[0]?.id ?? '')

  useEffect(() => {
    if (!activeCircle.members.some((m) => m.id === selectedMemberId)) {
      setSelectedMemberId(activeCircle.members[0]?.id ?? '')
    }
  }, [activeCircle.members, selectedMemberId])

  const filteredRestaurants = useMemo(() => {
    const q = query.trim().toLowerCase()
    return SAMPLE_RESTAURANTS.filter((r) => {
      if (category !== 'All' && r.category !== category) return false
      if (cuisine !== 'All' && !r.cuisine.includes(cuisine)) return false
      if (dietFilter === 'veg' && !r.menu.some((m) => m.isVeg)) return false
      if (dietFilter === 'non-veg' && !r.menu.some((m) => !m.isVeg)) return false
      if (!r.menu.some((m) => m.price <= maxPrice)) return false
      if (!q) return true
      return (
        r.name.toLowerCase().includes(q) ||
        r.cuisine.some((c) => c.toLowerCase().includes(q)) ||
        r.category.toLowerCase().includes(q) ||
        r.menu.some((m) => m.name.toLowerCase().includes(q) || m.tags.some((t) => t.toLowerCase().includes(q)))
      )
    })
  }, [query, dietFilter, cuisine, category, maxPrice])

  const budgetPicks = useMemo(() => {
    const dishes: { item: MenuItem; restaurant: Restaurant }[] = []
    for (const r of SAMPLE_RESTAURANTS) {
      for (const m of r.menu) {
        if (m.price <= maxPrice) {
          if (dietFilter === 'veg' && !m.isVeg) continue
          if (dietFilter === 'non-veg' && m.isVeg) continue
          if (cuisine !== 'All' && !r.cuisine.includes(cuisine) && m.cuisine !== cuisine) continue
          if (query.trim()) {
            const q = query.trim().toLowerCase()
            if (
              !m.name.toLowerCase().includes(q) &&
              !r.name.toLowerCase().includes(q) &&
              !m.cuisine.toLowerCase().includes(q)
            ) {
              continue
            }
          }
          dishes.push({ item: m, restaurant: r })
        }
      }
    }
    return dishes.sort((a, b) => a.item.price - b.item.price).slice(0, 6)
  }, [maxPrice, dietFilter, cuisine, query])

  const selectedMember = activeCircle.members.find((m) => m.id === selectedMemberId) ?? activeCircle.members[0]

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <SectionHeader
        eyebrow="Food Discovery · VIT Vellore Area"
        badge={
          <ProvenanceBadge
            type="simulated"
            label={mcpStatus.status === 'connected' ? 'MCP Connected' : 'Simulated Demo Catalog'}
          />
        }
        title="Discover student-friendly meals"
        description="Search simulated restaurants, apply Veg/Non-Veg and budget filters like 'Under ₹150', and add dishes directly into your active group circle."
        action={
          <Link to="/cart">
            <Button variant={rewardUnlocked ? 'teal' : 'primary'}>
              <ShoppingBag size={16} />
              {activeCircle.name}: {formatINR(cartSubtotal)}
              {!rewardUnlocked && (
                <span className="text-[11px] bg-white/20 px-1.5 py-0.5 rounded-md tabular-nums">
                  {formatINR(amountToThreshold)} to reward
                </span>
              )}
            </Button>
          </Link>
        }
      />

      {/* Filter Toolbar */}
      <Card className="p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          <div className="lg:col-span-5 relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#18202B]/40" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search biryani, dosa, roll, pizza, chai..."
              className="w-full rounded-xl border border-[#18202B]/15 bg-[#FFF9F2]/60 pl-10 pr-4 py-2.5 text-sm text-[#18202B] placeholder:text-[#18202B]/45 focus:outline-none focus:ring-2 focus:ring-[#FC8019]/30 focus:border-[#FC8019]"
            />
          </div>

          <div className="lg:col-span-3 flex items-center gap-2">
            <label className="text-xs font-bold text-[#18202B]/65 whitespace-nowrap flex items-center gap-1">
              <UserCheck size={14} className="text-[#168C83]" />
              Add for:
            </label>
            <select
              value={selectedMemberId}
              onChange={(e) => setSelectedMemberId(e.target.value)}
              className="w-full rounded-xl border border-[#18202B]/15 bg-white px-3 py-2.5 text-sm font-semibold text-[#18202B] focus:outline-none focus:ring-2 focus:ring-[#FC8019]/30"
            >
              {activeCircle.members.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.dietaryPref})
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <select
              value={cuisine}
              onChange={(e) => setCuisine(e.target.value)}
              aria-label="Filter by cuisine"
              className="w-full rounded-xl border border-[#18202B]/15 bg-white px-3 py-2.5 text-sm font-medium text-[#18202B]"
            >
              <option value="All">All Cuisines</option>
              {ALL_CUISINES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Filter by category"
              className="w-full rounded-xl border border-[#18202B]/15 bg-white px-3 py-2.5 text-sm font-medium text-[#18202B]"
            >
              <option value="All">All Categories</option>
              {ALL_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          {/* Diet Toggle */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Diets' },
              { id: 'veg', label: 'Veg Only' },
              { id: 'non-veg', label: 'Non-Veg' },
            ].map((d) => (
              <button
                key={d.id}
                onClick={() => setDietFilter(d.id as 'all' | 'veg' | 'non-veg')}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold border transition cursor-pointer ${
                  dietFilter === d.id
                    ? 'bg-[#18202B] text-white border-[#18202B]'
                    : 'bg-white text-[#18202B]/75 border-[#18202B]/15 hover:border-[#18202B]/35'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>

          {/* Budget Preset Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[#18202B]/60">Budget:</span>
            {[
              { val: 120, label: 'Under ₹120' },
              { val: 150, label: 'Under ₹150' },
              { val: 200, label: 'Under ₹200' },
              { val: 400, label: 'Any Price' },
            ].map((b) => (
              <button
                key={b.val}
                onClick={() => setMaxPrice(b.val)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold border transition cursor-pointer ${
                  maxPrice === b.val
                    ? 'bg-[#FC8019] text-white border-[#FC8019]'
                    : 'bg-[#FFF9F2] text-[#18202B]/80 border-[#18202B]/12 hover:border-[#FC8019]'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Budget Spotlight Strip */}
      {maxPrice <= 200 && budgetPicks.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-extrabold text-[#18202B] flex items-center gap-2">
              <Sparkles size={17} className="text-[#FC8019]" />
              Quick Picks Under ₹{maxPrice}
            </h2>
            <span className="text-xs text-[#18202B]/60">
              Tap + to add straight for <strong>{selectedMember?.name}</strong>
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {budgetPicks.map(({ item, restaurant }) => (
              <Card key={item.id} className="p-3.5 flex items-center gap-3.5 hover:border-[#FC8019]/40 transition">
                <FoodImage src={item.image} alt={item.name} className="h-18 w-18 rounded-xl shrink-0" iconSize={20} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <VegIndicator isVeg={item.isVeg} />
                    <span className="text-xs font-bold text-[#18202B] truncate">{item.name}</span>
                  </div>
                  <div className="text-[11px] text-[#18202B]/55 truncate mt-0.5">{restaurant.name}</div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-display text-sm font-extrabold text-[#18202B] tabular-nums">
                      ₹{item.price}
                    </span>
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => addItemToCart(item, restaurant.name, selectedMemberId)}
                    >
                      <Plus size={13} /> Add
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Restaurant Cards Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-extrabold text-[#18202B]">
            Simulated Restaurants ({filteredRestaurants.length})
          </h2>
          <span className="text-xs text-[#18202B]/55">
            Ratings &amp; distances are illustrative demo labels
          </span>
        </div>

        {filteredRestaurants.length === 0 ? (
          <Card className="p-12 text-center space-y-3">
            <p className="font-display text-lg font-bold text-[#18202B]">No restaurants match these filters</p>
            <p className="text-sm text-[#18202B]/65">Try raising your budget limit or clearing the search keyword.</p>
            <Button
              variant="outline"
              onClick={() => {
                setQuery('')
                setDietFilter('all')
                setCuisine('All')
                setCategory('All')
                setMaxPrice(400)
              }}
            >
              Reset Filters
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRestaurants.map((rest) => {
              const minDish = Math.min(...rest.menu.map((m) => m.price))
              return (
                <Card
                  key={rest.id}
                  className="overflow-hidden flex flex-col hover:shadow-xl hover:shadow-[#18202B]/8 hover:border-[#FC8019]/30 transition-all"
                >
                  <div className="relative h-48 overflow-hidden">
                    <FoodImage src={rest.image} alt={rest.name} className="h-full w-full" iconSize={36} />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#18202B]/70 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-[#18202B]">
                        {rest.bannerTag}
                      </span>
                      {rest.isVegOnly && (
                        <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
                          Pure Veg
                        </span>
                      )}
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
                      <div>
                        <h3 className="font-display text-lg font-extrabold leading-tight">{rest.name}</h3>
                        <p className="text-[11px] text-white/85">{rest.cuisine.join(' · ')}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#168C83] px-2 py-1 text-xs font-bold shrink-0">
                        <Star size={11} className="fill-white" /> {rest.rating.toFixed(1)}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#18202B]/65">
                        <span className="inline-flex items-center gap-1">
                          <Clock size={12} /> {rest.deliveryTimeMins}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin size={12} /> Dishes from ₹{minDish}
                        </span>
                      </div>
                      <p className="text-xs text-[#18202B]/68 leading-relaxed">{rest.campusNote}</p>
                      <div className="text-[10px] font-semibold uppercase tracking-wide text-amber-700">
                        {rest.ratingCountLabel} · {rest.distanceFromCampus}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#18202B]/8">
                      <span className="text-xs font-semibold text-[#18202B]/65">
                        {rest.menu.length} simulated dishes
                      </span>
                      <Button size="sm" variant="secondary" onClick={() => setSelectedRestaurant(rest)}>
                        View Menu
                      </Button>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        )}
      </section>

      {/* Restaurant Menu Modal */}
      {selectedRestaurant && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#18202B]/60 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedRestaurant.name} menu`}
          onClick={() => setSelectedRestaurant(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-44">
              <FoodImage src={selectedRestaurant.image} alt={selectedRestaurant.name} className="h-full w-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#18202B]/85 via-[#18202B]/25 to-transparent" />
              <button
                onClick={() => setSelectedRestaurant(null)}
                className="absolute top-4 right-4 h-9 w-9 rounded-full bg-white/95 text-[#18202B] flex items-center justify-center shadow hover:bg-white cursor-pointer"
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <ProvenanceBadge type="demo" label="Simulated Menu" className="mb-2" />
                <h3 className="font-display text-2xl font-extrabold">{selectedRestaurant.name}</h3>
                <p className="text-xs text-white/85">
                  {selectedRestaurant.cuisine.join(' · ')} · {selectedRestaurant.deliveryTimeMins} · Demo Rating {selectedRestaurant.rating}
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FFF9F2] border border-[#18202B]/8 px-4 py-2.5">
                <span className="text-xs font-semibold text-[#18202B]/75">
                  Adding items to <strong>{activeCircle.name}</strong> for:
                </span>
                <select
                  value={selectedMemberId}
                  onChange={(e) => setSelectedMemberId(e.target.value)}
                  className="rounded-lg border border-[#18202B]/15 bg-white px-2.5 py-1 text-xs font-bold text-[#18202B]"
                >
                  {activeCircle.members.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({m.dietaryPref})
                    </option>
                  ))}
                </select>
              </div>

              <div className="divide-y divide-[#18202B]/8">
                {selectedRestaurant.menu.map((item) => (
                  <div key={item.id} className="py-4 flex items-start gap-4">
                    <FoodImage
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 rounded-xl shrink-0"
                      iconSize={22}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <VegIndicator isVeg={item.isVeg} />
                        <h4 className="font-display text-sm sm:text-base font-bold text-[#18202B]">
                          {item.name}
                        </h4>
                      </div>
                      <p className="text-xs text-[#18202B]/65 mt-1 leading-relaxed">{item.description}</p>
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        <span className="font-display text-sm font-extrabold text-[#18202B] tabular-nums">
                          ₹{item.price}
                        </span>
                        {item.serves && item.serves > 1 && (
                          <span className="rounded-full bg-teal-50 text-[#168C83] px-2 py-0.5 text-[10px] font-bold">
                            Serves {item.serves}
                          </span>
                        )}
                        {item.tags.slice(0, 2).map((t) => (
                          <span key={t} className="rounded-full bg-[#F3F4F6] text-[#18202B]/65 px-2 py-0.5 text-[10px] font-medium">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => addItemToCart(item, selectedRestaurant.name, selectedMemberId)}
                      className="shrink-0 mt-1"
                    >
                      <Plus size={14} /> Add
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
