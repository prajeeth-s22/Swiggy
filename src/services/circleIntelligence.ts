import { SAMPLE_RESTAURANTS } from '@/data/restaurants'
import type { MenuItem, RecommendationInput, RecommendedBundle, Restaurant } from '@/types'

/**
 * Circle Intelligence — Deterministic & Explainable Recommendation Engine
 *
 * Works 100% locally with zero external API keys.
 * Optional backend LLM narrative proxy (`VITE_AI_RECOMMENDATION_PROXY_URL`)
 * can be plugged in later without ever exposing keys in the browser.
 */

export const AI_PROXY_CONFIGURED = Boolean(import.meta.env.VITE_AI_RECOMMENDATION_PROXY_URL)

interface FlatDish {
  item: MenuItem
  restaurant: Restaurant
}

function getAllDishes(selectedRestaurantId?: string | 'any'): FlatDish[] {
  const list: FlatDish[] = []
  for (const r of SAMPLE_RESTAURANTS) {
    if (selectedRestaurantId && selectedRestaurantId !== 'any' && r.id !== selectedRestaurantId) continue
    for (const m of r.menu) {
      list.push({ item: m, restaurant: r })
    }
  }
  return list
}

function scoreDish(dish: FlatDish, input: RecommendationInput, wantVeg: boolean): number {
  let score = 50
  const targetPerPerson = input.combinedBudget / Math.max(1, input.memberCount)
  const effectivePrice = dish.item.price / Math.max(1, dish.item.serves ?? 1)

  // Budget closeness
  const diffRatio = Math.abs(effectivePrice - targetPerPerson) / Math.max(60, targetPerPerson)
  score += Math.max(0, 22 - diffRatio * 20)

  // Dietary fit
  if (wantVeg && dish.item.isVeg) score += 20
  if (wantVeg && !dish.item.isVeg) score -= 100
  if (!wantVeg && !dish.item.isVeg) score += 10

  // Cuisine affinity
  if (
    input.preferredCuisines.length > 0 &&
    (input.preferredCuisines.includes(dish.item.cuisine) ||
      dish.restaurant.cuisine.some((c) => input.preferredCuisines.includes(c)))
  ) {
    score += 18
  }

  // Occasion weighting
  if (input.occasion === 'Late-Night Study' && dish.restaurant.isOpenLate) score += 10
  if (input.occasion === 'Exam Week' && dish.item.tags.some((t) => t.toLowerCase().includes('quick') || t.toLowerCase().includes('mess-free') || t.toLowerCase().includes('under'))) {
    score += 10
  }
  if (input.occasion === 'Club Event' && (dish.item.tags.includes('Shareable') || (dish.item.serves ?? 1) >= 2)) {
    score += 12
  }
  if (input.occasion === 'Hostel Hangout' && (dish.item.isCombo || dish.item.tags.includes('Shareable'))) {
    score += 10
  }

  // Demo rating boost
  score += (dish.item.rating - 4.0) * 8

  return score
}

