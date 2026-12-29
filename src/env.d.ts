/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL que recibe por POST (multipart/form-data) los mensajes del formulario. */
  readonly VITE_CONTACT_ENDPOINT?: string
}
