<?php

/**
 * Datos del correo que usa el formulario de contacto.
 *
 * Copia este archivo como contacto-config.php, llénalo y súbelo a la carpeta que contiene
 * a public_html, no adentro. Lleva una contraseña: no lo agregues a git.
 */

return [
    // Quién recibe los mensajes. Quién los escribe se toma solo de campo-contacto.
    'para' => '',

    // Buzón de tu dominio que usa el servidor para entregarlos, y su contraseña.
    // Si la contraseña lleva ' o \, escríbelos como \' y \\.
    'usuario' => 'web@tudominio.com',
    'clave' => '',

    // Servidor de ese buzón: puerto 465 con SSL o 587 con STARTTLS.
    'servidor' => 'mail.tudominio.com',
    'puerto' => 465,
];
