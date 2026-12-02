---
sidebar_position: 1
source_route: /security/trace
source_component: TracePage
status: vigente
---

# Seguridad

## Propósito

Centro de control de trazabilidad, verificación documental y notificaciones.

## Acceso

- **Menú:** Seguridad → Seguridad
- **Ruta directa:** `/security/trace`
- **Componente:** `TracePage`

## Captura

![index — captura real](/img/screenshots/seguridad/index.png)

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
        <td>Contenedor</td>
        <td>Identificador del contenedor.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Estado</td>
        <td>Estado del evento.</td>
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
        <td>Ir a trazabilidad</td>
        <td>Acceder</td>
        <td>Administrador o Especialista</td>
        <td><code>/security/trace/list</code></td>
      </tr>
      <tr>
        <td>Ir a verificación</td>
        <td>Acceder</td>
        <td>Todo usuario autenticado</td>
        <td><code>/verification</code></td>
      </tr>
      <tr>
        <td>Ver notificaciones</td>
        <td>Acceder</td>
        <td>Todo usuario autenticado</td>
        <td><code>/logistic/notification/:entityType/:entityId</code></td>
      </tr>
  </tbody>
</table>
</div>


## Mapa del módulo

Seguridad no es una pantalla única: `/security/trace` es un contenedor con un `router-outlet` y dos destinos hijos. Los roles se toman de la ACL del segmento raíz (`trace`) y de los guards de las rutas declaradas.


<div class="table-wrapper">
<table>
  <caption>Mapa del módulo</caption>
  <thead>
    <tr>
      <th scope="col">Destino</th>
      <th scope="col">Ruta</th>
      <th scope="col">Rol requerido</th>
      <th scope="col">Qué muestra</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Trazabilidad — listado</td>
        <td><code>/security/trace/list</code></td>
        <td>Administrador o Especialista</td>
        <td>Eventos auditables con panel <strong>Filtrar</strong>, búsqueda rápida y diálogo de diferencias.</td>
      </tr>
      <tr>
        <td>Trazabilidad — dashboard</td>
        <td><code>/security/trace/dashboard</code></td>
        <td>Administrador o Especialista</td>
        <td>Indicadores agregados: totales por día, por módulo y usuarios con más trazas, con exportación CSV.</td>
      </tr>
      <tr>
        <td>Verificación de documentos</td>
        <td><code>/verification</code></td>
        <td>Todo usuario autenticado</td>
        <td>Versión interna del backoffice: entrada del código CSV, resultado y sus acciones. La ruta pública <code>/verify/:code</code> no exige sesión.</td>
      </tr>
      <tr>
        <td>Detalle de notificaciones</td>
        <td><code>/logistic/notification/BL/BL-1</code></td>
        <td>Todo usuario autenticado</td>
        <td>Resumen de una notificación, su traza asociada y el enlace a la vista completa de la entidad.</td>
      </tr>
  </tbody>
</table>
</div>


La ruta `/security/trace` **redirige al listado**: el enrutador declara `'' → list` y la ruta comodín también conduce a `list`, de modo que abrir el contenedor sin sufijo muestra `/security/trace/list`. Para las notificaciones se documenta una ruta concreta de ejemplo, `/logistic/notification/BL/BL-1` (`entityType=BL`, `entityId=BL-1`), en lugar del patrón parametrizado `/logistic/notification/:entityType/:entityId`: el manifiesto de capturas exige rutas sin `:` ni `$`.

![Trazabilidad — listado del backoffice Agrimpex](/img/screenshots/seguridad/index-mapa-trazabilidad.png)

*Captura tomada del backoffice Agrimpex con el listado de trazas.*

![Verificación — versión interna del backoffice Agrimpex](/img/screenshots/seguridad/index-mapa-verificacion.png)

*Captura tomada del backoffice Agrimpex con la verificación de documentos.*

![Notificaciones — detalle de una notificación en el backoffice Agrimpex](/img/screenshots/seguridad/index-mapa-notificaciones.png)

*Captura tomada del backoffice Agrimpex con el detalle de la notificación de ejemplo.*
