import { DoodleLink } from '../components/DoodleLink.tsx'
import { ImageSlot } from '../components/ImageSlot.tsx'
import { services } from '../content/site.ts'
import { useMediaQuery } from '../hooks/useMediaQuery.ts'
import styles from './Services.module.css'

export function Services() {
  // En teléfono es un carrusel: con el foco puesto también se mueve desde el teclado.
  const carousel = useMediaQuery('(width < 600px)')

  return (
    <section id="servicios" className={styles.services}>
      <p className={styles.eyebrow}>{services.eyebrow}</p>
      <h2 className={styles.title}>
        <span className="font-display">{services.title[0]}</span>{' '}
        <span className={`font-rounded ${styles.rounded}`}>{services.title[1]}</span>
      </h2>

      <ul className={styles.cards} aria-label="Servicios" tabIndex={carousel ? 0 : undefined}>
        {services.items.map(({ title, body, color, text, image }) => (
          <li
            key={image.label}
            className={styles.card}
            style={{ background: color, color: text }}
          >
            <div style={{ aspectRatio: image.width / image.height }}>
              <ImageSlot image={image} />
            </div>
            <div className={styles.caption} data-lines={title.length}>
              <h3 className="font-display">
                {title.map((line) => (
                  <span key={line}>{line} </span>
                ))}
              </h3>
              <p>{body}</p>
            </div>
          </li>
        ))}
      </ul>

      <DoodleLink {...services.link} />
    </section>
  )
}
