// public/contacto.php repite estas reglas: si cambias una, cámbiala en los dos archivos.
export const MAX_ATTACHMENT_MB = 10
const MAX_ATTACHMENTS = 10
export const ACCEPTED = 'image/*,.pdf,.ai,.eps,.psd,.zip,.doc,.docx,.ppt,.pptx'
const ATTACHMENT = /\.(jpe?g|png|gif|webp|avif|hei[cf]|bmp|tiff?|svg|pdf|ai|eps|psd|zip|docx?|pptx?)$/i
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^\+?[\d\s().-]+$/

export const contactFields = ['nombre', 'contacto', 'mensaje', 'archivos'] as const

export type ContactField = (typeof contactFields)[number]
export type ContactErrors = Partial<Record<ContactField, string>>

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

  const files = getAttachments(data)
  const size = files.reduce((total, file) => total + file.size, 0)
  if (!files.every((file) => ATTACHMENT.test(file.name)))
    errors.archivos = 'Solo recibimos imágenes, PDF, AI, EPS, PSD, ZIP, Word y PowerPoint.'
  else if (size > MAX_ATTACHMENT_MB * 1024 * 1024)
    errors.archivos = `Los archivos pesan más de ${MAX_ATTACHMENT_MB} MB.`
  else if (files.length > MAX_ATTACHMENTS)
    errors.archivos = `Puedes adjuntar hasta ${MAX_ATTACHMENTS} archivos.`

  return errors
}

/**
 * Envía el formulario a contacto.php. Devuelve los errores de los campos que el servidor
 * rechace, vacío si aceptó el mensaje, y lanza un error si el envío falla.
 */
export async function sendContact(data: FormData): Promise<ContactErrors> {
  const files = getAttachments(data)
  data.delete('archivos')
  // PHP solo recibe varios archivos con el mismo nombre si termina en corchetes.
  for (const file of files) data.append('archivos[]', file)

  const response = await fetch(`${import.meta.env.BASE_URL}contacto.php`, {
    method: 'POST',
    body: data,
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(180_000),
  })
  // Sin PHP, como en `npm run dev`, el servidor contesta 200 con el código del archivo.
  const result = await response.json().catch(() => null)
  if (response.ok && result?.ok) return {}

  const errors: ContactErrors = result?.errores ?? {}
  if (contactFields.some((field) => errors[field])) return errors
  const reason = result ? '' : ' sin JSON; ¿el servidor ejecuta PHP?'
  throw new Error(`El formulario no se envió: contacto.php respondió ${response.status}${reason}`)
}
