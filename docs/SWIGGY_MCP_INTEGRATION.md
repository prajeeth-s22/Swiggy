# Swiggy Food MCP Integration Documentation

## Status in This Prototype

- **Current Mode:** `Demo Mode` (Simulated Fallback)
- **Live Endpoint Referenced:** `https://mcp.swiggy.com/food`
- **Transport:** Streamable HTTP (Stateless JSON-RPC 2.0)
- **Authentication:** OAuth 2.1 with PKCE

No live Swiggy MCP session or credentials are connected inside this browser prototype. It **never** fabricates live API responses or places real orders.

---

## Documented Tool Mapping

| Tool Name | Stage | Prototype Handling |
| --- | --- | --- |
| `get_addresses` | Location | Replaced by illustrative Campus Drops zones (no PII stored) |
| `create_address` | Location | Disabled in demo |
| `search_restaurants` | Discovery | Mirrored locally via `searchRestaurantsViaAdapter()` filtering `OPEN` |
| `search_menu` | Discovery | Mirrored locally via keyword & budget filtering |
| `get_restaurant_menu` | Menu | Served from simulated VIT-area sample menu records |
| `get_food_cart` | Cart | Extended conceptually with multi-member local cart attribution |
| `update_food_cart` | Cart | Simulated locally in `localStorage` |
| `fetch_food_coupons` | Coupons | Replaced by configurable illustrative group reward tiers |
| `apply_food_coupon` | Coupons | Automatic milestone unlock simulation |
| `place_food_order` | Order | **Intentionally disabled** (zero real transactions) |
| `track_food_order` | Order | Simulated 4-stage order tracker |

---

## How to Connect a Live Proxy (Optional)

1. Run a backend proxy service (Node.js / Cloudflare Worker / FastAPI) that initiates OAuth 2.1 + PKCE with `https://mcp.swiggy.com/food`.
2. Store OAuth tokens strictly on the server (never inside `VITE_*` browser variables or `localStorage`).
3. Expose `/health` and read-only catalog proxy endpoints (`/search-restaurants`, `/restaurant-menu`).
4. Set `VITE_SWIGGY_MCP_PROXY_URL=https://your-proxy.example.com` in `.env.local`.
5. Keep `place_food_order` disabled during competition demos.
6. Re-check status from `/ai-intelligence#mcp` using the **Re-check Proxy Status** button.
