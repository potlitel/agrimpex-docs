---
sidebar_position: 4
source_route: /auth/new-password
source_component: ResetCodeComponent
status: vigente
---

# Nueva contraseña

## Propósito

Valida el código recibido por correo y guarda una contraseña nueva.

## Acceso

- **Menú:** Autenticación → Nueva contraseña
- **Ruta directa:** `/auth/new-password`
- **Componente:** `ResetCodeComponent`

## Captura

![nueva-clave — captura real](/img/screenshots/autenticacion/nueva-clave.png)

*Captura tomada del backoffice Agrimpex.*

## Campos


<div class="table-wrapper">
<table>
  <caption>Campos</caption>
  <thead>
    <tr>
      <th scope="col">Campo</th>
      <th scope="col">Descripción</th>
      <th scope="col">Obligatorio</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Código</td>
        <td>Código de verificación recibido por correo.</td>
        <td>Sí</td>
      </tr>
      <tr>
        <td>Nueva contraseña</td>
        <td>Contraseña nueva de la cuenta.</td>
        <td>Sí</td>
      </tr>
      <tr>
        <td>Confirmar contraseña</td>
        <td>Repetición de la contraseña nueva.</td>
        <td>Sí</td>
      </tr>
  </tbody>
</table>
</div>


## Acciones


<div class="table-wrapper">
<table>
  <caption>Acciones</caption>
  <thead>
    <tr>
      <th scope="col">Acción</th>
      <th scope="col">Botón</th>
      <th scope="col">Rol</th>
      <th scope="col">Ruta</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Guardar contraseña</td>
        <td>Aceptar</td>
        <td>Público (sin autenticación)</td>
        <td><code>/auth/new-password</code></td>
      </tr>
      <tr>
        <td>Volver</td>
        <td>Volver</td>
        <td>Público (sin autenticación)</td>
        <td><code>/auth/forgot-password</code></td>
      </tr>
  </tbody>
</table>
</div>



## Formulario de nueva contraseña

La vista `/auth/new-password` pide el código recibido y la clave nueva. El código se introduce en cuatro casillas de un solo dígito: solo aceptan números, avanzan el foco automáticamente al completarse y las cuatro son obligatorias. Bajo el título «Crea tu nueva contraseña» se sitúan dos campos de contraseña:


<div class="table-wrapper">
<table>
  <caption>Formulario de nueva contraseña</caption>
  <thead>
    <tr>
      <th scope="col">Campo</th>
      <th scope="col">Contenido</th>
      <th scope="col">Obligatorio</th>
      <th scope="col">Validación</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Nueva contraseña</td>
        <td>Clave que sustituirá a la anterior.</td>
        <td>Sí</td>
        <td>Al menos 10 caracteres, con mayúscula, minúscula, número y carácter especial.</td>
      </tr>
      <tr>
        <td>Confirmar contraseña</td>
        <td>Repetición de la clave nueva.</td>
        <td>Sí</td>
        <td>Misma complejidad y coincidencia exacta con la clave nueva.</td>
      </tr>
  </tbody>
</table>
</div>


Los mensajes observables son «Campo obligatorio.», «La contraseña debe contener al menos una letra mayúscula, una letra minúscula, un número, un carácter especial y no menos de 10 caracteres.» y «Las contraseñas no coinciden.». El botón **Aceptar** envía el formulario y entra en estado de carga mientras espera la respuesta; la flecha de la cabecera regresa a `/auth/forgot-password`.

![Autenticación — formulario de nueva contraseña con las cuatro casillas del código](/img/screenshots/autenticacion/nueva-clave-nueva-clave-formulario.png)

*Captura tomada del backoffice Agrimpex: formulario de `/auth/new-password`.*


## Validación del código y errores

Antes de enviar se comprueba que las cuatro casillas del código estén completas: si falta alguna, aparece «Debe insertar el código de 4 dígitos enviado a su email». Si las contraseñas no cumplen la complejidad o no coinciden, el formulario no envía la petición y muestra los mensajes de validación indicados. El código se compone con los cuatro dígitos y la contraseña se cifra antes de enviarse, de modo que la clave no viaja en claro.

Si el servicio rechaza el código, la alerta muestra «El código enviado no es correcto o ha expirado.». Otras respuestas pueden indicar «Debe insertar el código de 4 dígitos enviado a su email.» o, ante un error general, «Lo sentimos, parece que se han detectado algunos errores. Vuelve a intentarlo.».

Cuando el cambio se acepta, aparece una confirmación de éxito y la aplicación vuelve a `/auth/login` para que el usuario acceda con la nueva contraseña.

![Autenticación — error de código expirado en nueva contraseña](/img/screenshots/autenticacion/nueva-clave-nueva-clave-error-codigo.png)

*Captura tomada del backoffice Agrimpex: estado de error de `/auth/new-password` con el aviso «El código enviado no es correcto o ha expirado.».*
