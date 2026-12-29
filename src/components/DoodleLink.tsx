import { Arrow } from './Arrow.tsx'
import styles from './DoodleLink.module.css'

type Props = {
  label: string
  href: string
  size?: 'small' | 'large'
  arrow?: 'right' | 'down'
}

/** Enlace con el subrayado a mano en forma de sonrisa. */
export function DoodleLink({ label, href, size = 'large', arrow = 'right' }: Props) {
  return (
    <a className={styles.link} data-size={size} data-arrow={arrow} href={href}>
      <span className={styles.label}>
        {label}
        <svg className={styles.smile} viewBox="0 0 100 14.5" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M1.2 1.5C1 3.4 1.9 5 3.8 5C5.2 5 6.4 4.6 7.2 3.9C18 10.2 34 13 50 13S83 10 93.8 3.2C94.3 4.2 95.5 4.9 96.6 4.9C98.5 4.8 99.2 3.1 97.5 1.2"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </span>
      <span className={styles.icon}>
        <Arrow direction={arrow} />
      </span>
    </a>
  )
}
