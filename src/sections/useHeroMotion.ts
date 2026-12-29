import { useEffect, type RefObject } from 'react'
import { clamp } from '../lib/math.ts'

/** Radio, en píxeles de diseño, en el que la mascota deforma las letras. */
const REACH = 250
/** Distancia recorrida entre un sticker y el siguiente. */
const TRAIL_GAP = 150
/** Lo que dura un sticker en pantalla, en segundos. */
const STICKER_LIFE = 1.7
/** Milisegundos sin tocar la pantalla antes de que la mascota vuelva a su sitio. */
const TOUCH_REST = 2200
/** Fuerza con la que la mascota tira hacia el puntero. */
const PULL = 9

type Axis = { value: number; speed: number }
type Letter = { element: HTMLElement; x: number; y: number; near: number }

type Refs = {
  hero: RefObject<HTMLElement | null>
  mascot: RefObject<HTMLElement | null>
  title: RefObject<HTMLElement | null>
  trail: RefObject<HTMLElement | null>
}

/**
 * Muelle con amortiguación crítica: arranca y frena con suavidad y no rebota.
 * La solución es exacta, así que perder un fotograma no altera el recorrido.
 */
function pull(axis: Axis, goal: number, seconds: number) {
  const distance = axis.value - goal
  const push = (axis.speed + PULL * distance) * seconds
  const decay = Math.exp(-PULL * seconds)
  axis.value = goal + (distance + push) * decay
  axis.speed = (axis.speed - PULL * push) * decay
}

/**
 * La mascota persigue al puntero, va soltando stickers y engorda o estira las
 * letras que tiene cerca. Todo se escribe directo en el DOM para no renderizar
 * en cada fotograma.
 */
