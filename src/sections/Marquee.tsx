import { stickers } from '../components/stickers.ts'
import { marquee } from '../content/site.ts'
import styles from './Marquee.module.css'

/** Copias suficientes para que la cinta nunca se quede corta en pantallas anchas. */
const COPIES = 3

export function Marquee() {
  return (
    <div className={styles.marquee}>
      {Array.from({ length: COPIES }, (_, copy) => (
        <ul key={copy} className={styles.group} aria-hidden={copy > 0}>
          {marquee.map(({ text, sticker, ...item }) => (
            <li key={text}>
              <span className={'rounded' in item ? styles.rounded : styles.display}>{text}</span>
              <img className={styles[sticker]} src={stickers[sticker]} alt="" />
            </li>
          ))}
        </ul>
      ))}
    </div>
  )
}
