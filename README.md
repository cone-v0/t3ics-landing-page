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

El formulario envía los mensajes a `contacto.php`, que los reenvía por correo con sus archivos. Se
publica junto con el resto del sitio y necesita un hosting con PHP 7.4 o posterior. Para activarlo
en cPanel:

1. En Cuentas de correo electrónico, crea el buzón que usará el servidor para entregar los mensajes;
   por ejemplo, `web@tudominio.com`. Como remitente se verá el nombre y el contacto de quien escribió
   y, si dejó su correo, la respuesta le llega directo.
2. Copia `contacto-config.ejemplo.php` como `contacto-config.php` y escribe ahí ese buzón, su
   contraseña y la dirección que recibirá los mensajes. Git ignora la copia.
3. En el Administrador de archivos, súbela a la carpeta que contiene a `public_html`, no adentro.
   Ahí nadie puede abrirla desde la web ni se pierde al actualizar el sitio.
4. Publica el sitio y manda un mensaje de prueba con un archivo.

Si la página dice que no pudo enviar el mensaje, busca `contacto.php:` en el archivo `error_log` de
`public_html` o, según el hosting, en la carpeta `logs` de tu cuenta:

| El registro dice | Qué hacer |
| --- | --- |
| `falta el archivo …` | Sube `contacto-config.php` a la ruta que indica la línea |
| `Invalid address: (to)` | Falta el correo en `para` o está mal escrito |
| `Could not authenticate` | Revisa `usuario` y `clave` |
| `did not match expected` | El certificado no es de tu dominio: pon en `servidor` el nombre que da cPanel en Cuentas de correo electrónico › Conectar dispositivos |
| `Could not connect to SMTP host` | Revisa `servidor` y `puerto`; si usas 465, prueba con 587 |

Acepta hasta 10 archivos y 10 MB en total, y 10 mensajes por hora desde una misma conexión. Las
reglas están en `public/contacto.php` y en `src/lib/contact.ts`: cámbialas en los dos.
`public/.user.ini` ajusta los límites de PHP a esa medida; si el hosting lo ignora y rechaza
archivos más ligeros, cambia `upload_max_filesize` y `post_max_size` desde cPanel.

`npm run dev` no ejecuta PHP, así que ahí el envío siempre falla. Para probarlo en tu computadora,
deja `contacto-config.php` en la raíz del proyecto y usa:

```bash
npm run build
php -d upload_max_filesize=10M -d post_max_size=12M -S localhost:8000 -t dist
```

`public/phpmailer/` es [PHPMailer](https://github.com/PHPMailer/PHPMailer) 7.5.3 sin cambios. Para
actualizarlo, reemplaza sus archivos por los de la carpeta `src/` de la versión nueva.

## Estructura

| Carpeta | Contenido |
| --- | --- |
| `src/content/` | Textos, enlaces, colores de tarjeta e imágenes |
| `src/sections/` | Secciones de la página, en el orden de `App.tsx` |
| `src/components/` | Piezas que comparten varias secciones |
| `src/hooks/`, `src/lib/` | Scroll, puntero, validación y envío del formulario |
| `src/styles/` | Colores, tipografías y estilos base |
| `public/` | Lo que se publica tal cual: ícono y envío del formulario |

El diseño está medido a 1440 px de ancho. En CSS, `var(--u)` equivale a un píxel de ese diseño y
crece con la ventana; `var(--ui)` hace lo mismo para textos y controles, pero nunca baja de 1 px.
Por debajo de 900 px la composición pasa a una columna.

`src/assets/fonts/icecream-rounded.woff2` es una tipografía dibujada para imitar la redondeada del
diseño. Si tienes la original con licencia web, reemplaza ese archivo.
