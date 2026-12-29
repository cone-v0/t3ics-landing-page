import { useRef, type CSSProperties } from 'react'
import { useInView } from '../hooks/useInView.ts'
import styles from './WordSticker.module.css'

type Props = {
  word: string
  color: string
  outline: string
  /** Inclinación en grados. */
  tilt: number
  className?: string
}

/**
 * Palabra gruesa con contorno de color, como una calcomanía recortada. Es SVG
 * porque el trazo de texto en CSS no permite esquinas redondeadas.
 */
export function WordSticker({ word, color, outline, tilt, className = '' }: Props) {
  const ref = useRef<SVGSVGElement>(null)
  const visible = useInView(ref, { threshold: 0.4, once: true })
  // `dx` compensa el espaciado que queda tras la última letra al centrar.
  const text = { x: '50%', y: '50%', dx: '0.0325em', dy: '0.35em', children: word.toLocaleUpperCase('es') }

  return (
    <svg
      ref={ref}
      className={`${styles.word} ${className}`}
      role="img"
      aria-label={word}
      data-visible={visible}
      style={{ '--tilt': `${tilt}deg`, '--outline': outline, color } as CSSProperties}
    >
      <text className={styles.outline} {...text} />
      <text {...text} />
    </svg>
  )
}
