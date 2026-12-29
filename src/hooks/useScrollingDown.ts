import { useEffect, useState } from 'react'

/** Verdadero mientras se baja por la página; falso al subir o cerca del inicio. */
export function useScrollingDown(tolerance = 8) {
  const [down, setDown] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    const update = () => {
      const current = window.scrollY
      if (Math.abs(current - last) < tolerance) return
      setDown(current > last && current > 80)
      last = current
    }
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [tolerance])

  return down
}
