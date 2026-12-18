export type DataProvenance = 'demo' | 'validated' | 'hypothesis' | 'target' | 'simulated' | 'planned'

export interface MenuItem {
  id: string
  restaurantId: string
  name: string
  description: string
  price: number
  isVeg: boolean
  category: string
  cuisine: string
  tags: string[]
  image: string
  rating: number
  prepTimeMins: number
  isPopular?: boolean
  isCombo?: boolean
  serves?: number
}

export interface Restaurant {
  id: string
  name: string
  slug: string
  cuisine: string[]
  category: 'Quick Bites' | 'Biryani & Bowls' | 'Late Night' | 'South Indian' | 'Healthy & Light' | 'Bakery & Chai' | 'Pizza & Fast Food'
  avgPriceForOne: number
  deliveryTimeMins: string
  rating: number
  ratingCountLabel: string
  distanceFromCampus: string
  isVegOnly: boolean
  isOpenLate: boolean
  availabilityStatus: 'OPEN' | 'CLOSING_SOON' | 'CLOSED'
  image: string
  bannerTag: string
  minOrderForFreeDelivery: number
  campusNote: string
  menu: MenuItem[]
  isSimulated: boolean
}

export interface CircleMember {
  id: string
  name: string
  avatarInitials: string
  accentColor: string
  dietaryPref: 'Veg' | 'Non-Veg' | 'Eggetarian'
  budgetHint: number
  role: 'Host' | 'Member'
  hostelZone: string
  isJoined: boolean
}

export interface CartItem {
  id: string
  menuItemId: string
  restaurantId: string
  restaurantName: string
  name: string
  price: number
  quantity: number
  isVeg: boolean
  addedByMemberId: string
  addedByName: string
  image: string
  note?: string
}

export interface RewardTier {
  id: string
  label: string
  threshold: number
  discountAmount: number
  freeDelivery: boolean
  perkText: string
}

export interface CampusDropZone {
  id: string
  name: string
  shortLabel: string
  description: string
  estimatedWalkMins: string
  activeSlots: string[]
  approvalNote: string
}

export interface CircleGroup {
  id: string
  name: string
  inviteCode: string
  description: string
  occasion: 'Late-Night Study' | 'Hostel Hangout' | 'Exam Week' | 'Club Event' | 'Weekend Feast'
  createdAt: string
  members: CircleMember[]
  cartItems: CartItem[]
  rewardThreshold: number
  rewardTiers: RewardTier[]
  selectedDropZoneId: string
  selectedDropTime: string
  status: 'Active' | 'Locked' | 'Simulated Confirmed'
  lastOrderId?: string
  lastOrderConfirmedAt?: string
  estimatedSavingsPerOrder: number
}

export interface SimulatedOrderConfirmation {
  orderId: string
  groupId: string
  groupName: string
  confirmedAt: string
  subtotal: number
  discountApplied: number
  deliveryFeeBefore: number
  deliveryFeeAfter: number
  finalTotal: number
  memberCount: number
  dropZoneName: string
  dropTime: string
  statusStage: 1 | 2 | 3 | 4
}

export type McpConnectionStatus = 'connected' | 'demo' | 'unavailable'

export interface McpToolDescriptor {
  name: string
  stage: 'Location' | 'Discovery' | 'Menu' | 'Cart & Coupons' | 'Order'
  description: string
  parameters: string[]
  supportedInPrototype: boolean
  mode: McpConnectionStatus
  note: string
}

export interface RecommendationInput {
  memberCount: number
  combinedBudget: number
  vegCount: number
  preferredCuisines: string[]
  occasion: string
  selectedRestaurantId?: string | 'any'
  preferVariety: boolean
}

export interface RecommendedBundle {
  id: string
  title: string
  subtitle: string
  restaurants: { id: string; name: string; image: string }[]
  items: { item: MenuItem; restaurantName: string; quantity: number; lineTotal: number }[]
  totalPrice: number
  budgetRemaining: number
  perPersonCost: number
  vegShareCount: number
  compatibilityScore: number
  scoreBreakdown: {
    budgetFit: number
    dietaryMatch: number
    cuisineMatch: number
    varietyBonus: number
  }
  explanation: string
  rewardUnlocked: boolean
}

export interface SurveyResponse {
  id: string
  submittedAt: string
  source: 'demo' | 'actual'
  academicYear: '1st Year' | '2nd Year' | '3rd Year' | '4th Year' | 'PG / Research'
  livingType: 'Hosteller' | 'Day Scholar'
  orderingFrequency: 'Daily' | '3–5x / week' | '1–2x / week' | '2–3x / month' | 'Rarely'
  avgOrderBudget: 'Under ₹120' | '₹120–₹200' | '₹200–₹350' | '₹350–₹500' | 'Above ₹500'
  groupOrderingHabit: 'Almost always' | 'Often' | 'Sometimes' | 'Rarely' | 'Never'
  mainProblems: string[]
  deliveryFeeSensitivity: 1 | 2 | 3 | 4 | 5
  movConcern: 'Very high' | 'High' | 'Moderate' | 'Low'
  whatsappCoordination: 'Yes, weekly' | 'Yes, occasionally' | 'Rarely' | 'Never'
  sharedCartInterest: 1 | 2 | 3 | 4 | 5
  groupRewardInterest: 1 | 2 | 3 | 4 | 5
  preferredDropZone: string
  desiredFeatures: string[]
  openFeedback: string
}

export interface BusinessAssumptions {
  activatedStudents: number
  weeklyGroupOrders: number
  avgGroupOrderValue: number
  avgGroupSize: number
  repeatOrderRatePct: number
  restaurantParticipationPct: number
  campusAdoptionPct: number
  takeRatePct: number // Illustrative Swiggy revenue take rate to distinguish GMV vs Revenue
  soloAovBaseline: number
}

export interface RoadmapPhase {
  id: string
  phase: string
  title: string
  timeline: string
  status: 'In Progress' | 'Planned' | 'Pending Approvals'
  summary: string
  deliverables: string[]
  dependencies: string[]
  costCategory: string
  estimatedCostBand: string
  risks: string[]
  mitigations: string[]
  successMetrics: string[]
}

export interface TeamMemberPlaceholder {
  id: string
  name: string
  role: string
  branch: string
  emailPlaceholder: string
  contribution: string
}

export interface DemoStep {
  step: number
  title: string
  description: string
  route: string
  durationHint: string
  talkTrack: string
  actionLabel?: string
}
