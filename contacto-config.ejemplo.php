<?php

/**
 * Datos del correo que usa el formulario de contacto.
 *
 * Copia este archivo como contacto-config.php, llénalo y súbelo a la carpeta que contiene
 * a public_html, no adentro. Lleva una contraseña: no lo agregues a git.
 */

return [
    // Correo que recibe los mensajes.
    'para' => '',

    // Cuenta que los envía. Si la contraseña lleva ' o \, escríbelos como \' y \\.
    'usuario' => 'web@tudominio.com',
    'clave' => '',

    // Servidor de salida: puerto 465 con SSL o 587 con STARTTLS.
    'servidor' => 'mail.tudominio.com',
    'puerto' => 465,
];
