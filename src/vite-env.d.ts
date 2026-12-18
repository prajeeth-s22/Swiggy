/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_DEMO_MODE?: string
  readonly VITE_DEMO_PASSCODE?: string
  readonly VITE_SUPABASE_URL?: string
  readonly VITE_SUPABASE_ANON_KEY?: string
  readonly VITE_SWIGGY_MCP_PROXY_URL?: string
  readonly VITE_AI_RECOMMENDATION_PROXY_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
