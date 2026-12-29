import { useRef, type CSSProperties } from 'react'
import { useInView } from '../hooks/useInView.ts'
import styles from './LabelSticker.module.css'

type Props = {
  lines: string[]
  /** Inclinación en grados. */
  tilt: number
  className?: string
}

/** Etiqueta azul de dos líneas con borde blanco. */
export function LabelSticker({ lines: [top, bottom], tilt, className = '' }: Props) {
  const ref = useRef<HTMLParagraphElement>(null)
  const visible = useInView(ref, { threshold: 0.4, once: true })

  return (
    <p
      ref={ref}
      className={`${styles.sticker} ${className}`}
      data-visible={visible}
      style={{ '--tilt': `${tilt}deg` } as CSSProperties}
    >
      <span className={styles.top}>{top}</span> <span className={styles.bottom}>{bottom}</span>
    </p>
  )
}
