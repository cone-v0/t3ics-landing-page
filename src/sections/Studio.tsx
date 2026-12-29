import { ActionButton } from '../components/ActionButton.tsx'
import { ImageSlot } from '../components/ImageSlot.tsx'
import { LabelSticker } from '../components/LabelSticker.tsx'
import { studio } from '../content/site.ts'
import styles from './Studio.module.css'

export function Studio() {
  return (
    <section id="estudio" className={styles.studio}>
      <div className={styles.collage}>
        <div className={`${styles.frame} ${styles.portrait}`}>
          <ImageSlot image={studio.images[0]} />
        </div>
        <div className={`${styles.frame} ${styles.polaroid}`}>
          <ImageSlot image={studio.images[1]} />
        </div>
        <LabelSticker className={styles.sticker} lines={studio.sticker} tilt={-8} />
      </div>

      <div className={styles.copy}>
        <p className={styles.eyebrow}>{studio.eyebrow}</p>
        <h2>
          <span className={`font-display ${styles.title}`}>{studio.title[0]}</span>{' '}
          <span className={`font-rounded ${styles.subtitle}`}>{studio.title[1]}</span>
        </h2>
        <p className={styles.body}>{studio.body}</p>
        <ActionButton {...studio.action} />
      </div>
    </section>
  )
}
