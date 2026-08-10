import { useState, useEffect } from 'react'

/**
 * useLocalStorage
 * A reusable hook that keeps a piece of React state in sync with
 * window.localStorage so user preferences survive refreshes/reboots.
 *
 * @param {string} key - localStorage key
 * @param {*} initialValue - fallback value if nothing is stored yet
 */
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored !== null ? JSON.parse(stored) : initialValue
    } catch (err) {
      console.warn(`useLocalStorage: could not read key "${key}"`, err)
      return initialValue
    }
  })

  // Only re-runs when `key` or `value` change -> avoids infinite render loops
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (err) {
      console.warn(`useLocalStorage: could not write key "${key}"`, err)
    }
  }, [key, value])

  return [value, setValue]
}
