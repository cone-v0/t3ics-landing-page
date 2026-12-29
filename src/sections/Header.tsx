import { useEffect, useRef } from 'react'
import { Logo } from '../components/Logo.tsx'
import { contactLink, navigation } from '../content/site.ts'
import { useMediaQuery } from '../hooks/useMediaQuery.ts'
import { useOverDark } from '../hooks/useOverDark.ts'
import { useScrollingDown } from '../hooks/useScrollingDown.ts'
import styles from './Header.module.css'

export function Header() {
  const overDark = useOverDark()
  const scrollingDown = useScrollingDown()
  const wide = useMediaQuery('(width >= 900px)')
  const menu = useRef<HTMLDialogElement>(null)
  const closeMenu = () => menu.current?.close()

  // Si la ventana crece con el menú abierto, vuelve la navegación normal.
  useEffect(() => {
    if (wide) menu.current?.close()
  }, [wide])

  return (
    <header
      className={styles.header}
      data-tone={overDark ? 'dark' : 'light'}
      data-tucked={scrollingDown}
    >
      <a className={styles.logo} href="#inicio" aria-label="The Icecream Studio, ir al inicio">
        <Logo />
      </a>

      <nav className={styles.nav} aria-label="Principal">
        {navigation.map(({ label, href }) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <a className={styles.contact} href={contactLink.href}>
        {contactLink.label}
      </a>

      <button
        className={styles.menuButton}
        type="button"
        aria-haspopup="dialog"
        onClick={() => menu.current?.showModal()}
      >
        Menú
      </button>
      <dialog ref={menu} className={styles.menu} aria-label="Menú">
        <button className={styles.menuButton} type="button" onClick={closeMenu}>
          Cerrar
        </button>
        <nav aria-label="Principal">
          {[...navigation, contactLink].map(({ label, href }) => (
            <a key={href} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
        </nav>
      </dialog>
    </header>
  )
}
