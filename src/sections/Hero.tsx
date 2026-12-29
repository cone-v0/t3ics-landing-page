import { Fragment, useRef } from 'react'
import { DoodleLink } from '../components/DoodleLink.tsx'
import { Mascot } from '../components/Mascot.tsx'
import { stickers } from '../components/stickers.ts'
import { hero } from '../content/site.ts'
import { useReducedMotion } from '../hooks/useMediaQuery.ts'
import { Marquee } from './Marquee.tsx'
import { useHeroMotion } from './useHeroMotion.ts'
import styles from './Hero.module.css'

const trailStickers = [
  stickers.star,
  stickers.cursor,
  stickers.cup,
  stickers.chat,
  stickers.popsicle,
  stickers.pencil,
]

export function Hero() {
  const section = useRef<HTMLElement>(null)
  const mascot = useRef<HTMLDivElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const trail = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useHeroMotion({ hero: section, mascot, title, trail }, !reducedMotion)

  return (
    <section ref={section} id="inicio" className={styles.hero}>
      <div ref={trail} className={styles.trail} aria-hidden="true">
        {[...trailStickers, ...trailStickers].map((src, index) => (
          <span key={index}>
            <img src={src} alt="" />
          </span>
        ))}
      </div>
      <Mascot ref={mascot} className={styles.mascot} />

      <div className={styles.content}>
        <p className={styles.lead}>
          {hero.lead[0]} <br />
          {hero.lead[1]}
        </p>
        <h1 ref={title} className={styles.title}>
          <span className="sr-only">{hero.title.map(({ text }) => text).join(' ')}</span>
          <span aria-hidden="true">
            {hero.title.map(({ text, rounded, breakAfter }) => (
              <Fragment key={text}>
                <span className={rounded ? styles.roundedWord : styles.word}>
                  {[...text].map((letter, index) => (
                    <span key={index} data-letter={rounded ? 'rounded' : 'display'}>
                      {letter}
                    </span>
                  ))}
                </span>
                {breakAfter && <br data-size={breakAfter} />}
              </Fragment>
            ))}
          </span>
        </h1>
        <DoodleLink {...hero.link} size="small" arrow="down" />
      </div>

      <Marquee />
    </section>
  )
}