export function useHeroMotion({ hero, mascot, title, trail }: Refs, enabled: boolean) {
  useEffect(() => {
    const heroElement = hero.current
    const mascotElement = mascot.current
    const titleElement = title.current
    const trailElement = trail.current
    if (!heroElement || !mascotElement || !titleElement || !trailElement) return

    /** Hueco que ocupa la portada en la ventana. */
    let box = heroElement.getBoundingClientRect()
    let unit = 1
    let rest = { x: 0, y: 0 }
    let letters: Letter[] = []

    const measure = () => {
      box = heroElement.getBoundingClientRect()
      unit = mascotElement.offsetWidth / 337.5
      rest = {
        x: mascotElement.offsetLeft + mascotElement.offsetWidth / 2,
        y: mascotElement.offsetTop + mascotElement.offsetHeight / 2,
      }
      letters = [...titleElement.querySelectorAll<HTMLElement>('[data-letter]')].map((element) => {
        const { left, top, width, height } = element.getBoundingClientRect()
        return {
          element,
          x: left - box.left + width / 2,
          y: top - box.top + height / 2,
          near: -1,
        }
      })
    }

    /** Distancia de la mascota a su sitio. */
    const x: Axis = { value: 0, speed: 0 }
    const y: Axis = { value: 0, speed: 0 }
    const pointer = { x: 0, y: 0, active: false }

    const paintLetters = () => {
      for (const letter of letters) {
        const distance = Math.hypot(letter.x - rest.x - x.value, letter.y - rest.y - y.value)
        const near = clamp(1 - distance / (REACH * unit), 0, 1)
        if (Math.abs(near - letter.near) < 0.002) continue
        letter.near = near
        letter.element.style.setProperty('--near', near.toFixed(3))
      }
    }

    const stickers = [...trailElement.children] as HTMLElement[]
    let nextSticker = 0
    let travelled = 0
    let droppedAt = -STICKER_LIFE

    const dropSticker = () => {
      const sticker = stickers[nextSticker]
      nextSticker = (nextSticker + 1) % stickers.length
      const left = rest.x + x.value
      const top = rest.y + y.value
      const angle = Math.random() * 50 - 40
      // Cae y gira de principio a fin, sin quedarse quieto en ningún momento.
      const pose = (life: number, scale: number, flip = 0) => ({
        offset: life,
        opacity: 1,
        transform: `translate(${left}px, ${top + 70 * unit * life}px) translate(-50%, -50%) rotate(${angle + 45 * life}deg) rotate3d(1, 0.6, 0, ${flip}deg) scale(${scale})`,
      })
      sticker.animate(
        [
          { ...pose(0, 0.3), easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' },
          pose(0.2, 1),
          { ...pose(0.7, 1), easing: 'cubic-bezier(0.5, 0.25, 0.9, 0.7)' },
          pose(1, 0.5, 90),
        ],
        { duration: STICKER_LIFE * 1000 },
      )
    }

    let frame = 0
    let previous = 0
    let clock = 0

    const tick = (now: number) => {
      const seconds = clamp((now - previous) / 1000, 0, 0.1)
      previous = now
      clock += seconds

      const fromX = x.value
      const fromY = y.value
      pull(x, pointer.active ? pointer.x - rest.x : 0, seconds)
      pull(y, pointer.active ? pointer.y - rest.y : 0, seconds)

      // Se inclina y mira hacia donde va. Parada, sigue flotando y mirando
      // alrededor: en su sitio hacia la derecha; junto al puntero, al frente.
      const lean = Math.tanh(x.speed / (900 * unit))
      const home = clamp(1 - Math.hypot(x.value, y.value) / (REACH * unit), 0, 1)
      const turn = lean + (1 - Math.abs(lean)) * 0.5 * (home + Math.sin(clock / 1.4))
      const bob = 5 * unit * Math.sin(clock / 0.9)
      mascotElement.style.transform = `translate3d(${x.value.toFixed(2)}px, ${(y.value + bob).toFixed(2)}px, 0) rotate(${(lean * 7).toFixed(2)}deg)`
      mascotElement.style.setProperty('--turn', turn.toFixed(3))
      paintLetters()

      travelled += Math.hypot(x.value - fromX, y.value - fromY)
      // Nunca reutiliza un sticker que todavía se está viendo.
      const ready = clock - droppedAt > STICKER_LIFE / stickers.length
      if (travelled > TRAIL_GAP * unit && ready) {
        travelled = 0
        droppedAt = clock
        if (pointer.active) dropSticker()
      }

      frame = requestAnimationFrame(tick)
    }

    let mouse: PointerEvent | undefined
    let restTimer = 0

    const release = () => {
      mouse = undefined
      pointer.active = false
    }
    // Se escucha en toda la ventana: el menú está encima de la portada y, al
    // pasar por él, la mascota se quedaría parada.
    const follow = (event: PointerEvent) => {
      pointer.x = event.clientX - box.left
      pointer.y = event.clientY - box.top
      pointer.active = pointer.x >= 0 && pointer.x <= box.width && pointer.y >= 0 && pointer.y <= box.height
      mouse = event.pointerType === 'mouse' ? event : undefined
      window.clearTimeout(restTimer)
      if (!mouse) restTimer = window.setTimeout(release, TOUCH_REST)
    }
    // Al levantar el dedo también se dispara, pero entonces manda el temporizador.
    const leave = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') release()
    }
    // Al hacer scroll con el ratón quieto, es la portada la que se mueve debajo.
    const scroll = () => {
      box = heroElement.getBoundingClientRect()
      if (mouse) follow(mouse)
    }

    const start = () => {
      if (frame || !enabled) return
      previous = performance.now()
      frame = requestAnimationFrame(tick)
    }
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }

    const refresh = () => {
      measure()
      paintLetters()
    }
    refresh()

    const resize = new ResizeObserver(refresh)
    resize.observe(heroElement)
    resize.observe(titleElement)
    const visibility = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()))
    visibility.observe(heroElement)

    if (enabled) {
      window.addEventListener('pointermove', follow)
      window.addEventListener('pointerdown', follow)
      window.addEventListener('pointercancel', release)
      window.addEventListener('scroll', scroll, { passive: true })
      document.documentElement.addEventListener('pointerleave', leave)
    }

    return () => {
      stop()
      resize.disconnect()
      visibility.disconnect()
      window.clearTimeout(restTimer)
      window.removeEventListener('pointermove', follow)
      window.removeEventListener('pointerdown', follow)
      window.removeEventListener('pointercancel', release)
      window.removeEventListener('scroll', scroll)
      document.documentElement.removeEventListener('pointerleave', leave)
      mascotElement.removeAttribute('style')
    }
  }, [hero, mascot, title, trail, enabled])
}
