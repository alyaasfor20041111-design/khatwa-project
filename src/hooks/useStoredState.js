import { useState } from 'react'

const read = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

export function useStoredState(key, fallback) {
  const [value, setValue] = useState(() => read(key, fallback))

  const update = (next) => {
    setValue(next)
    try {
      localStorage.setItem(key, JSON.stringify(next))
    } catch {
      return false
    }
    return true
  }

  return [value, update]
}
