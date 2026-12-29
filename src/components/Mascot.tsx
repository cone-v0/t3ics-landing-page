import type { Ref } from 'react'
import body from '../assets/mascot/body.webp'
import face from '../assets/mascot/face.webp'
import stripes from '../assets/mascot/stripes.webp'
import styles from './Mascot.module.css'

type Props = {
  ref?: Ref<HTMLDivElement>
  className?: string
}

/**
 * El helado va en tres capas para que parezca girar: `--turn` (de -1 a 1)
 * desplaza la cara y, la mitad, las franjas del vaso.
 */
export function Mascot({ ref, className = '' }: Props) {
  return (
    <div ref={ref} className={`${styles.mascot} ${className}`} aria-hidden="true">
      <img src={body} alt="" width={588} height={796} />
      <img className={styles.face} src={face} alt="" width={588} height={796} />
      <img className={styles.stripes} src={stripes} alt="" width={588} height={796} />
    </div>
  )
}
