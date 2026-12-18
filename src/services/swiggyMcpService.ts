import { SAMPLE_RESTAURANTS } from '@/data/restaurants'
import type { McpConnectionStatus, McpToolDescriptor, Restaurant } from '@/types'

/**
 * Swiggy Food MCP Integration Service Layer
 *
 * Public documentation reference:
 * - Server: Swiggy Food MCP Server (https://mcp.swiggy.com/food)
 * - Transport: Streamable HTTP (Stateless JSON-RPC 2.0)
 * - Auth: OAuth 2.1 with PKCE (never pass raw credentials in frontend code)
 *
 * IMPORTANT:
 * This browser prototype does NOT connect directly to `https://mcp.swiggy.com/food`
 * and NEVER fabricates live API responses. When `VITE_SWIGGY_MCP_PROXY_URL` is unset
 * or unreachable, all methods transparently return clearly tagged simulated demo data.
 */

export const SWIGGY_MCP_ENDPOINT = 'https://mcp.swiggy.com/food'
const MCP_PROXY_URL = import.meta.env.VITE_SWIGGY_MCP_PROXY_URL as string | undefined

export const SWIGGY_MCP_TOOLS: McpToolDescriptor[] = [
  {
    name: 'get_addresses',
    stage: 'Location',
    description: 'Retrieves saved delivery addresses (paginated) for the OAuth-authenticated user.',
    parameters: ['page'],
    supportedInPrototype: false,
    mode: 'demo',
    note: 'Requires live OAuth 2.1 session. Prototype uses illustrative Campus Drops zones instead.',
  },
  {
    name: 'create_address',
    stage: 'Location',
    description: 'Creates a delivery address with automatic geocoding from text description.',
    parameters: ['addressLine', 'label'],
    supportedInPrototype: false,
    mode: 'unavailable',
    note: 'Disabled in demo to avoid collecting personal address data.',
  },
  {
    name: 'search_restaurants',
    stage: 'Discovery',
    description: 'Primary discovery entry point. Searches restaurants by addressId and query; agents filter availabilityStatus === "OPEN".',
    parameters: ['addressId', 'query'],
    supportedInPrototype: true,
    mode: 'demo',
    note: 'Mirrored in prototype with local simulated catalog fallback.',
  },
  {
    name: 'search_menu',
    stage: 'Discovery',
    description: 'Searches directly for specific dishes and menu items across nearby delivery restaurants.',
    parameters: ['addressId', 'query'],
    supportedInPrototype: true,
    mode: 'demo',
    note: 'Mirrored locally via instant keyword & budget filtering.',
  },
  {
    name: 'get_restaurant_menu',
    stage: 'Menu',
    description: 'Fetches a structured, paginated list of menu categories, items, variants, and add-ons.',
    parameters: ['restaurantId', 'addressId'],
    supportedInPrototype: true,
    mode: 'demo',
    note: 'Served from simulated VIT-area sample menu records in demo mode.',
  },
  {
    name: 'get_food_cart',
    stage: 'Cart & Coupons',
    description: 'Reads the current individual Swiggy cart state for the authenticated session.',
    parameters: ['addressId'],
    supportedInPrototype: true,
    mode: 'demo',
    note: 'Campus Circles extends this concept with multi-member attribution locally.',
  },
  {
    name: 'update_food_cart',
    stage: 'Cart & Coupons',
    description: 'Adds, removes, or updates item quantities in the Swiggy Food cart.',
    parameters: ['restaurantId', 'items'],
    supportedInPrototype: true,
    mode: 'demo',
    note: 'Simulated locally with localStorage persistence; no real Swiggy cart modified.',
  },
  {
    name: 'fetch_food_coupons',
    stage: 'Cart & Coupons',
    description: 'Lists eligible offers and discount coupons for the active cart.',
    parameters: ['addressId'],
    supportedInPrototype: true,
    mode: 'demo',
    note: 'Illustrative configurable group reward tiers replace live coupons in demo mode.',
  },
  {
    name: 'apply_food_coupon',
    stage: 'Cart & Coupons',
    description: 'Applies a selected coupon code to the cart.',
    parameters: ['couponCode'],
    supportedInPrototype: false,
    mode: 'demo',
    note: 'Automatic group milestone unlock simulates reward application locally.',
  },
  {
    name: 'place_food_order',
    stage: 'Order',
    description: 'Places a live food order (production transaction).',
    parameters: ['addressId', 'paymentMethod'],
    supportedInPrototype: false,
    mode: 'unavailable',
    note: 'Intentionally disabled. Prototype only simulates confirmation with zero payments.',
  },
  {
    name: 'track_food_order',
    stage: 'Order',
    description: 'Monitors live delivery progress for an active order.',
    parameters: ['orderId'],
    supportedInPrototype: false,
    mode: 'demo',
    note: 'Replaced by an interactive simulated order-stage timeline.',
  },
]

