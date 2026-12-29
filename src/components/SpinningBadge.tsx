import { useId, useRef } from 'react'
import { useInView } from '../hooks/useInView.ts'
import { MarkPaths } from './Logo.tsx'
import styles from './SpinningBadge.module.css'

const RADIUS = 38.8
const VIEW_BOX = '-54 -54 108 108'
/** Reparte el lema por todo el anillo. Safari lo lee en `textPath` y Firefox en `text`. */
const fitRing = { textLength: 2 * Math.PI * RADIUS - 6, lengthAdjust: 'spacing' } as const

/**
 * Sello circular con el lema girando alrededor del helado. El anillo es un SVG
 * aparte para que lo gire la tarjeta gráfica: dentro del mismo SVG obligaría a
 * recalcular la página en cada fotograma.
 */
export function SpinningBadge({ text, className = '' }: { text: string; className?: string }) {
  const ring = useId()
  const badge = useRef<HTMLDivElement>(null)
  const visible = useInView(badge)

  return (
    <div ref={badge} className={`${styles.badge} ${className}`} data-visible={visible} aria-hidden="true">
      <svg viewBox={VIEW_BOX}>
        <circle r="54" fill="var(--yellow)" />
        <g transform="translate(-15.5 -21) scale(0.1915)">
          <MarkPaths withRegistered />
        </g>
      </svg>
      <svg className={styles.ring} viewBox={VIEW_BOX}>
        <path id={ring} d={`M0 ${-RADIUS}A${RADIUS} ${RADIUS} 0 1 1-.01 ${-RADIUS}`} fill="none" />
        <text {...fitRing}>
          <textPath href={`#${ring}`} {...fitRing}>
            {text}
          </textPath>
        </text>
      </svg>
    </div>
  )
}
