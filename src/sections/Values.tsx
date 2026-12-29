import { useRef } from 'react'
import { DoodleLink } from '../components/DoodleLink.tsx'
import { ImageSlot } from '../components/ImageSlot.tsx'
import { LabelSticker } from '../components/LabelSticker.tsx'
import { LogoMark } from '../components/Logo.tsx'
import { WordSticker } from '../components/WordSticker.tsx'
import { values } from '../content/site.ts'
import { useMediaQuery, useReducedMotion } from '../hooks/useMediaQuery.ts'
import { useScrollFrame } from '../hooks/useScrollFrame.ts'
import styles from './Values.module.css'

/** Inclinación de cada palabra y cuánto se adelanta o atrasa su tarjeta al hacer scroll. */
const motion = [
  { tilt: -5, drift: -0.04 },
  { tilt: 5, drift: 0.04, align: 'bottom' as const },
  { tilt: -6, drift: -0.05 },
  { tilt: -3, drift: 0.05 },
  { tilt: -7, drift: -0.04 },
]

export function Values() {
  const section = useRef<HTMLElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const wide = useMediaQuery('(width >= 900px)')
  const reducedMotion = useReducedMotion()
  const drifting = wide && !reducedMotion

  useScrollFrame(
    section,
    (element) => {
      const top = element.getBoundingClientRect().top - window.innerHeight / 2
      for (const [index, item] of [...list.current!.children].entries()) {
        const card = item as HTMLElement
        const frame = card.firstElementChild as HTMLElement
        const fromCenter = top + card.offsetTop + frame.offsetHeight / 2
        card.style.setProperty('--drift', `${(fromCenter * motion[index].drift).toFixed(1)}px`)
      }
    },
    drifting,
  )

  return (
    <section ref={section} id="conceptos" className={styles.values}>
      <div className={styles.intro}>
        <div className={styles.seal} aria-hidden="true">
          <LogoMark />
        </div>
        <p className={styles.eyebrow}>{values.eyebrow}</p>
        <h2>
          <span className={`font-display ${styles.title}`}>{values.title[0]}</span>{' '}
          <span className={`font-rounded ${styles.subtitle}`}>{values.title[1]}</span>
        </h2>
        <p className={styles.body}>{values.body}</p>
      </div>

      <ul ref={list} className={styles.cards} data-drifting={drifting}>
        {values.items.map(({ word, heading, body, color, wordColor, image }, index) => (
          <li key={word} className={styles.card}>
            <div className={styles.frame} style={{ borderColor: color }}>
              <ImageSlot image={image} align={motion[index].align ?? 'top'} />
              <WordSticker
                className={styles.word}
                word={word}
                color={wordColor}
                outline={color}
                tilt={motion[index].tilt}
              />
            </div>
            <h3>{heading}</h3>
            <p>{body}</p>
          </li>
        ))}
      </ul>

      <LabelSticker className={styles.sticker} lines={values.sticker} tilt={7} />
      <div className={styles.link}>
        <DoodleLink {...values.link} />
      </div>
    </section>
  )
}