export interface McpStatusSnapshot {
  status: McpConnectionStatus
  endpoint: string
  proxyConfigured: boolean
  lastCheckedAt: string
  summary: string
  dataSourceLabel: 'Live MCP' | 'Simulated Demo Data' | 'Unavailable'
}

export async function checkMcpStatus(): Promise<McpStatusSnapshot> {
  const checkedAt = new Date().toISOString()

  if (!MCP_PROXY_URL) {
    return {
      status: 'demo',
      endpoint: SWIGGY_MCP_ENDPOINT,
      proxyConfigured: false,
      lastCheckedAt: checkedAt,
      summary:
        'No secure MCP proxy URL configured (`VITE_SWIGGY_MCP_PROXY_URL` is blank). Running safely in Demo Mode with clearly labeled simulated catalog data.',
      dataSourceLabel: 'Simulated Demo Data',
    }
  }

  try {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 3000)
    const response = await fetch(`${MCP_PROXY_URL.replace(/\/$/, '')}/health`, {
      method: 'GET',
      signal: controller.signal,
    })
    clearTimeout(timer)

    if (response.ok) {
      return {
        status: 'connected',
        endpoint: MCP_PROXY_URL,
        proxyConfigured: true,
        lastCheckedAt: checkedAt,
        summary: 'Secure backend MCP proxy responded healthy. Discovery tools ready for authorized OAuth sessions.',
        dataSourceLabel: 'Live MCP',
      }
    }

    return {
      status: 'unavailable',
      endpoint: MCP_PROXY_URL,
      proxyConfigured: true,
      lastCheckedAt: checkedAt,
      summary: `Proxy returned HTTP ${response.status}. Falling back cleanly to simulated demo catalog.`,
      dataSourceLabel: 'Simulated Demo Data',
    }
  } catch {
    return {
      status: 'unavailable',
      endpoint: MCP_PROXY_URL,
      proxyConfigured: true,
      lastCheckedAt: checkedAt,
      summary: 'Configured MCP proxy is unreachable. Prototype remains fully functional using simulated demo data.',
      dataSourceLabel: 'Simulated Demo Data',
    }
  }
}

/**
 * Mirrors `search_restaurants` canonical behavior (filters OPEN availability),
 * strictly returning simulated data when live proxy isn't connected.
 */
export async function searchRestaurantsViaAdapter(params: {
  query?: string
  vegOnly?: boolean
  maxPrice?: number
  cuisine?: string
}): Promise<{
  restaurants: Restaurant[]
  source: 'demo' | 'live'
  toolCalled: string
}> {
  const q = (params.query ?? '').trim().toLowerCase()
  const filtered = SAMPLE_RESTAURANTS.filter((r) => {
    if (r.availabilityStatus !== 'OPEN') return false
    if (params.vegOnly && !r.isVegOnly && !r.menu.some((m) => m.isVeg)) return false
    if (params.cuisine && params.cuisine !== 'All' && !r.cuisine.includes(params.cuisine)) return false
    if (params.maxPrice && !r.menu.some((m) => m.price <= params.maxPrice!)) return false
    if (!q) return true
    return (
      r.name.toLowerCase().includes(q) ||
      r.cuisine.some((c) => c.toLowerCase().includes(q)) ||
      r.category.toLowerCase().includes(q) ||
      r.menu.some((m) => m.name.toLowerCase().includes(q) || m.tags.some((t) => t.toLowerCase().includes(q)))
    )
  })

  return {
    restaurants: filtered,
    source: 'demo',
    toolCalled: 'search_restaurants (local simulated fallback)',
  }
}
