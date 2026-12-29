import type { ImageSlotData } from '../content/site.ts'
import styles from './ImageSlot.module.css'

type Props = {
  image: ImageSlotData
  /** Posición del texto del marcador. */
  align?: 'top' | 'bottom'
}

/** Imagen real si existe; si no, el marcador con las medidas recomendadas. */
export function ImageSlot({ image, align = 'bottom' }: Props) {
  const { label, width, height, src, alt = '' } = image

  if (src) {
    return (
      <img
        className={styles.image}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
      />
    )
  }

  return (
    <div
      className={styles.placeholder}
      data-align={align}
      role="img"
      aria-label={`${label}, espacio reservado para una imagen de ${width} por ${height} píxeles`}
    >
      <p className={styles.label}>{label}</p>
      <p className={styles.note}>Espacio reservado</p>
      <p className={styles.dimensions}>
        {width} × {height} px
      </p>
    </div>
  )
}
