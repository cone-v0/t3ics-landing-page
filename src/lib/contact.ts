export const MAX_ATTACHMENT_MB = 10

export const contactFields = ['nombre', 'contacto', 'mensaje', 'archivos'] as const

export type ContactField = (typeof contactFields)[number]
export type ContactErrors = Partial<Record<ContactField, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^\+?[\d\s().-]+$/

function isEmailOrPhone(value: string) {
  if (EMAIL.test(value)) return true
  const digits = value.replace(/\D/g, '').length
  return PHONE.test(value) && digits >= 10 && digits <= 15
}

export function getAttachments(data: FormData) {
  return data.getAll('archivos').filter((entry): entry is File => entry instanceof File && entry.name !== '')
}

export function validateContact(data: FormData): ContactErrors {
  const errors: ContactErrors = {}
  const text = (field: ContactField) => String(data.get(field) ?? '').trim()

  if (!text('nombre')) errors.nombre = 'Escribe tu nombre.'
  if (!text('contacto')) errors.contacto = 'Escribe tu correo o tu WhatsApp.'
  else if (!isEmailOrPhone(text('contacto')))
    errors.contacto = 'Revisa el correo o el número (10 dígitos).'
  if (!text('mensaje')) errors.mensaje = 'Cuéntanos un poco sobre tu proyecto.'

  const size = getAttachments(data).reduce((total, file) => total + file.size, 0)
  if (size > MAX_ATTACHMENT_MB * 1024 * 1024)
    errors.archivos = `Los archivos pesan más de ${MAX_ATTACHMENT_MB} MB.`

  return errors
}

/** Envía el formulario a `VITE_CONTACT_ENDPOINT` y falla si no lo aceptan. */
export async function sendContact(data: FormData) {
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT
  if (!endpoint) {
    throw new Error('Falta VITE_CONTACT_ENDPOINT: el formulario no tiene a dónde enviar los mensajes.')
  }
  if (getAttachments(data).length === 0) data.delete('archivos')

  const response = await fetch(endpoint, {
    method: 'POST',
    body: data,
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(60_000),
  })
  if (!response.ok) throw new Error(`El servidor del formulario respondió ${response.status}.`)
}
