---
sidebar_position: 6
source_route: /error/404
source_component: Error404Component
status: vigente
---

# Páginas de error

## Propósito

Explica las páginas de error 404 y 500 del backoffice.

## Acceso

- **Menú:** Acerca del Sistema → Páginas de error
- **Ruta directa:** `/error/404`
- **Componente:** `Error404Component`

## Captura

![errors — captura real](/img/screenshots/core/errors.png)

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
        <td>404 o 500.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Mensaje</td>
        <td>Detalle del error.</td>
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
        <td>Regresar</td>
        <td>Regresar</td>
        <td>Público (sin autenticación)</td>
        <td><code>/dashboard</code></td>
      </tr>
  </tbody>
</table>
</div>



## Códigos y recuperación

El backoffice usa dos estados de error fuera del layout autenticado. `/error/404` muestra el encabezado «Página no encontrada» y el mensaje «¡La página que buscas no se encontró! Revisa si la dirección es la correcta o contacta con los administradores si crees que es un error.». `/error/500` muestra «Error del sistema» y el mensaje «¡Algo salió mal! Por favor, inténtelo de nuevo más tarde.», para fallos del servidor.


<div class="table-wrapper">
<table>
  <caption>Códigos y recuperación</caption>
  <thead>
    <tr>
      <th scope="col">Ruta</th>
      <th scope="col">Estado</th>
      <th scope="col">Mensaje observado</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td><code>/error</code></td>
        <td>Redirección</td>
        <td>La ruta vacía redirige a <code>/error/404</code>.</td>
      </tr>
      <tr>
        <td><code>/error/404</code></td>
        <td>404</td>
        <td>«Página no encontrada» — explica que la dirección puede ser incorrecta.</td>
      </tr>
      <tr>
        <td><code>/error/500</code></td>
        <td>500</td>
        <td>«Error del sistema» — pide reintentar más tarde.</td>
      </tr>
      <tr>
        <td><code>/error/&lt;otro&gt;</code> y rutas no encontradas</td>
        <td>Redirección</td>
        <td>La ruta comodín del contenedor y la ruta comodín global llevan a <code>/error/404</code>.</td>
      </tr>
  </tbody>
</table>
</div>


La recuperación se hace con el botón «Ir a la página de inicio» del contenedor de errores, que materializa la acción **Regresar** documentada más arriba: con una sesión válida vuelve al inicio (`/dashboard`); sin sesión, cierra la sesión pendiente. Ambas pantallas son públicas y no exigen autenticación para visualizarse.

![Errores — estado 404](/img/screenshots/core/errors-404.png)

*Captura tomada del backoffice Agrimpex: `/error/404`, mensaje de página no encontrada.*

![Errores — estado 500](/img/screenshots/core/errors-500.png)

*Captura tomada del backoffice Agrimpex: `/error/500`, mensaje de error del sistema.*
