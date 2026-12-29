import { useEffect, useState } from 'react'

/**
 * Indica si a la altura del logotipo hay una sección marcada con `data-dark`,
 * para pintarlo en blanco.
 */
export function useOverDark() {
  const [overDark, setOverDark] = useState(false)

  useEffect(() => {
    const under = new Set<Element>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) under.add(target)
          else under.delete(target)
        }
        setOverDark(under.size > 0)
      },
      // Una línea horizontal al 6 % de la ventana, donde queda el logotipo.
      { rootMargin: '-6% 0px -94% 0px' },
    )
    document.querySelectorAll('[data-dark]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return overDark
}
