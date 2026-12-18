import type { CircleGroup, RewardTier } from '@/types'

export const DEFAULT_REWARD_TIERS: RewardTier[] = [
  {
    id: 'tier-500',
    label: 'Starter Perk',
    threshold: 500,
    discountAmount: 40,
    freeDelivery: false,
    perkText: '₹40 illustrative group discount',
  },
  {
    id: 'tier-1000',
    label: 'Circle Unlock',
    threshold: 1000,
    discountAmount: 120,
    freeDelivery: true,
    perkText: 'Free delivery + ₹120 off illustrative group reward',
  },
  {
    id: 'tier-1500',
    label: 'Feast Bonus',
    threshold: 1500,
    discountAmount: 200,
    freeDelivery: true,
    perkText: 'Free delivery + ₹200 off + Dineout voucher preview',
  },
]

export function createInitialCircles(): CircleGroup[] {
  return [
    {
      id: 'circle-vit-night-owls',
      name: 'VIT NIGHT OWLS',
      inviteCode: 'VIT-OWL5',
      description: 'Late-night project & exam-prep squad combining dinner so everyone beats minimum order values.',
      occasion: 'Late-Night Study',
      createdAt: '2026-12-18T19:15:00+05:30',
      rewardThreshold: 1000,
      rewardTiers: DEFAULT_REWARD_TIERS,
      selectedDropZoneId: 'zone-mens-hostel',
      selectedDropTime: '9:30 PM',
      status: 'Active',
      estimatedSavingsPerOrder: 165,
      members: [
        {
          id: 'mem-1',
          name: 'Student 1',
          avatarInitials: 'S1',
          accentColor: '#FC8019',
          dietaryPref: 'Non-Veg',
          budgetHint: 200,
          role: 'Host',
          hostelZone: "Men's Hostel Zone",
          isJoined: true,
        },
        {
          id: 'mem-2',
          name: 'Student 2',
          avatarInitials: 'S2',
          accentColor: '#168C83',
          dietaryPref: 'Veg',
          budgetHint: 180,
          role: 'Member',
          hostelZone: "Men's Hostel Zone",
          isJoined: true,
        },
        {
          id: 'mem-3',
          name: 'Student 3',
          avatarInitials: 'S3',
          accentColor: '#18202B',
          dietaryPref: 'Veg',
          budgetHint: 180,
          role: 'Member',
          hostelZone: "Men's Hostel Zone",
          isJoined: true,
        },
        {
          id: 'mem-4',
          name: 'Student 4',
          avatarInitials: 'S4',
          accentColor: '#D97706',
          dietaryPref: 'Non-Veg',
          budgetHint: 200,
          role: 'Member',
          hostelZone: "Men's Hostel Zone",
          isJoined: true,
        },
        {
          id: 'mem-5',
          name: 'Student 5',
          avatarInitials: 'S5',
          accentColor: '#4F46E5',
          dietaryPref: 'Veg',
          budgetHint: 150,
          role: 'Member',
          hostelZone: "Men's Hostel Zone",
          isJoined: true,
        },
      ],
      // Exact illustrative cart subtotal = 169 + 149 + 149 + 299 + 133 = wait let's match exact prices summing to ₹899!
      // 169 (Chicken Dum Biryani) + 149 (Paneer Tikka Biryani) + 145 (Garlic Naan & Paneer) + 129 (Tandoori Paneer Roll) + 159 (Double Chicken Tikka Roll) + 148? No, use real menu prices:
      // 169 + 149 + 145 + 129 + 159 + 148 -> Let's pick exact real items that sum to ₹899:
      // 299 (Farmhouse Pizza) + 169 (Chicken Dum Biryani) + 149 (Paneer Biryani) + 149 (Veg Hakka Noodles) + 133? Wait:
      // 169 + 149 + 149 + 299 = 766. 899 - 766 = 133.
      // Check menu prices:
      // 129 (Egg Masala Bowl) + 149 (Paneer Biryani) + 169 (Chicken Biryani) + 159 (Double Chicken Roll) + 129 (Tandoori Paneer Roll) + 164?
      // Exact match to ₹899:
      // 169 (Chicken Dum Biryani) + 149 (Paneer Tikka Biryani) + 149 (Veg Hakka Noodles & Manchurian) + 159 (Double Chicken Tikka Roll) + 139 (Cheesy Garlic Breadsticks) + 134?
      // Wait: 169 + 149 + 145 + 129 + 159 + 149 = 900. Close! Let's check 139 + 129 + 149 + 169 + 159 = 745.
      // 135 (Honey Chilli Potato) + 149 (Paneer Biryani) + 169 (Chicken Biryani) + 149 (Veg Hakka Noodles) + 159 (Chicken Roll) + 138?
      // 169 + 149 + 129 + 129 + 139 = 715.
      // Let's sum: 299 (Farmhouse Pizza) + 129 (Tandoori Paneer Roll) + 159 (Double Chicken Tikka Roll) + 169 (Chicken Dum Biryani) + 143?
      // How about adding quantity: 149 + 149 + 169 + 129 + 129 + 174?
      // Wait: 169 + 149 + 169 (Schezwan Rice) + 139 (Masala Chai Flask) + 125 (Brownie Box) + 148?
      // Easy exact sum to ₹899:
      // 105 (Podi Idli Box) + 119 (Ghee Roast Dosa) + 125 (Brownie Box) + 169 (Chicken Dum Biryani) + 149 (Paneer Biryani) + 129 (Tandoori Paneer Roll) + 103? No!
      // Exact: 129*2 = 258; 258 + 169 = 427; 427 + 149 = 576; 576 + 159 = 735; 735 + 164?
      // What about 99 (Grilled Cheese Sandwich) + 125 (Brownie Box) + 135 (Honey Chilli Potato) + 145 (Garlic Naan & Paneer) + 149 (Paneer Biryani) + 149 (Hakka Noodles) + 97?
      // Let's use: 119 (Gobi 65) + 139 (Masala Chai Flask) + 145 (Garlic Naan Combo) + 149 (Paneer Biryani) + 169 (Chicken Dum Biryani) + 178?
      // Simple: 169 (Chicken Dum Biryani) + 149 (Paneer Biryani) + 129 (Egg Bowl) + 149 (Hakka Noodles) + 129 (Paneer Roll) + 174?
      // Let's check: 169 + 149 + 135 + 119 + 129 + 99 + 99 = 899!
      // Wait, check each item in restaurants.ts:
      // - Chicken Dum Biryani: 169 (Student 1)
      // - Paneer Tikka Subz Biryani: 149 (Student 2)
      // - Crispy Honey Chilli Potato: 135 (Student 3)
      // - Tandoori Paneer Kathi Roll: 129 (Student 5)
      // - Grilled Cheese Chutney Sandwich: 99 x 2 = 198 (Student 3 & Student 5) -> 169+149+135+129+198 = 780
      // - Ghee Roast Masala Dosa: 119 (Student 4) -> 780 + 119 = 899!!
      // Wait let's make it super realistic (5 items across 5 students summing to EXACTLY ₹899, where adding Masala Fries ₹101 hits EXACTLY ₹1,000!):
      // Look how clean ₹899 + ₹101 = ₹1,000 is! Let's check:
      // - Student 1: Chicken Dum Biryani (₹169) + Double Chicken? No: 169
      // - Student 2: Paneer Tikka Biryani (₹149) + Crispy Honey Chilli Potato (₹135) = 284
      // - Student 3: Ghee Roast Masala Dosa (₹119)
      // - Student 4: Grilled Cheese Chutney Sandwich (₹99) x 2 = 198
      // - Student 5: Tandoori Paneer Kathi Roll (₹129)
      // Total: 169 + 149 + 135 + 119 + 198 + 129 = 899!
      // Let's double check:
      // 169 + 149 = 318
      // 318 + 135 = 453
      // 453 + 119 = 572
      // 572 + 198 = 770
      // 770 + 129 = 899! EXACTLY ₹899! Remaining to ₹1,000 = ₹101 (literally 1x Classic Masala Fries Tub at ₹101!)
      cartItems: [
        {
          id: 'ci-1',
          menuItemId: 'm-ksh-1',
          restaurantId: 'rest-katpadi-biryani',
          restaurantName: 'Katpadi Spice House',
          name: 'Chicken Dum Biryani (Student Bowl)',
          price: 169,
          quantity: 1,
          isVeg: false,
          addedByMemberId: 'mem-1',
          addedByName: 'Student 1',
          image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
          note: 'Extra raita',
        },
        {
          id: 'ci-2',
          menuItemId: 'm-ksh-2',
          restaurantId: 'rest-katpadi-biryani',
          restaurantName: 'Katpadi Spice House',
          name: 'Paneer Tikka Subz Biryani Bowl',
          price: 149,
          quantity: 1,
          isVeg: true,
          addedByMemberId: 'mem-2',
          addedByName: 'Student 2',
          image: 'https://images.unsplash.com/photo-1642821373181-696a54913e93?auto=format&fit=crop&w=600&q=80',
        },
        {
          id: 'ci-3',
          menuItemId: 'm-wnb-3',
          restaurantId: 'rest-wok-hub',
          restaurantName: 'Wok & Noodle Bar',
          name: 'Crispy Honey Chilli Potato',
          price: 135,
          quantity: 1,
          isVeg: true,
          addedByMemberId: 'mem-3',
          addedByName: 'Student 3',
          image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=600&q=80',
          note: 'Shared starter',
        },
        {
          id: 'ci-4',
          menuItemId: 'm-tev-1',
          restaurantId: 'rest-vellore-dosa',
          restaurantName: 'Tiffin Express Vellore',
          name: 'Ghee Roast Masala Dosa',
          price: 119,
          quantity: 1,
          isVeg: true,
          addedByMemberId: 'mem-4',
          addedByName: 'Student 4',
          image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80',
        },
        {
          id: 'ci-5',
          menuItemId: 'm-bcb-3',
          restaurantId: 'rest-chai-bake',
          restaurantName: 'Brew & Crumbs Bakery',
          name: 'Grilled Cheese Chutney Sandwich',
          price: 99,
          quantity: 2,
          isVeg: true,
          addedByMemberId: 'mem-4',
          addedByName: 'Student 4',
          image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80',
        },
        {
          id: 'ci-6',
          menuItemId: 'm-hrs-1',
          restaurantId: 'rest-roll-station',
          restaurantName: 'Hostel Roll Station',
          name: 'Tandoori Paneer Kathi Roll',
          price: 129,
          quantity: 1,
          isVeg: true,
          addedByMemberId: 'mem-5',
          addedByName: 'Student 5',
          image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=600&q=80',
        },
      ],
    },
    {
      id: 'circle-club-sprint',
      name: 'DESIGN CLUB SPRINT',
      inviteCode: 'VIT-DES4',
      description: 'Afternoon brainstorming circle ordering chai, brownies, and quick snacks around the Academic Block.',
      occasion: 'Club Event',
      createdAt: '2026-12-18T15:30:00+05:30',
      rewardThreshold: 600,
      rewardTiers: [
        {
          id: 'tier-c-350',
          label: 'Tea Break',
          threshold: 350,
          discountAmount: 30,
          freeDelivery: false,
          perkText: '₹30 off illustrative club order',
        },
        {
          id: 'tier-c-600',
          label: 'Club Perk',
          threshold: 600,
          discountAmount: 75,
          freeDelivery: true,
          perkText: 'Free delivery + ₹75 off illustrative group reward',
        },
      ],
      selectedDropZoneId: 'zone-academic-block',
      selectedDropTime: '4:30 PM',
      status: 'Active',
      estimatedSavingsPerOrder: 95,
      members: [
        {
          id: 'cm-1',
          name: 'Student A',
          avatarInitials: 'SA',
          accentColor: '#FC8019',
          dietaryPref: 'Veg',
          budgetHint: 140,
          role: 'Host',
          hostelZone: 'Academic Block Area',
          isJoined: true,
        },
        {
          id: 'cm-2',
          name: 'Student B',
          avatarInitials: 'SB',
          accentColor: '#168C83',
          dietaryPref: 'Veg',
          budgetHint: 140,
          role: 'Member',
          hostelZone: 'Academic Block Area',
          isJoined: true,
        },
        {
          id: 'cm-3',
          name: 'Student C',
          avatarInitials: 'SC',
          accentColor: '#18202B',
          dietaryPref: 'Non-Veg',
          budgetHint: 160,
          role: 'Member',
          hostelZone: 'Library Zone',
          isJoined: true,
        },
      ],
      cartItems: [
        {
          id: 'cci-1',
          menuItemId: 'm-bcb-1',
          restaurantId: 'rest-chai-bake',
          restaurantName: 'Brew & Crumbs Bakery',
          name: 'Masala Chai Flask (Serves 4)',
          price: 139,
          quantity: 1,
          isVeg: true,
          addedByMemberId: 'cm-1',
          addedByName: 'Student A',
          image: 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&w=600&q=80',
        },
        {
          id: 'cci-2',
          menuItemId: 'm-bcb-2',
          restaurantId: 'rest-chai-bake',
          restaurantName: 'Brew & Crumbs Bakery',
          name: 'Dark Fudge Brownie Box (2 pcs)',
          price: 125,
          quantity: 1,
          isVeg: true,
          addedByMemberId: 'cm-2',
          addedByName: 'Student B',
          image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
        },
        {
          id: 'cci-3',
          menuItemId: 'm-hrs-2',
          restaurantId: 'rest-roll-station',
          restaurantName: 'Hostel Roll Station',
          name: 'Double Chicken Tikka Roll',
          price: 159,
          quantity: 1,
          isVeg: false,
          addedByMemberId: 'cm-3',
          addedByName: 'Student C',
          image: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=600&q=80',
        },
      ],
    },
  ]
}
