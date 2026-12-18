import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { CAMPUS_DROP_ZONES } from '@/data/campusDrops'
import { DEMO_SURVEY_RESPONSES } from '@/data/demoSurveyData'
import { createInitialCircles, DEFAULT_REWARD_TIERS } from '@/data/initialCircles'
import { BUSINESS_SCENARIOS, DEFAULT_TEAM_PLACEHOLDERS } from '@/data/roadmapAndBusiness'
import { generateInviteCode } from '@/lib/utils'
import { checkMcpStatus, type McpStatusSnapshot } from '@/services/swiggyMcpService'
import { clearAllAppStorage, loadFromStorage, saveToStorage } from '@/services/supabaseClient'
import type {
  BusinessAssumptions,
  CircleGroup,
  CircleMember,
  MenuItem,
  RecommendedBundle,
  RewardTier,
  SimulatedOrderConfirmation,
  SurveyResponse,
  TeamMemberPlaceholder,
} from '@/types'

const MEMBER_COLORS = ['#FC8019', '#168C83', '#18202B', '#D97706', '#4F46E5', '#BE123C', '#0284C7']

interface AppContextValue {
  // Circles & Cart
  circles: CircleGroup[]
  activeCircleId: string
  activeCircle: CircleGroup
  setActiveCircleId: (id: string) => void
  createCircle: (payload: {
    name: string
    occasion: CircleGroup['occasion']
    description: string
    rewardThreshold: number
    dropZoneId: string
    dropTime: string
  }) => CircleGroup
  joinCircleByCode: (code: string, memberName: string, dietaryPref: CircleMember['dietaryPref']) => { ok: boolean; message: string }
  addMemberToActiveCircle: (name: string, dietaryPref: CircleMember['dietaryPref'], budgetHint: number) => void
  removeMemberFromActiveCircle: (memberId: string) => void
  addItemToCart: (item: MenuItem, restaurantName: string, memberId?: string, quantity?: number, note?: string) => void
  updateCartItemQuantity: (cartItemId: string, delta: number) => void
  removeCartItem: (cartItemId: string) => void
  clearActiveCart: () => void
  updateRewardThreshold: (threshold: number) => void
  updateRewardTiers: (tiers: RewardTier[]) => void
  updateDropSelection: (zoneId: string, timeSlot: string) => void
  applyRecommendedBundle: (bundle: RecommendedBundle) => void

  // Computed active cart summary
  cartSubtotal: number
  amountToThreshold: number
  progressPct: number
  unlockedTier: RewardTier | null
  rewardUnlocked: boolean
  memberContributions: { member: CircleMember; total: number; itemCount: number }[]

  // Simulated order confirmation
  lastConfirmation: SimulatedOrderConfirmation | null
  confirmSimulatedOrder: () => SimulatedOrderConfirmation | null
  advanceOrderStage: () => void
  dismissConfirmation: () => void

  // Survey
  surveyResponses: SurveyResponse[]
  addSurveyResponse: (response: Omit<SurveyResponse, 'id' | 'submittedAt' | 'source'>) => void
  importSurveyResponses: (rows: SurveyResponse[], replaceDemo: boolean) => void
  clearDemoSurveyData: () => void
  restoreDemoSurveyData: () => void

  // Business impact
  businessAssumptions: BusinessAssumptions
  setBusinessAssumptions: React.Dispatch<React.SetStateAction<BusinessAssumptions>>
  applyBusinessScenario: (scenario: 'conservative' | 'base' | 'optimistic') => void

  // Team placeholders
  teamMembers: TeamMemberPlaceholder[]
  updateTeamMember: (id: string, patch: Partial<TeamMemberPlaceholder>) => void

  // Demo Mode Walkthrough
  demoModeOpen: boolean
  setDemoModeOpen: (open: boolean) => void
  demoStep: number
  setDemoStep: (step: number) => void
  resetAllDemoData: () => void

