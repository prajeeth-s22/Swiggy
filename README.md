# Swiggy Campus Circles

**Food tastes better together.**

Independent student product concept & functional prototype built for **Food for Thought 2.0** (Swiggy Innovation Competition 2026–27). Initial pilot concept: **VIT Vellore, Tamil Nadu, India**.

> **Disclaimer:** This is an independent student product concept. It is **not** officially launched, endorsed, or approved by Swiggy or VIT Vellore. All sample restaurants, ratings, menus, survey sample rows, carts, and business projections are illustrative unless explicitly labeled as validated user entries. No real payments or food orders are processed.

---

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Routes & Product Architecture

| Route | Module | Purpose |
| --- | --- | --- |
| `/` | Landing Page | Concept overview, live `VIT NIGHT OWLS` preview, problem hypotheses, solution, AI, pilot & CTA |
| `/experience` | Student Experience | Interactive campus day moments + Swiggy Food / Dineout ecosystem vision |
| `/discover` | Food Discovery | Search, Veg/Non-Veg, cuisine, category, `"Under ₹150"` budget filter & menus |
| `/circles` | Group Circles | Create/join circles via invite code (`VIT-OWL5`, `VIT-DES4`), add friends, configure thresholds |
| `/cart` | Shared Cart & Drops | Live ₹899 → ₹1,000 reward progress, split ledger, Campus Drops & simulated order confirmation |
| `/ai-intelligence` | Circle Intelligence AI & MCP | Deterministic scoring recommender + Swiggy Food MCP integration status & tool table |
| `/campus-insights` | Campus Primary Research | Anonymized 13-question survey, charts, data provenance filter, CSV import/export |
| `/business-impact` | Business Impact | Adjustable GMV scenario modeler (Conservative / Base / Optimistic), GMV vs est. revenue |
| `/roadmap` | Execution Roadmap | 6-phase rollout plan with dependencies, cost bands, risks, mitigations & KPIs |
| `/presentation` | 5-Slide Competition Deck | Print/PDF-ready landscape deck + downloadable Markdown notes |
| `/about` | About & Compliance | Editable team placeholders, privacy checklist & private demo info |

---

## Environment Configuration

Copy `.env.example` to `.env.local` if you want to connect optional services:

- `VITE_DEMO_MODE=true` — Default zero-auth local persistence via `localStorage`.
- `VITE_DEMO_PASSCODE=` — Optional preview gate for private judge walkthroughs (use hosting-level auth for production privacy).
- `VITE_SUPABASE_URL` & `VITE_SUPABASE_ANON_KEY` — Optional Supabase backend config (detected cleanly by `src/services/supabaseClient.ts`).
- `VITE_SWIGGY_MCP_PROXY_URL` — Optional backend proxy endpoint wrapping Swiggy Food MCP (`https://mcp.swiggy.com/food`) with OAuth 2.1 + PKCE.
- `VITE_AI_RECOMMENDATION_PROXY_URL` — Optional server-side LLM proxy endpoint (never store API keys in frontend variables).

---

## Research & Data Integrity

Every view distinguishes:
- **Demo Data / Simulated:** Seeded menus, demo ratings, `VIT NIGHT OWLS` cart, and 12 sample survey responses (`source: 'demo'`).
- **Research Hypothesis:** Problem statements and strategic assumptions.
- **Validated Entry:** Real anonymized responses submitted via `/campus-insights` or imported via CSV (`source: 'actual'`).
- **Planned / Expansion:** Campus Drops zones (require VIT Vellore & Swiggy approval) and Swiggy Dineout expansion concept.

See also:
- [docs/SWIGGY_MCP_INTEGRATION.md](docs/SWIGGY_MCP_INTEGRATION.md)
- [docs/DEMO_SCRIPT.md](docs/DEMO_SCRIPT.md)