function assembleBundle(
  id: string,
  title: string,
  subtitle: string,
  candidates: FlatDish[],
  input: RecommendationInput,
  rewardThreshold: number,
  strategy: 'balanced' | 'single-kitchen' | 'value-saver'
): RecommendedBundle {
  const memberCount = Math.max(1, input.memberCount)
  const vegNeeded = Math.min(memberCount, Math.max(0, input.vegCount))
  const nonVegNeeded = memberCount - vegNeeded

  const chosen: { item: MenuItem; restaurantName: string; restaurantId: string; restaurantImg: string; quantity: number; lineTotal: number }[] = []
  let spent = 0
  let vegSlotsFilled = 0
  const usedIds = new Set<string>()

  const pickBest = (pool: FlatDish[], wantVeg: boolean, allowReuse = false) => {
    const remainingBudget = input.combinedBudget - spent
    const filtered = pool.filter((d) => {
      if (wantVeg && !d.item.isVeg) return false
      if (!allowReuse && usedIds.has(d.item.id) && strategy !== 'value-saver') return false
      return true
    })
    if (filtered.length === 0) return null

    const ranked = filtered
      .map((d) => {
        const s = scoreDish(d, input, wantVeg)
        const affordabilityPenalty = d.item.price > remainingBudget ? -45 : 0
        const valueBonus = strategy === 'value-saver' ? Math.max(0, (180 - d.item.price) / 5) : 0
        return { d, total: s + affordabilityPenalty + valueBonus }
      })
      .sort((a, b) => b.total - a.total)

    return ranked[0]?.d ?? null
  }

  const addDish = (d: FlatDish) => {
    const existing = chosen.find((c) => c.item.id === d.item.id)
    if (existing) {
      existing.quantity += 1
      existing.lineTotal = existing.quantity * existing.item.price
    } else {
      chosen.push({
        item: d.item,
        restaurantName: d.restaurant.name,
        restaurantId: d.restaurant.id,
        restaurantImg: d.restaurant.image,
        quantity: 1,
        lineTotal: d.item.price,
      })
    }
    spent += d.item.price
    usedIds.add(d.item.id)
    if (d.item.isVeg) vegSlotsFilled += 1
  }

  // Pick veg slots first so dietary constraints are always honored
  for (let i = 0; i < vegNeeded; i++) {
    const pick = pickBest(candidates, true, i >= 2) || pickBest(candidates, true, true)
    if (pick && spent + pick.item.price <= input.combinedBudget * 1.05) {
      addDish(pick)
    } else if (pick && chosen.length < memberCount) {
      // Fallback to cheapest veg item in pool
      const cheapestVeg = candidates.filter((d) => d.item.isVeg).sort((a, b) => a.item.price - b.item.price)[0]
      if (cheapestVeg) addDish(cheapestVeg)
    }
  }

  // Pick non-veg (or flexible) slots
  for (let i = 0; i < nonVegNeeded; i++) {
    const pick = pickBest(candidates, false, i >= 2) || pickBest(candidates, false, true)
    if (pick && spent + pick.item.price <= input.combinedBudget * 1.05) {
      addDish(pick)
    } else {
      const cheapest = [...candidates].sort((a, b) => a.item.price - b.item.price)[0]
      if (cheapest) addDish(cheapest)
    }
  }

  // Opportunistic shareable side if generous budget remains
  const leftAfterMeals = input.combinedBudget - spent
  if (leftAfterMeals >= 95 && strategy !== 'value-saver') {
    const topper = candidates
      .filter((d) => d.item.isVeg && d.item.price <= leftAfterMeals && (d.item.tags.includes('Shareable') || d.item.tags.includes('Cart Top-Up') || d.item.category === 'Beverages' || d.item.category === 'Desserts'))
      .sort((a, b) => b.item.price - a.item.price)[0]
    if (topper) {
      addDish(topper)
    }
  }

  const restaurantsMap = new Map<string, { id: string; name: string; image: string }>()
  for (const c of chosen) {
    restaurantsMap.set(c.restaurantId, { id: c.restaurantId, name: c.restaurantName, image: c.restaurantImg })
  }

  const budgetRemaining = input.combinedBudget - spent
  const budgetFit =
    spent <= input.combinedBudget
      ? Math.min(100, Math.round(80 + (spent / Math.max(1, input.combinedBudget)) * 20))
      : Math.max(45, Math.round(100 - ((spent - input.combinedBudget) / Math.max(1, input.combinedBudget)) * 180))

  const dietaryMatch = vegNeeded === 0 ? 100 : Math.min(100, Math.round((Math.min(vegSlotsFilled, vegNeeded) / vegNeeded) * 100))

  const matchingCuisineItems =
    input.preferredCuisines.length === 0
      ? chosen.length
      : chosen.filter((c) => input.preferredCuisines.includes(c.item.cuisine)).length
  const cuisineMatch =
    input.preferredCuisines.length === 0
      ? 88
      : Math.min(100, Math.round(62 + (matchingCuisineItems / Math.max(1, chosen.length)) * 38))

  const varietyBonus = restaurantsMap.size >= 2 ? 94 : 84

  const compatibilityScore = Math.round(
    budgetFit * 0.35 + dietaryMatch * 0.35 + cuisineMatch * 0.2 + varietyBonus * 0.1
  )

  const explanationParts: string[] = []
  if (budgetRemaining >= 0) {
    explanationParts.push(`Fits within your ₹${input.combinedBudget} budget with ₹${budgetRemaining} left over.`)
  } else {
    explanationParts.push(`Slightly over budget by ₹${Math.abs(budgetRemaining)} — consider swapping one dish for a ₹99–₹119 item.`)
  }
  explanationParts.push(`Honors ${Math.min(vegSlotsFilled, vegNeeded)}/${vegNeeded} vegetarian preference slots across ${memberCount} members.`)
  if (restaurantsMap.size === 1) {
    explanationParts.push(`Single-kitchen bundle simplifies pickup timing and packaging consistency.`)
  } else {
    explanationParts.push(`Combines ${restaurantsMap.size} kitchens for stronger cuisine variety.`)
  }

  return {
    id,
    title,
    subtitle,
    restaurants: Array.from(restaurantsMap.values()),
    items: chosen.map(({ item, restaurantName, quantity, lineTotal }) => ({
      item,
      restaurantName,
      quantity,
      lineTotal,
    })),
    totalPrice: spent,
    budgetRemaining,
    perPersonCost: Math.round(spent / memberCount),
    vegShareCount: vegSlotsFilled,
    compatibilityScore,
    scoreBreakdown: {
      budgetFit,
      dietaryMatch,
      cuisineMatch,
      varietyBonus,
    },
    explanation: explanationParts.join(' '),
    rewardUnlocked: spent >= rewardThreshold,
  }
}

