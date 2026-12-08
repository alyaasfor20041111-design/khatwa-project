import { useEffect, useState } from 'react'

export function useScrollSpy(ids, offset = 150) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const onScroll = () => {
      const current = ids.filter((id) => document.getElementById(id)?.getBoundingClientRect().top <= offset).at(-1)
      if (current) setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [ids, offset])

  return active
}
