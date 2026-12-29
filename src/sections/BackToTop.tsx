import { useEffect, useState } from 'react'
import { Arrow } from '../components/Arrow.tsx'
import styles from './BackToTop.module.css'

/** Aparece al llegar al cierre de la página. */
export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const closing = document.getElementById('cierre')
    if (!closing) return
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting || entry.boundingClientRect.top < 0)
    })
    observer.observe(closing)
    return () => observer.disconnect()
  }, [])

  return (
    <a className={styles.button} href="#inicio" aria-label="Volver arriba" data-visible={visible}>
      <Arrow direction="up" />
    </a>
  )
}