  // Swiggy MCP Status
  mcpStatus: McpStatusSnapshot
  refreshMcpStatus: () => Promise<void>
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [circles, setCircles] = useState<CircleGroup[]>(() =>
    loadFromStorage('circles', createInitialCircles())
  )
  const [activeCircleId, setActiveCircleId] = useState<string>(() =>
    loadFromStorage('activeCircleId', 'circle-vit-night-owls')
  )
  const [lastConfirmation, setLastConfirmation] = useState<SimulatedOrderConfirmation | null>(() =>
    loadFromStorage('lastConfirmation', null)
  )
  const [surveyResponses, setSurveyResponses] = useState<SurveyResponse[]>(() =>
    loadFromStorage('surveyResponses', DEMO_SURVEY_RESPONSES)
  )
  const [businessAssumptions, setBusinessAssumptions] = useState<BusinessAssumptions>(() =>
    loadFromStorage('businessAssumptions', BUSINESS_SCENARIOS.base.assumptions)
  )
  const [teamMembers, setTeamMembers] = useState<TeamMemberPlaceholder[]>(() =>
    loadFromStorage('teamMembers', DEFAULT_TEAM_PLACEHOLDERS)
  )
  const [demoModeOpen, setDemoModeOpen] = useState<boolean>(false)
  const [demoStep, setDemoStep] = useState<number>(1)

  const [mcpStatus, setMcpStatus] = useState<McpStatusSnapshot>({
    status: 'demo',
    endpoint: 'https://mcp.swiggy.com/food',
    proxyConfigured: false,
    lastCheckedAt: new Date().toISOString(),
    summary: 'Running safely in Demo Mode with clearly labeled simulated catalog data.',
    dataSourceLabel: 'Simulated Demo Data',
  })

  // Persist to localStorage
  useEffect(() => saveToStorage('circles', circles), [circles])
  useEffect(() => saveToStorage('activeCircleId', activeCircleId), [activeCircleId])
  useEffect(() => saveToStorage('lastConfirmation', lastConfirmation), [lastConfirmation])
  useEffect(() => saveToStorage('surveyResponses', surveyResponses), [surveyResponses])
  useEffect(() => saveToStorage('businessAssumptions', businessAssumptions), [businessAssumptions])
  useEffect(() => saveToStorage('teamMembers', teamMembers), [teamMembers])

  const refreshMcpStatus = useCallback(async () => {
    const snap = await checkMcpStatus()
    setMcpStatus(snap)
  }, [])

  useEffect(() => {
    void refreshMcpStatus()
  }, [refreshMcpStatus])

  const activeCircle = useMemo(() => {
    return circles.find((c) => c.id === activeCircleId) ?? circles[0]
  }, [circles, activeCircleId])

  const cartSubtotal = useMemo(() => {
    return activeCircle.cartItems.reduce((sum, ci) => sum + ci.price * ci.quantity, 0)
  }, [activeCircle])

  const amountToThreshold = Math.max(0, activeCircle.rewardThreshold - cartSubtotal)
  const progressPct = Math.min(100, Math.round((cartSubtotal / Math.max(1, activeCircle.rewardThreshold)) * 100))
  const rewardUnlocked = cartSubtotal >= activeCircle.rewardThreshold

  const unlockedTier = useMemo(() => {
    const qualifying = [...activeCircle.rewardTiers]
      .filter((t) => cartSubtotal >= t.threshold)
      .sort((a, b) => b.threshold - a.threshold)
    return qualifying[0] ?? null
  }, [activeCircle.rewardTiers, cartSubtotal])

  const memberContributions = useMemo(() => {
    return activeCircle.members.map((member) => {
      const items = activeCircle.cartItems.filter((ci) => ci.addedByMemberId === member.id)
      const total = items.reduce((s, ci) => s + ci.price * ci.quantity, 0)
      const itemCount = items.reduce((s, ci) => s + ci.quantity, 0)
      return { member, total, itemCount }
    })
  }, [activeCircle])

  const notifyIfThresholdCrossed = useCallback(
    (prevSubtotal: number, nextSubtotal: number, threshold: number, tiers: RewardTier[]) => {
      if (prevSubtotal < threshold && nextSubtotal >= threshold) {
        const tier = [...tiers].filter((t) => nextSubtotal >= t.threshold).sort((a, b) => b.threshold - a.threshold)[0]
        toast.success('Group Reward Unlocked!', {
          description: tier
            ? `Cart reached ₹${nextSubtotal}. ${tier.perkText} (illustrative demo reward).`
            : `Cart hit ₹${threshold} target — illustrative free delivery unlocked!`,
          duration: 5000,
        })
      }
    },
    []
  )