export function generateGroupRecommendations(
  input: RecommendationInput,
  rewardThreshold = 1000
): RecommendedBundle[] {
  const allDishes = getAllDishes(input.selectedRestaurantId)
  if (allDishes.length === 0) return []

  // Combo 1: Best Balanced Multi-Kitchen / Preferred Mix
  const bundle1 = assembleBundle(
    'rec-balanced',
    'Best Balanced Circle Mix',
    input.preferVariety
      ? 'Balances individual preferences, dietary constraints, and crowd variety.'
      : 'Optimized score balancing price per person and cuisine fit.',
    allDishes,
    input,
    rewardThreshold,
    'balanced'
  )

  // Combo 2: Single-Kitchen Fast Handoff (choose best kitchen that satisfies veg + cuisine)
  const kitchenScores = SAMPLE_RESTAURANTS.filter((r) =>
    input.selectedRestaurantId && input.selectedRestaurantId !== 'any'
      ? r.id === input.selectedRestaurantId
      : true
  ).map((r) => {
    const hasVeg = r.menu.some((m) => m.isVeg)
    const hasNonVeg = r.menu.some((m) => !m.isVeg)
    let score = 0
    if (input.vegCount > 0 && hasVeg) score += 25
    if (input.vegCount < input.memberCount && hasNonVeg) score += 15
    if (r.cuisine.some((c) => input.preferredCuisines.includes(c))) score += 20
    if (input.occasion === 'Late-Night Study' && r.isOpenLate) score += 15
    score += Math.max(0, (200 - r.avgPriceForOne) / 5)
    return { r, score }
  })
  kitchenScores.sort((a, b) => b.score - a.score)
  const bestKitchen = kitchenScores[0]?.r ?? SAMPLE_RESTAURANTS[0]
  const singleKitchenPool = bestKitchen.menu.map((item) => ({ item, restaurant: bestKitchen }))

  const bundle2 = assembleBundle(
    'rec-single-kitchen',
    `Single-Kitchen Bundle: ${bestKitchen.name}`,
    'Ideal for one-bag delivery coordination and fewer split packaging handoffs.',
    singleKitchenPool,
    input,
    rewardThreshold,
    'single-kitchen'
  )

  // Combo 3: Student Budget Saver (under ₹150 focus)
  const budgetPool = allDishes.filter((d) => d.item.price <= 165)
  const bundle3 = assembleBundle(
    'rec-value-saver',
    'Budget Saver Combo',
    'Maximizes value per student with pocket-friendly bowls, tiffin, and rolls.',
    budgetPool.length >= 3 ? budgetPool : allDishes,
    input,
    rewardThreshold,
    'value-saver'
  )

  return [bundle1, bundle2, bundle3]
}
