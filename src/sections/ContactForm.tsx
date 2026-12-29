import { useRef, useState, type FormEvent } from 'react'
import { footer } from '../content/site.ts'
import {
  ACCEPTED,
  MAX_ATTACHMENT_MB,
  contactFields,
  getAttachments,
  sendContact,
  validateContact,
  type ContactErrors,
  type ContactField,
} from '../lib/contact.ts'
import styles from './ContactForm.module.css'

type Status = 'idle' | 'sending' | 'sent' | 'failed'

function describe(files: File[]) {
  if (files.length === 0) return `Adjuntar logo, brief o fotos · máx. ${MAX_ATTACHMENT_MB} MB`
  return files.length === 1 ? files[0].name : `${files.length} archivos adjuntos`
}

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null)
  const attachment = useRef<HTMLInputElement>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<ContactErrors>({})
  const [files, setFiles] = useState<File[]>([])

  /** Muestra los errores, lleva el foco al primero y dice si había alguno. */
  const showErrors = (found: ContactErrors) => {
    setErrors(found)
    const invalid = contactFields.find((field) => found[field])
    if (!invalid) return false
    setStatus('idle')
    ;(form.current!.elements.namedItem(invalid) as HTMLElement).focus()
    return true
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'sending') return

    const data = new FormData(form.current!)
    if (showErrors(validateContact(data))) return

    setStatus('sending')
    try {
      if (showErrors(await sendContact(data))) return
      form.current!.reset()
      setFiles([])
      setStatus('sent')
    } catch (error) {
      console.error(error)
      setStatus('failed')
    }
  }

  const clearError = (field: ContactField) => {
    if (errors[field]) setErrors({ ...errors, [field]: undefined })
    if (status !== 'sending') setStatus('idle')
  }

  const updateFiles = () => {
    const data = new FormData(form.current!)
    setFiles(getAttachments(data))
    setErrors({ ...errors, archivos: validateContact(data).archivos })
    setStatus('idle')
  }

  const removeFiles = () => {
    attachment.current!.value = ''
    updateFiles()
    attachment.current!.focus()
  }

  /** Atributos comunes para enlazar un campo con su etiqueta y su mensaje de error. */
  const field = (name: ContactField) => ({
    id: `campo-${name}`,
    name,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `campo-${name}-error` : undefined,
  })

  const errorMessage = (name: ContactField) =>
    errors[name] && (
      <p id={`campo-${name}-error`} className={styles.error}>
        {errors[name]}
      </p>
    )

  return (
    <form ref={form} className={styles.form} noValidate onSubmit={submit}>
      <div className={styles.field}>
        <label className="sr-only" htmlFor="campo-nombre">
          Nombre
        </label>
        <input
          {...field('nombre')}
          type="text"
          autoComplete="name"
          placeholder="Nombre"
          required
          onChange={() => clearError('nombre')}
        />
        {errorMessage('nombre')}
      </div>

      <div className={styles.field}>
        <label className="sr-only" htmlFor="campo-contacto">
          Correo o WhatsApp
        </label>
        <input
          {...field('contacto')}
          type="text"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="Correo o WhatsApp"
          required
          onChange={() => clearError('contacto')}
        />
        {errorMessage('contacto')}
      </div>

      <div className={`${styles.field} ${styles.message}`}>
        <label className="sr-only" htmlFor="campo-mensaje">
          Cuéntanos sobre tu marca o proyecto
        </label>
        <textarea
          {...field('mensaje')}
          placeholder="Cuéntanos sobre tu marca o proyecto"
          required
          onChange={() => clearError('mensaje')}
        />
        <div className={styles.attachment}>
          <input
            ref={attachment}
            {...field('archivos')}
            className="sr-only"
            type="file"
            accept={ACCEPTED}
            multiple
            onChange={updateFiles}
          />
          <label htmlFor="campo-archivos">
            <PaperClip />
            <span>{describe(files)}</span>
          </label>
          {files.length > 0 && (
            <button type="button" onClick={removeFiles}>
              Quitar
            </button>
          )}
        </div>
        {errorMessage('mensaje') || errorMessage('archivos')}
      </div>

      <div className={styles.send}>
        <p className={styles.invitation}>
          {footer.invitation[0]} <br />
          {footer.invitation[1]}
        </p>
        <button className={styles.submit} type="submit" aria-disabled={status === 'sending'}>
          {status === 'sending' ? 'Enviando…' : 'Cotizar mi proyecto'}
        </button>
        <p className={styles.status} role="status">
          {status === 'sent' && '¡Gracias! Recibimos tu mensaje y te responderemos pronto.'}
          {status === 'failed' && 'No pudimos enviar tu mensaje. Inténtalo de nuevo en unos minutos.'}
        </p>
      </div>
    </form>
  )
}

function PaperClip() {
  return (
    <svg viewBox="0 0 24 24" width="1.15em" height="1.15em" aria-hidden="true">
      <path
        d="m21 11.5-8.9 8.9a5.7 5.7 0 0 1-8.1-8.1l8.9-8.9a3.8 3.8 0 0 1 5.4 5.4l-8.9 8.9a1.9 1.9 0 0 1-2.7-2.7l8.2-8.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
