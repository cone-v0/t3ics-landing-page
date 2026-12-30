#!/usr/bin/env bash
# Sube dist/ a Neubox por FTP cifrado. Lo usa .github/workflows/deploy.yml.
# No borra nada: agrega o reemplaza los archivos del sitio y deja los demás como están.
set -euo pipefail

fail() {
  echo "::error title=No se publicó el sitio::$1"
  exit 1
}

for name in FTP_SERVER FTP_USERNAME FTP_PASSWORD; do
  [[ -n ${!name:-} ]] || fail "Falta el secreto $name. Agrégalo en GitHub, en Settings › Secrets and variables › Actions."
done

# Acepta también la dirección de cPanel copiada completa del navegador.
server=${FTP_SERVER#*://}
server=${server%%[:/]*}
root="ftp://$server"

ftp() {
  curl --silent --show-error --ssl-reqd --globoff --connect-timeout 30 --speed-time 60 \
    --user "$FTP_USERNAME:$FTP_PASSWORD" "$@"
}

explain() {
  local owner
  case $1 in
    6) fail "No existe el servidor de FTP_SERVER. Revisa cómo está escrito." ;;
    7 | 28) fail "El servidor no responde. Revisa FTP_SERVER; si está bien, pide a Neubox que permita entrar por FTP desde GitHub Actions." ;;
    60)
      owner=$(curl --silent --verbose --ssl-reqd "$root/" 2>&1 | sed -n 's/^\* *subject:.*CN=//p' || true)
      [[ $owner != "$server" ]] || fail "El certificado del servidor venció o no es de confianza. Pide a Neubox que lo renueve."
      fail "FTP_SERVER debe ser el nombre del servidor, no tu dominio.${owner:+ Su certificado es de $owner.}"
      ;;
    64) fail "El servidor no ofrece conexión cifrada y no se envió la contraseña. Consulta a Neubox cómo usar FTP con TLS." ;;
    67) fail "El servidor rechazó el acceso. Revisa FTP_USERNAME, que lleva el usuario completo (github@tudominio.com), y FTP_PASSWORD." ;;
    *) fail "Falló la conexión FTP (código $1 de curl). El detalle está en el registro, justo antes de este mensaje." ;;
  esac
}

listing=$(ftp "$root/") || explain $?

# Si la cuenta FTP abre la carpeta de otro sitio, se detiene antes de reemplazarlo.
if grep -qE '[[:space:]]index\.[[:alnum:]]+' <<<"$listing"; then
  page=$(ftp "$root/index.html" 2>/dev/null) || true
  [[ $page == *"The Icecream Studio"* ]] || fail "La carpeta de esta cuenta FTP ya tiene otro sitio y no se tocó. Corrige la carpeta de la cuenta en cPanel o, si ese sitio ya no sirve, borra su archivo index."
fi

cd "$(dirname "$0")/../dist"

# index.html va al final: así nunca pide archivos que todavía no están en el servidor.
uploads=()
while IFS= read -r file; do
  uploads+=(--upload-file "$file" "$root/$(dirname "$file")/")
done < <(find . -type f ! -path ./index.html; echo ./index.html)

ftp --ftp-create-dirs --fail-early --retry 2 "${uploads[@]}" || explain $?
echo "Sitio publicado: $((${#uploads[@]} / 3)) archivos."
