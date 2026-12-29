import { Arrow } from './Arrow.tsx'
import styles from './ActionButton.module.css'

type Props = { label: string } & (
  | { href: string; onClick?: undefined }
  | { href?: undefined; onClick: () => void }
)

export function ActionButton({ label, href, onClick }: Props) {
  const content = (
    <>
      <span className={styles.icon}>
        <Arrow />
      </span>
      <span className={styles.label}>{label}</span>
    </>
  )

  return href ? (
    <a className={styles.button} href={href}>
      {content}
    </a>
  ) : (
    <button className={styles.button} type="button" onClick={onClick}>
      {content}
    </button>
  )
}
