import { tape } from '../content/site.ts'
import styles from './Tape.module.css'

/** Cinta de precaución que monta sobre la unión de las dos secciones. */
export function Tape() {
  return (
    <aside className={styles.anchor} aria-label="Productos industriales">
      <div className={styles.tape}>
        <div className={styles.message}>
          <p>
            {tape.text}{' '}
            <a href={tape.link.href} target="_blank" rel="noopener">
              {tape.link.label}
              <span className="sr-only"> (se abre en otra pestaña)</span>
            </a>
          </p>
        </div>
      </div>
    </aside>
  )
}