  const mutateActiveCircle = useCallback(
    (updater: (circle: CircleGroup) => CircleGroup) => {
      setCircles((prev) =>
        prev.map((c) => (c.id === activeCircle.id ? updater(c) : c))
      )
    },
    [activeCircle.id]
  )

  const createCircle = useCallback(
    (payload: {
      name: string
      occasion: CircleGroup['occasion']
      description: string
      rewardThreshold: number
      dropZoneId: string
      dropTime: string
    }): CircleGroup => {
      const zone = CAMPUS_DROP_ZONES.find((z) => z.id === payload.dropZoneId) ?? CAMPUS_DROP_ZONES[0]
      const host: CircleMember = {
        id: `mem-${Date.now()}`,
        name: 'You (Host)',
        avatarInitials: 'YH',
        accentColor: '#FC8019',
        dietaryPref: 'Veg',
        budgetHint: 200,
        role: 'Host',
        hostelZone: zone.name,
        isJoined: true,
      }
      const newCircle: CircleGroup = {
        id: `circle-${Date.now()}`,
        name: payload.name.trim().toUpperCase(),
        inviteCode: generateInviteCode('VIT'),
        description: payload.description.trim() || `Collaborative ${payload.occasion.toLowerCase()} circle at VIT Vellore.`,
        occasion: payload.occasion,
        createdAt: new Date().toISOString(),
        members: [host],
        cartItems: [],
        rewardThreshold: Math.max(300, payload.rewardThreshold || 1000),
        rewardTiers: DEFAULT_REWARD_TIERS.map((t) =>
          t.id === 'tier-1000'
            ? { ...t, threshold: Math.max(300, payload.rewardThreshold || 1000) }
            : t
        ),
        selectedDropZoneId: payload.dropZoneId,
        selectedDropTime: payload.dropTime,
        status: 'Active',
        estimatedSavingsPerOrder: 0,
      }
      setCircles((prev) => [newCircle, ...prev])
      setActiveCircleId(newCircle.id)
      toast.success(`Circle "${newCircle.name}" created`, {
        description: `Share invite code ${newCircle.inviteCode} with friends to add items.`,
      })
      return newCircle
    },
    []
  )

