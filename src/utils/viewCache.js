// What a page last showed, kept in memory while the app is open. Coming back to a
// page shows it at once and the fresh answer replaces it when it arrives, so
// "Loading" is only seen the first time. Cleared on sign-in and sign-out, so nobody
// sees the previous account's content. Never keep secrets here (2FA setup, codes).
import { useCallback, useState } from 'react'

let seen = new Map()
export const clearViewCache = () => { seen = new Map() }
export const recall = (key) => seen.get(key)
export const remember = (key, value) => { seen.set(key, value) }

const same = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b)

// like useState, for content fetched under `key`
export function useRemembered(key, first = null) {
  const [initial] = useState(first)
  const [home] = useState(() => seen)            // an answer that arrives after signing out is dropped
  const [box, setBox] = useState({ key: null, value: null })
  const value = box.key === key ? box.value : home.has(key) ? home.get(key) : initial
  const set = useCallback((v) => {
    if (home !== seen) return
    const old = home.has(key) ? home.get(key) : initial, next = typeof v === 'function' ? v(old) : v
    const kept = same(old, next) ? old : next    // unchanged: keep the object, so nothing re-runs or scrolls
    home.set(key, kept)
    setBox((b) => (b.key === key && b.value === kept ? b : { key, value: kept }))
  }, [key, home, initial])
  return [value, set]
}
