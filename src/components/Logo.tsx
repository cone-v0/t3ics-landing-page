import {
  LOGO_VIEWBOX,
  MARK_VIEWBOX,
  markEye,
  markStrokes,
  registered,
  wordmark,
} from './logoPaths.ts'

/** Trazos del helado, sin `<svg>`, para reutilizarlos dentro de otros dibujos. */
export function MarkPaths({ withRegistered = false }: { withRegistered?: boolean }) {
  return (
    <>
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {markStrokes.map(({ width, d }) => (
          <path key={d} strokeWidth={width} d={d} />
        ))}
        {withRegistered && <circle {...registered.circle} />}
      </g>
      <circle {...markEye} fill="currentColor" />
      {withRegistered && <path d={registered.letter} fill="currentColor" />}
    </>
  )
}

export function LogoMark({ className, withRegistered }: { className?: string; withRegistered?: boolean }) {
  return (
    <svg className={className} viewBox={MARK_VIEWBOX} aria-hidden="true">
      <MarkPaths withRegistered={withRegistered} />
    </svg>
  )
}

/** El helado toma `color`; las letras, `--logo-text` si está definida. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox={LOGO_VIEWBOX} aria-hidden="true">
      <MarkPaths withRegistered />
      <g style={{ fill: 'var(--logo-text, currentColor)', transition: 'fill 0.3s' }}>
        {wordmark.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  )
}