  const joinCircleByCode = useCallback(
    (code: string, memberName: string, dietaryPref: CircleMember['dietaryPref']) => {
      const normalized = code.trim().toUpperCase()
      const found = circles.find((c) => c.inviteCode.toUpperCase() === normalized)
      if (!found) {
        return { ok: false, message: `No circle found with code "${normalized}". Try VIT-OWL5 or VIT-DES4.` }
      }
      const cleanName = memberName.trim() || `Guest ${found.members.length + 1}`
      const initials = cleanName
        .split(' ')
        .map((p) => p[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
      const zone = CAMPUS_DROP_ZONES.find((z) => z.id === found.selectedDropZoneId) ?? CAMPUS_DROP_ZONES[0]
      const newMember: CircleMember = {
        id: `mem-${Date.now()}`,
        name: cleanName,
        avatarInitials: initials || 'ST',
        accentColor: MEMBER_COLORS[found.members.length % MEMBER_COLORS.length],
        dietaryPref,
        budgetHint: 180,
        role: 'Member',
        hostelZone: zone.name,
        isJoined: true,
      }
      setCircles((prev) =>
        prev.map((c) =>
          c.id === found.id ? { ...c, members: [...c.members, newMember] } : c
        )
      )
      setActiveCircleId(found.id)
      toast.success(`Joined ${found.name}`, {
        description: `${cleanName} added as a demo member.`,
      })
      return { ok: true, message: `Joined ${found.name}` }
    },
    [circles]
  )

  const addMemberToActiveCircle = useCallback(
    (name: string, dietaryPref: CircleMember['dietaryPref'], budgetHint: number) => {
      const cleanName = name.trim() || `Student ${activeCircle.members.length + 1}`
      const initials = cleanName
        .split(' ')
        .map((p) => p[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
      const zone = CAMPUS_DROP_ZONES.find((z) => z.id === activeCircle.selectedDropZoneId) ?? CAMPUS_DROP_ZONES[0]
      const newMember: CircleMember = {
        id: `mem-${Date.now()}-${Math.floor(Math.random() * 100)}`,
        name: cleanName,
        avatarInitials: initials || 'ST',
        accentColor: MEMBER_COLORS[activeCircle.members.length % MEMBER_COLORS.length],
        dietaryPref,
        budgetHint: Math.max(80, budgetHint || 180),
        role: 'Member',
        hostelZone: zone.name,
        isJoined: true,
      }
      mutateActiveCircle((c) => ({ ...c, members: [...c.members, newMember] }))
      toast.success(`${cleanName} added to ${activeCircle.name}`)
    },
    [activeCircle, mutateActiveCircle]
  )

  const removeMemberFromActiveCircle = useCallback(
    (memberId: string) => {
      if (activeCircle.members.length <= 1) {
        toast.error('A circle needs at least one member.')
        return
      }
      mutateActiveCircle((c) => ({
        ...c,
        members: c.members.filter((m) => m.id !== memberId),
        cartItems: c.cartItems.filter((ci) => ci.addedByMemberId !== memberId),
      }))
    },
    [activeCircle.members.length, mutateActiveCircle]
  )

  const addItemToCart = useCallback(
    (item: MenuItem, restaurantName: string, memberId?: string, quantity = 1, note?: string) => {
      const chosenMember =
        activeCircle.members.find((m) => m.id === memberId) ?? activeCircle.members[0]
      if (!chosenMember) return

      const prevSubtotal = activeCircle.cartItems.reduce((s, ci) => s + ci.price * ci.quantity, 0)
      const nextSubtotal = prevSubtotal + item.price * quantity

      mutateActiveCircle((c) => {
        const existingIndex = c.cartItems.findIndex(
          (ci) => ci.menuItemId === item.id && ci.addedByMemberId === chosenMember.id
        )
        if (existingIndex >= 0) {
          const updated = [...c.cartItems]
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          }
          return { ...c, cartItems: updated, status: 'Active' }
        }
        return {
          ...c,
          status: 'Active',
          cartItems: [
            ...c.cartItems,
            {
              id: `ci-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
              menuItemId: item.id,
              restaurantId: item.restaurantId,
              restaurantName,
              name: item.name,
              price: item.price,
              quantity,
              isVeg: item.isVeg,
              addedByMemberId: chosenMember.id,
              addedByName: chosenMember.name,
              image: item.image,
              note,
            },
          ],
        }
      })

      toast.success(`Added ${item.name}`, {
        description: `Assigned to ${chosenMember.name} in ${activeCircle.name}`,
      })
      notifyIfThresholdCrossed(prevSubtotal, nextSubtotal, activeCircle.rewardThreshold, activeCircle.rewardTiers)
    },
    [activeCircle, mutateActiveCircle, notifyIfThresholdCrossed]
  )

  const updateCartItemQuantity = useCallback(
    (cartItemId: string, delta: number) => {
      const target = activeCircle.cartItems.find((ci) => ci.id === cartItemId)
      if (!target) return
      const prevSubtotal = activeCircle.cartItems.reduce((s, ci) => s + ci.price * ci.quantity, 0)
      const nextQty = target.quantity + delta
      const nextSubtotal = prevSubtotal + target.price * (nextQty <= 0 ? -target.quantity : delta)

      mutateActiveCircle((c) => ({
        ...c,
        cartItems:
          nextQty <= 0
            ? c.cartItems.filter((ci) => ci.id !== cartItemId)
            : c.cartItems.map((ci) => (ci.id === cartItemId ? { ...ci, quantity: nextQty } : ci)),
      }))

      notifyIfThresholdCrossed(prevSubtotal, nextSubtotal, activeCircle.rewardThreshold, activeCircle.rewardTiers)
    },
    [activeCircle, mutateActiveCircle, notifyIfThresholdCrossed]
  )

  const removeCartItem = useCallback(
    (cartItemId: string) => {
      mutateActiveCircle((c) => ({
        ...c,
        cartItems: c.cartItems.filter((ci) => ci.id !== cartItemId),
      }))
    },
    [mutateActiveCircle]
  )

  const clearActiveCart = useCallback(() => {
    mutateActiveCircle((c) => ({ ...c, cartItems: [], status: 'Active' }))
    toast.info('Shared cart cleared.')
  }, [mutateActiveCircle])

  const updateRewardThreshold = useCallback(
    (threshold: number) => {
      const clean = Math.max(300, Math.min(3000, Math.round(threshold)))
      mutateActiveCircle((c) => ({
        ...c,
        rewardThreshold: clean,
        rewardTiers: c.rewardTiers.map((t) =>
          t.id === 'tier-1000' || t.label === 'Circle Unlock' ? { ...t, threshold: clean } : t
        ),
      }))
    },
    [mutateActiveCircle]
  )

  const updateRewardTiers = useCallback(
    (tiers: RewardTier[]) => {
      mutateActiveCircle((c) => ({ ...c, rewardTiers: tiers }))
    },
    [mutateActiveCircle]
  )

  const updateDropSelection = useCallback(
    (zoneId: string, timeSlot: string) => {
      mutateActiveCircle((c) => ({ ...c, selectedDropZoneId: zoneId, selectedDropTime: timeSlot }))
    },
    [mutateActiveCircle]
  )

  const applyRecommendedBundle = useCallback(
    (bundle: RecommendedBundle) => {
      const members = activeCircle.members
      const mapped = bundle.items.map((entry, idx) => {
        const assignee = members[idx % members.length]
        return {
          id: `ci-ai-${Date.now()}-${idx}`,
          menuItemId: entry.item.id,
          restaurantId: entry.item.restaurantId,
          restaurantName: entry.restaurantName,
          name: entry.item.name,
          price: entry.item.price,
          quantity: entry.quantity,
          isVeg: entry.item.isVeg,
          addedByMemberId: assignee.id,
          addedByName: assignee.name,
          image: entry.item.image,
          note: 'Added via Circle Intelligence',
        }
      })

      mutateActiveCircle((c) => ({
        ...c,
        cartItems: mapped,
        status: 'Active',
      }))

      toast.success(`Loaded "${bundle.title}"`, {
        description: `${mapped.length} dishes assigned across ${members.length} circle members.`,
      })
    },
    [activeCircle.members, mutateActiveCircle]
  )

  const confirmSimulatedOrder = useCallback((): SimulatedOrderConfirmation | null => {
    if (activeCircle.cartItems.length === 0) {
      toast.error('Add at least one item before simulating order confirmation.')
      return null
    }
    const subtotal = activeCircle.cartItems.reduce((s, ci) => s + ci.price * ci.quantity, 0)
    const tier = [...activeCircle.rewardTiers]
      .filter((t) => subtotal >= t.threshold)
      .sort((a, b) => b.threshold - a.threshold)[0]
    const discountApplied = tier?.discountAmount ?? 0
    const deliveryFeeBefore = activeCircle.members.length * 35 // Illustrative solo fees combined
    const deliveryFeeAfter = tier?.freeDelivery ? 0 : 29
    const finalTotal = Math.max(0, subtotal - discountApplied + deliveryFeeAfter)
    const zone = CAMPUS_DROP_ZONES.find((z) => z.id === activeCircle.selectedDropZoneId) ?? CAMPUS_DROP_ZONES[0]

    const confirmation: SimulatedOrderConfirmation = {
      orderId: `DEMO-${Math.floor(100000 + Math.random() * 900000)}`,
      groupId: activeCircle.id,
      groupName: activeCircle.name,
      confirmedAt: new Date().toISOString(),
      subtotal,
      discountApplied,
      deliveryFeeBefore,
      deliveryFeeAfter,
      finalTotal,
      memberCount: activeCircle.members.length,
      dropZoneName: zone.name,
      dropTime: activeCircle.selectedDropTime,
      statusStage: 1,
    }

    setLastConfirmation(confirmation)
    mutateActiveCircle((c) => ({
      ...c,
      status: 'Simulated Confirmed',
      lastOrderId: confirmation.orderId,
      lastOrderConfirmedAt: confirmation.confirmedAt,
      estimatedSavingsPerOrder: discountApplied + (deliveryFeeBefore - deliveryFeeAfter),
    }))
    toast.success('Simulated Order Confirmed (No Real Payment)', {
      description: `Demo order ${confirmation.orderId} scheduled for ${zone.name} at ${activeCircle.selectedDropTime}.`,
    })
    return confirmation
  }, [activeCircle, mutateActiveCircle])

  const advanceOrderStage = useCallback(() => {
    setLastConfirmation((prev) => {
      if (!prev) return prev
      const next = Math.min(4, prev.statusStage + 1) as 1 | 2 | 3 | 4
      return { ...prev, statusStage: next }
    })
  }, [])

  const dismissConfirmation = useCallback(() => setLastConfirmation(null), [])

  const addSurveyResponse = useCallback(
    (payload: Omit<SurveyResponse, 'id' | 'submittedAt' | 'source'>) => {
      const entry: SurveyResponse = {
        ...payload,
        id: `actual-${Date.now()}`,
        submittedAt: new Date().toISOString(),
        source: 'actual',
      }
      setSurveyResponses((prev) => [entry, ...prev])
      toast.success('Anonymized response recorded', {
        description: 'Tagged as Validated Student Entry (stored locally in this browser).',
      })
    },
    []
  )

  const importSurveyResponses = useCallback((rows: SurveyResponse[], replaceDemo: boolean) => {
    setSurveyResponses((prev) => {
      const base = replaceDemo ? prev.filter((r) => r.source === 'actual') : prev
      return [...rows, ...base]
    })
    toast.success(`Imported ${rows.length} survey rows`, {
      description: replaceDemo ? 'Replaced illustrative sample entries.' : 'Merged with existing entries.',
    })
  }, [])

  const clearDemoSurveyData = useCallback(() => {
    setSurveyResponses((prev) => prev.filter((r) => r.source === 'actual'))
    toast.info('Removed illustrative sample responses.')
  }, [])

  const restoreDemoSurveyData = useCallback(() => {
    setSurveyResponses((prev) => {
      const actuals = prev.filter((r) => r.source === 'actual')
      return [...actuals, ...DEMO_SURVEY_RESPONSES]
    })
    toast.success('Restored sample demo survey data.')
  }, [])

  const applyBusinessScenario = useCallback((scenario: 'conservative' | 'base' | 'optimistic') => {
    setBusinessAssumptions(BUSINESS_SCENARIOS[scenario].assumptions)
  }, [])

  const updateTeamMember = useCallback((id: string, patch: Partial<TeamMemberPlaceholder>) => {
    setTeamMembers((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m)))
  }, [])

  const resetAllDemoData = useCallback(() => {
    clearAllAppStorage()
    const fresh = createInitialCircles()
    setCircles(fresh)
    setActiveCircleId(fresh[0].id)
    setLastConfirmation(null)
    setSurveyResponses(DEMO_SURVEY_RESPONSES)
    setBusinessAssumptions(BUSINESS_SCENARIOS.base.assumptions)
    setTeamMembers(DEFAULT_TEAM_PLACEHOLDERS)
    setDemoStep(1)
    toast.success('Demo environment reset', {
      description: 'Restored VIT NIGHT OWLS (₹899 / ₹1,000), sample catalog, and illustrative datasets.',
    })
  }, [])

  return (
    <AppContext.Provider
      value={{
        circles,
        activeCircleId,
        activeCircle,
        setActiveCircleId,
        createCircle,
        joinCircleByCode,
        addMemberToActiveCircle,
        removeMemberFromActiveCircle,
        addItemToCart,
        updateCartItemQuantity,
        removeCartItem,
        clearActiveCart,
        updateRewardThreshold,
        updateRewardTiers,
        updateDropSelection,
        applyRecommendedBundle,
        cartSubtotal,
        amountToThreshold,
        progressPct,
        unlockedTier,
        rewardUnlocked,
        memberContributions,
        lastConfirmation,
        confirmSimulatedOrder,
        advanceOrderStage,
        dismissConfirmation,
        surveyResponses,
        addSurveyResponse,
        importSurveyResponses,
        clearDemoSurveyData,
        restoreDemoSurveyData,
        businessAssumptions,
        setBusinessAssumptions,
        applyBusinessScenario,
        teamMembers,
        updateTeamMember,
        demoModeOpen,
        setDemoModeOpen,
        demoStep,
        setDemoStep,
        resetAllDemoData,
        mcpStatus,
        refreshMcpStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
