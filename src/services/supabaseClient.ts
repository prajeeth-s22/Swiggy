/**
 * Clean Backend Abstraction Layer
 *
 * Defaults seamlessly to `localStorage` so the prototype works immediately
 * without requiring authentication or external credentials.
 * Optional Supabase configuration (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`)
 * is detected cleanly and surfaced as backend status without leaking secrets.
 */

const STORAGE_PREFIX = 'swiggy_campus_circles_v1:'

export const BACKEND_STATUS = {
  supabaseConfigured: Boolean(
    import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
  ),
  mode:
    import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
      ? ('Supabase + Local Cache' as const)
      : ('Local Demo Persistence' as const),
}

export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${key}`)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(value))
  } catch {
    // Gracefully ignore storage quota issues in demo mode
  }
}

export function clearAllAppStorage(): void {
  try {
    const keysToRemove: string[] = []
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i)
      if (k && k.startsWith(STORAGE_PREFIX)) {
        keysToRemove.push(k)
      }
    }
    keysToRemove.forEach((k) => window.localStorage.removeItem(k))
  } catch {
    // Ignore errors
  }
}
