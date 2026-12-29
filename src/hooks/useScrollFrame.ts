import { useEffect, useEffectEvent, type RefObject } from 'react'

/**
 * Llama a `onFrame` una vez por fotograma mientras se hace scroll o cambia el
 * tamaño de la ventana, y solo cuando el elemento está en pantalla o a punto de
 * entrar.
 */
export function useScrollFrame<T extends HTMLElement>(
  ref: RefObject<T | null>,
  onFrame: (element: T) => void,
  enabled = true,
) {
  const run = useEffectEvent(onFrame)

  useEffect(() => {
    const element = ref.current
    if (!element || !enabled) return

    let frame = 0
    let near = false
    const update = () => {
      frame = 0
      run(element)
    }
    const request = () => {
      if (near && !frame) frame = requestAnimationFrame(update)
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting
        request()
      },
      { rootMargin: '25%' },
    )

    run(element)
    observer.observe(element)
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
    }
  }, [ref, enabled])
}
