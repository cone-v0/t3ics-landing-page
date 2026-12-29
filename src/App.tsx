import { Closing } from './sections/Closing.tsx'
import { Footer } from './sections/Footer.tsx'
import { Header } from './sections/Header.tsx'
import { Hero } from './sections/Hero.tsx'
import { Projects } from './sections/Projects.tsx'
import { Services } from './sections/Services.tsx'
import { Studio } from './sections/Studio.tsx'
import { Tape } from './sections/Tape.tsx'
import { Values } from './sections/Values.tsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Studio />
        <Projects />
        <Services />
        <Values />
        <Tape />
        <Closing />
      </main>
      <Footer />
    </>
  )
}
