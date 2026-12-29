import { useEffect, useRef } from 'react'
import { ActionButton } from '../components/ActionButton.tsx'
import { Mascot } from '../components/Mascot.tsx'
import { closing } from '../content/site.ts'
import { useInView } from '../hooks/useInView.ts'
import { clamp } from '../lib/math.ts'
import styles from './Closing.module.css'

export function Closing() {
  const mascot = useRef<HTMLDivElement>(null)
  const inView = useInView(mascot)

  // La mascota mira hacia donde está el puntero, solo mientras está en pantalla.
  useEffect(() => {
    if (!inView) return
    const look = (event: PointerEvent) => {
      const element = mascot.current
      if (!element || event.pointerType !== 'mouse') return
      const { left, width } = element.getBoundingClientRect()
      const turn = (event.clientX - left - width / 2) / (window.innerWidth / 2)
      element.style.setProperty('--turn', clamp(turn, -1, 1).toFixed(2))
    }
    window.addEventListener('pointermove', look, { passive: true })
    return () => window.removeEventListener('pointermove', look)
  }, [inView])

  return (
    <section id="cierre" className={styles.closing} data-dark data-visible={inView}>
      <div className={styles.content}>
        <h2>
          <span className={`font-display ${styles.title}`}>{closing.title[0]}</span>{' '}
          <span className={`font-rounded ${styles.subtitle}`}>{closing.title[1]}</span>
        </h2>
        <p className={styles.body}>{closing.body}</p>
        <ActionButton {...closing.action} />
      </div>
      <Mascot ref={mascot} className={styles.mascot} />
    </section>
  )
}
