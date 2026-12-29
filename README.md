# The Icecream Studio · Landing page

Sitio de una sola página hecho con React, TypeScript y Vite, sin más dependencias.

## Empezar

```bash
npm install
npm run dev       # desarrollo
npm run lint      # reglas de código
npm run build     # comprueba tipos y genera dist/
npm run preview   # sirve dist/ para revisarlo
```

## Cambiar textos e imágenes

Todos los textos, enlaces, colores de tarjeta e imágenes están en `src/content/site.ts`.

Las fotos son marcadores con la medida recomendada. Para poner una real, guárdala en
`src/assets/photos/`, impórtala en `site.ts` y añade `src` y `alt` a su espacio:

```ts
import estudio from '../assets/photos/estudio.webp'

{ label: 'Imagen 01', width: 1200, height: 1480, src: estudio, alt: 'Equipo del estudio' }
```

Los proyectos usan `image: { src, alt }` dentro de cada elemento de `projects.items`.

## Formulario de contacto

Copia `.env.example` a `.env.local` y pon en `VITE_CONTACT_ENDPOINT` la dirección que recibe los
mensajes. Sin ella, el formulario muestra un error al enviar.

- Se envía un `POST` `multipart/form-data` con `nombre`, `contacto`, `mensaje` y `archivos`
  (cero o más, 10 MB en total).
- El servicio debe responder con un código 2xx y permitir el dominio del sitio por CORS.
- Vite lee la variable al compilar: si cambia, hay que volver a ejecutar `npm run build`.
- La validación del navegador no protege al servidor: valida ahí también los datos y los archivos.

## Estructura

| Carpeta | Contenido |
| --- | --- |
| `src/content/` | Textos, enlaces, colores de tarjeta e imágenes |
| `src/sections/` | Secciones de la página, en el orden de `App.tsx` |
| `src/components/` | Piezas que comparten varias secciones |
| `src/hooks/`, `src/lib/` | Scroll, puntero, validación y envío del formulario |
| `src/styles/` | Colores, tipografías y estilos base |

El diseño está medido a 1440 px de ancho. En CSS, `var(--u)` equivale a un píxel de ese diseño y
crece con la ventana; `var(--ui)` hace lo mismo para textos y controles, pero nunca baja de 1 px.
Por debajo de 900 px la composición pasa a una columna.

`src/assets/fonts/icecream-rounded.woff2` es una tipografía dibujada para imitar la redondeada del
diseño. Si tienes la original con licencia web, reemplaza ese archivo.
