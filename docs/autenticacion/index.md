---
sidebar_position: 1
source_route: /auth
source_component: AuthPage
status: vigente
---

# Panel de acceso

## Propósito

Contenedor de las pantallas públicas de acceso y recuperación de clave.

## Acceso

- **Menú:** Autenticación → Panel de acceso
- **Ruta directa:** `/auth`
- **Componente:** `AuthPage`

## Captura

![index — captura real](/img/screenshots/autenticacion/index.png)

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
        <td>Correo electrónico</td>
        <td>Dato de acceso al sistema.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Contraseña</td>
        <td>Dato de acceso al sistema.</td>
        <td>No</td>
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
        <td>Acceder</td>
        <td>Acceder</td>
        <td>Público (sin autenticación)</td>
        <td><code>/auth/login</code></td>
      </tr>
      <tr>
        <td>Recuperar clave</td>
        <td>Continuar</td>
        <td>Público (sin autenticación)</td>
        <td><code>/auth/forgot-password</code></td>
      </tr>
  </tbody>
</table>
</div>



## Recorrido del acceso

El módulo se organiza alrededor de un contenedor público (`/auth`) que envuelve tres formularios. El enrutador declara las rutas `login`, `forgot-password` y `new-password`; tanto la ruta vacía como cualquier dirección no reconocida redirigen a `/auth/login`. Las cuatro vistas son públicas: no piden sesión ni rol para mostrarse.


<div class="table-wrapper">
<table>
  <caption>Recorrido del acceso</caption>
  <thead>
    <tr>
      <th scope="col">Vista</th>
      <th scope="col">Ruta pública</th>
      <th scope="col">Función</th>
      <th scope="col">Transición siguiente</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Contenedor de acceso</td>
        <td><code>/auth</code></td>
        <td>Presenta el marco común: ilustración lateral, área del formulario y pie con enlace legal.</td>
        <td>Redirige a <code>/auth/login</code>.</td>
      </tr>
      <tr>
        <td>Inicio de sesión</td>
        <td><code>/auth/login</code></td>
        <td>Valida correo y contraseña y abre la sesión.</td>
        <td>«Recuperala aquí» → <code>/auth/forgot-password</code>; con sesión válida, al inicio.</td>
      </tr>
      <tr>
        <td>Recuperar contraseña</td>
        <td><code>/auth/forgot-password</code></td>
        <td>Solicita el código de restablecimiento.</td>
        <td><strong>Continuar</strong> → <code>/auth/new-password</code>; <strong>Cancelar</strong> → <code>/auth/login</code>.</td>
      </tr>
      <tr>
        <td>Nueva contraseña</td>
        <td><code>/auth/new-password</code></td>
        <td>Valida el código y guarda la clave nueva.</td>
        <td>Tras el éxito → <code>/auth/login</code>; la flecha → <code>/auth/forgot-password</code>.</td>
      </tr>
  </tbody>
</table>
</div>


![Autenticación — formulario de inicio de sesión del recorrido público](/img/screenshots/autenticacion/index-recorrido-login.png)

*Captura tomada del backoffice Agrimpex: `/auth/login` con los campos vacíos.*

![Autenticación — solicitud del código de recuperación](/img/screenshots/autenticacion/index-recorrido-recuperacion.png)

*Captura tomada del backoffice Agrimpex: `/auth/forgot-password` con el correo vacío.*

![Autenticación — entrada del código y nueva contraseña](/img/screenshots/autenticacion/index-recorrido-nueva-clave.png)

*Captura tomada del backoffice Agrimpex: `/auth/new-password`.*


## Contenedor y modal legal

Todas las vistas de acceso comparten el mismo contenedor, accesible sin autenticación. En pantallas grandes, el lado izquierdo muestra una ilustración de contenedores y buques; el lado derecho aloja el formulario activo, con el logotipo de Agrimpex en su cabecera, y termina en un pie de página con el año y el enlace **Términos de uso**. El pie omite el resto de enlaces del backoffice para no ofrecer navegación autenticada desde una pantalla pública.

El enlace **Términos de uso** del pie abre un modal con el título «Términos de uso», un resumen de las condiciones y una lista numerada de cláusulas (aceptación de los términos, acceso y credenciales, uso permitido, licencia, confidencialidad, propiedad intelectual, entre otras). El contenido se puede desplazar dentro del modal, que ocupa como máximo el 80 % de la altura de la ventana.

El modal se cierra con el botón **Cerrar**, con la «X» de la cabecera, con la tecla Escape o pulsando fuera de la tarjeta. Consultarlo no exige iniciar sesión ni cambia el estado de la sesión: es una ventana informativa disponible en cualquiera de las tres pantallas del recorrido.

![Autenticación — modal de términos legales abierto desde el pie](/img/screenshots/autenticacion/index-modal-legal.png)

*Captura tomada del backoffice Agrimpex: modal legal abierto sobre la pantalla pública de inicio de sesión.*
