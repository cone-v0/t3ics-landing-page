/**
 * Textos, colores de tarjeta e imágenes de la página.
 *
 * Para poner una imagen real, importa el archivo y añade `src` y `alt` a su
 * espacio:
 *
 *   import estudio from '../assets/photos/estudio.webp'
 *   { label: 'Imagen 01', width: 1200, height: 1480, src: estudio, alt: '…' }
 *
 * Mientras no haya `src` se muestra el marcador con las medidas recomendadas.
 */

export type ImageSlotData = {
  label: string
  width: number
  height: number
  src?: string
  alt?: string
}

type CardColors = {
  border: string
  background: string
  line: string
  text: string
}

const BLUE = 'var(--blue)'
const YELLOW = 'var(--yellow)'
const ORANGE = 'var(--orange)'
const NAVY = 'var(--navy)'
const PAPER = 'var(--paper)'
const BLACK = 'var(--black)'
const WHITE = 'var(--white)'

export const navigation = [
  { label: 'Estudio', href: '#estudio' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Servicios', href: '#servicios' },
]

export const contactLink = { label: 'Contacto', href: '#contacto' }

export const hero = {
  lead: ['Branding, comunicación visual', 'y desarrollo de producto'],
  /** `breakAfter` indica dónde corta el titular en cada tamaño de pantalla. */
  title: [
    { text: 'Cada' },
    { text: 'marca', breakAfter: 'compact' },
    { text: 'tiene', breakAfter: 'wide' },
    { text: 'un', breakAfter: 'compact' },
    { text: 'sabor', rounded: true },
    { text: 'propio', rounded: true },
  ] as { text: string; rounded?: boolean; breakAfter?: 'wide' | 'compact' }[],
  link: { label: 'Descubre más', href: '#estudio' },
}

export const marquee = [
  { text: 'Diseño gráfico', sticker: 'pencil', rounded: true },
  { text: 'Empaques', sticker: 'cup' },
  { text: 'Comunicación digital', sticker: 'chat', rounded: true },
  { text: 'Desarrollo de producto', sticker: 'popsicle' },
  { text: 'Visualización 3D', sticker: 'cursor', rounded: true },
  { text: 'Branding', sticker: 'star' },
] as const

export const studio = {
  eyebrow: 'Quiénes somos',
  title: ['Marcas con', 'personalidad propia'],
  body: 'Estrategia, creatividad y diseño, desde la conceptualización hasta la manera en que tu marca se presenta y conecta con las personas.',
  action: { label: 'Conoce el estudio', href: '#conceptos' },
  sticker: ['Lo que se disfruta', 'se recuerda'],
  images: [
    { label: 'Imagen 01', width: 1200, height: 1480 },
    { label: 'Imagen 02', width: 800, height: 880 },
  ] as [ImageSlotData, ImageSlotData],
}

export type Project = {
  name: string
  caption: string
  colors: CardColors
  image?: { src: string; alt: string }
}

const caption = 'Espacio para tu proyecto'

export const projects = {
  lead: ['Una idea puede tomar', 'muchas formas.'],
  title: ['Trabajos', 'recientes'],
  action: 'Ver proyectos',
  badge: 'Lo que se disfruta se recuerda',
  items: [
    { name: 'Proyecto 01', caption, colors: { border: YELLOW, background: BLUE, line: YELLOW, text: WHITE } },
    { name: 'Proyecto 02', caption, colors: { border: BLUE, background: ORANGE, line: BLACK, text: BLACK } },
    { name: 'Proyecto 03', caption, colors: { border: ORANGE, background: NAVY, line: ORANGE, text: WHITE } },
    { name: 'Proyecto 04', caption, colors: { border: PAPER, background: YELLOW, line: WHITE, text: BLACK } },
    { name: 'Proyecto 05', caption, colors: { border: NAVY, background: BLACK, line: BLUE, text: WHITE } },
    { name: 'Proyecto 06', caption, colors: { border: ORANGE, background: PAPER, line: BLUE, text: BLACK } },
  ] as Project[],
}

export const services = {
  eyebrow: 'Nuestros servicios',
  title: ['Lo que', 'hacemos'],
  link: { label: 'Cuéntanos tu idea', href: '#contacto' },
  items: [
    {
      title: ['Branding'],
      body: 'La personalidad que hace reconocible a tu marca',
      color: BLUE,
      text: WHITE,
      image: { label: 'Imagen 03', width: 1000, height: 1320 },
    },
    {
      title: ['Diseño gráfico'],
      body: 'Identidad gráfica y diseño de empaques',
      color: YELLOW,
      text: BLACK,
      image: { label: 'Imagen 04', width: 1000, height: 1320 },
    },
    {
      title: ['Comunicación', 'visual'],
      body: 'Cómo se presenta y conversa tu marca',
      color: ORANGE,
      text: BLACK,
      image: { label: 'Imagen 05', width: 1000, height: 1220 },
    },
    {
      title: ['Desarrollo', 'de producto'],
      body: 'Del concepto a la visualización tridimensional',
      color: NAVY,
      text: WHITE,
      image: { label: 'Imagen 06', width: 1000, height: 1220 },
    },
  ] as { title: string[]; body: string; color: string; text: string; image: ImageSlotData }[],
}

export const values = {
  eyebrow: 'Creamos marcas que las personas puedan',
  title: ['Reconocer, disfrutar', 'y recordar'],
  body: 'Cinco conceptos orientan nuestro trabajo en branding, diseño gráfico, comunicación visual y desarrollo de producto.',
  sticker: ['Branding', 'Experience'],
  link: { label: 'Conversemos sobre tu marca', href: '#contacto' },
  items: [
    {
      word: 'Creatividad',
      heading: 'Cada idea admite nuevas combinaciones.',
      body: 'Exploramos, experimentamos y relacionamos elementos para construir la identidad de tu marca.',
      color: NAVY,
      wordColor: WHITE,
      image: { label: 'Imagen 07', width: 1000, height: 1270 },
    },
    {
      word: 'Cercanía',
      heading: 'Las grandes ideas comienzan con una conversación.',
      body: 'Escuchar, comprender y compartir ideas es parte fundamental de nuestro proceso de trabajo.',
      color: ORANGE,
      wordColor: WHITE,
      image: { label: 'Imagen 08', width: 1000, height: 1270 },
    },
    {
      word: 'Personalidad',
      heading: 'Cada marca tiene un sabor propio.',
      body: 'Identificamos lo que hace diferente a tu marca y lo traducimos en una identidad reconocible.',
      color: YELLOW,
      wordColor: BLUE,
      image: { label: 'Imagen 09', width: 1000, height: 1270 },
    },
    {
      word: 'Versatilidad',
      heading: 'Una idea puede tomar muchas formas.',
      body: 'Identidad gráfica, empaques, comunicación digital, desarrollo de producto y visualización tridimensional.',
      color: BLUE,
      wordColor: WHITE,
      image: { label: 'Imagen 10', width: 1000, height: 1270 },
    },
    {
      word: 'Experiencia',
      heading: 'Lo que se disfruta se recuerda.',
      body: 'Cuidamos las sensaciones, percepciones y recuerdos que tu marca genera en cada punto de contacto.',
      color: BLACK,
      wordColor: YELLOW,
      image: { label: 'Imagen 11', width: 1000, height: 1270 },
    },
  ] as {
    word: string
    heading: string
    body: string
    color: string
    wordColor: string
    image: ImageSlotData
  }[],
}

export const tape = {
  text: '¿Requieres un producto industrial o de manufactura? Visítanos en',
  link: { label: 'cone.com.mx', href: 'https://cone.com.mx' },
}

export const closing = {
  title: ['¿A qué sabe', 'tu marca?'],
  body: 'Cuéntanos tu historia. La convertimos en una identidad reconocible.',
  action: { label: 'Cuéntanos tu idea', href: '#contacto' },
}

export const footer = {
  question: '¿Tu marca aún no tiene un sabor propio?',
  lists: [
    {
      title: 'Servicios',
      items: ['Branding', 'Diseño gráfico', 'Comunicación visual', 'Desarrollo de producto'],
    },
    {
      title: 'Soluciones',
      items: ['Identidad gráfica', 'Empaques', 'Comunicación digital', 'Visualización 3D'],
    },
  ],
  invitation: ['Envíanos tu idea, tu logo o tus referencias', 'y cotiza tu proyecto de marca.'],
  tagline: 'Branding, comunicación visual y desarrollo de producto',
  legal: '© 2027 The Icecream Studio. Todos los derechos reservados',
  /** Sin `href` se muestra como texto; añádelo cuando exista la página. */
  privacy: { label: 'Aviso de privacidad' } as { label: string; href?: string },
}
