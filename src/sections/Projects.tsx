import { useRef, type CSSProperties } from 'react'
import { ActionButton } from '../components/ActionButton.tsx'
import { MarkPaths } from '../components/Logo.tsx'
import { SpinningBadge } from '../components/SpinningBadge.tsx'
import { projects, type Project } from '../content/site.ts'
import { useReducedMotion } from '../hooks/useMediaQuery.ts'
import { useScrollFrame } from '../hooks/useScrollFrame.ts'
import { clamp } from '../lib/math.ts'
import styles from './Projects.module.css'

const { items } = projects
const LAST = items.length - 1
/** Tarjetas que asoman por detrás de la primera. */
const VISIBLE_BEHIND = 2

/** Avance de la pila: 0 en la primera tarjeta y `LAST` en la última. */
function getProgress(section: HTMLElement) {
  const travel = section.offsetHeight - window.innerHeight
  return clamp(-section.getBoundingClientRect().top / travel, 0, 1) * LAST
}

export function Projects() {
  const section = useRef<HTMLElement>(null)
  const list = useRef<HTMLOListElement>(null)
  // Sin animaciones, los proyectos se muestran en cuadrícula en vez de apilados.
  const stacked = !useReducedMotion()

  useScrollFrame(
    section,
    (element) => {
      const progress = getProgress(element)
      for (const [index, card] of [...list.current!.children].entries()) {
        const { style } = card as HTMLElement
        style.setProperty('--level', clamp(index - progress, 0, VISIBLE_BEHIND).toFixed(4))
        style.setProperty('--exit', clamp(progress - index, 0, 1).toFixed(4))
      }
    },
    stacked,
  )

  const showNext = () => {
    const element = section.current!
    const next = Math.floor(getProgress(element) + 0.05) + 1
    if (next > LAST) {
      document.getElementById('servicios')?.scrollIntoView()
      return
    }
    const travel = element.offsetHeight - window.innerHeight
    const top = element.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + (next / LAST) * travel })
  }

  return (
    <section
      ref={section}
      id="proyectos"
      className={styles.projects}
      data-dark
      data-stacked={stacked}
      style={{ '--count': items.length } as CSSProperties}
    >
      <div className={styles.stage}>
        <p className={styles.lead}>
          {projects.lead[0]} <br />
          {projects.lead[1]}
        </p>
        <h2 className={styles.title}>
          <span className="font-display">{projects.title[0]}</span>{' '}
          <span className={`font-rounded ${styles.rounded}`}>{projects.title[1]}</span>
        </h2>

        <ol ref={list} className={styles.stack}>
          {items.map((project, index) => (
            <li key={project.name} style={{ zIndex: items.length - index }}>
              <ProjectCard {...project} />
            </li>
          ))}
        </ol>

        {stacked && <ActionButton label={projects.action} onClick={showNext} />}
        <SpinningBadge className={styles.badge} text={projects.badge} />
      </div>
    </section>
  )
}

function ProjectCard({ name, caption, colors, image }: Project) {
  return (
    <article
      className={styles.card}
      style={{ borderColor: colors.border, background: colors.background, color: colors.text }}
    >
      {image ? (
        <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
      ) : (
        <svg viewBox="0 0 688 379.4" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ color: colors.line }}>
          <g transform="translate(281.5 -230.8) rotate(8.91) scale(4.148)">
            <MarkPaths />
          </g>
        </svg>
      )}
      <p className={styles.caption}>{caption}</p>
      <h3 className={`font-display ${styles.name}`}>{name}</h3>
    </article>
  )
}
