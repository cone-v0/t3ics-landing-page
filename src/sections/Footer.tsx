import { Logo } from '../components/Logo.tsx'
import { footer } from '../content/site.ts'
import { BackToTop } from './BackToTop.tsx'
import { ContactForm } from './ContactForm.tsx'
import styles from './Footer.module.css'

export function Footer() {
  const { privacy } = footer

  return (
    <footer id="contacto" className={styles.footer}>
      <div className={styles.main}>
        <h2 className={styles.question}>{footer.question}</h2>
        <a className={styles.logo} href="#inicio" aria-label="The Icecream Studio, ir al inicio">
          <Logo />
        </a>
        {footer.lists.map(({ title, items }) => (
          <div key={title} className={styles.list}>
            <h3>{title}</h3>
            <ul>
              {items.map((item) => (
                <li key={item}>
                  <a href="#servicios">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className={styles.contact}>
          <ContactForm />
        </div>
      </div>

      <div className={styles.legal}>
        <p>{footer.tagline}</p>
        <p>
          {footer.legal} ·{' '}
          {privacy.href ? <a href={privacy.href}>{privacy.label}</a> : privacy.label}
        </p>
      </div>

      <BackToTop />
    </footer>
  )
}
