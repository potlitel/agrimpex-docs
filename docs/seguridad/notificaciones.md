---
sidebar_position: 5
source_route: /logistic/notification/:entityType/:entityId
source_component: NotificationEntityPageComponent
status: vigente
---

# Notificaciones

## Propósito

Muestra el detalle de una notificación y su traza asociada.

## Acceso

- **Menú:** Seguridad → Notificaciones
- **Ruta directa:** `/logistic/notification/:entityType/:entityId`
- **Componente:** `NotificationEntityPageComponent`

## Captura

![notificaciones — captura real](/img/screenshots/seguridad/notificaciones.png)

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
        <td>Tipo</td>
        <td>Tipo de notificación.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Referencia</td>
        <td>Identificador de la entidad.</td>
        <td>Sí</td>
      </tr>
      <tr>
        <td>Recibida</td>
        <td>Fecha relativa de recepción.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Severidad</td>
        <td>Informativa, éxito, advertencia o crítica.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Título</td>
        <td>Titulo de la notificación.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Mensaje</td>
        <td>Texto de la notificación.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>¿Qué significa?</td>
        <td>Descripción del evento.</td>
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
        <td>Volver</td>
        <td>Volver</td>
        <td>Todo usuario autenticado</td>
        <td><code>Historial de notificaciones</code></td>
      </tr>
      <tr>
        <td>Marcar como leída</td>
        <td>Marcar como leída</td>
        <td>Todo usuario autenticado</td>
        <td><code>/logistic/notification/:entityType/:entityId</code></td>
      </tr>
      <tr>
        <td>Ver traza asociada</td>
        <td>Ver traza asociada</td>
        <td>Todo usuario autenticado</td>
        <td><code>/security/trace/list</code></td>
      </tr>
      <tr>
        <td>Ir a la vista completa</td>
        <td>Ir a la vista completa</td>
        <td>Todo usuario autenticado</td>
        <td><code>/logistic/notification/:entityType/:entityId</code></td>
      </tr>
  </tbody>
</table>
</div>


## Detalle de la notificación

La ruta se documenta con valores concretos de ejemplo: **`/logistic/notification/BL/BL-1`** (`entityType=BL`, `entityId=BL-1`) en lugar del patrón `/logistic/notification/:entityType/:entityId`. Opcionalmente admite los parámetros de consulta `nid` (identificador de la notificación) y `traceId` (correlación de la traza). El mismo patrón con otros valores, como `Contenedor` o `Prorroga`, abre el detalle de esas entidades.

La cabecera muestra el tipo de entidad y su referencia, junto con **Volver**, que regresa al historial o a `/logistic`. Debajo se muestran tres indicadores: la **severidad** —Informativa, Éxito, Advertencia o Crítica—, el **estado de lectura** —Leída o No leída— y, cuando se resuelve correctamente, *Con traza asociada*.


<div class="table-wrapper">
<table>
  <caption>Detalle de la notificación</caption>
  <thead>
    <tr>
      <th scope="col">Dato</th>
      <th scope="col">Origen y presentación</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Tipo</td>
        <td>Etiqueta traducida del tipo de notificación.</td>
      </tr>
      <tr>
        <td>Referencia</td>
        <td><code>entityId</code> de la ruta, por ejemplo <code>BL-1</code>.</td>
      </tr>
      <tr>
        <td>Recibida</td>
        <td>Fecha de creación expresada de forma relativa en español, por ejemplo «hace 2 horas».</td>
      </tr>
      <tr>
        <td>Severidad</td>
        <td>Valor <code>severity</code> de la notificación, con el color del indicador.</td>
      </tr>
      <tr>
        <td>Título</td>
        <td>Texto breve de la notificación.</td>
      </tr>
      <tr>
        <td>Mensaje</td>
        <td>Texto descriptivo; solo aparece si la notificación lo trae.</td>
      </tr>
      <tr>
        <td>¿Qué significa?</td>
        <td>Descripción asociada al tipo, cuando existe.</td>
      </tr>
  </tbody>
</table>
</div>


Si no hay ninguna notificación vinculada a la entidad, la página muestra *No se encontró la notificación asociada a esta entidad.* y conserva la referencia y el acceso a la traza.

En el pie se ofrecen **Marcar como leída** —solo mientras la notificación esté sin leer—, **Ver traza asociada** —abre el diálogo de diferencias de la traza identificada por `traceId` o por la correlación de la notificación; se deshabilita si no hay traza o si la consulta falló— e **Ir a la vista completa**, que navega a la pantalla correspondiente al tipo (para un BL, el control de importaciones) con los parámetros de la entidad.

![Detalle de notificación — entidad BL-1 en el backoffice Agrimpex](/img/screenshots/seguridad/notificaciones-detalle.png)

*Captura tomada del backoffice Agrimpex con la ruta concreta `/logistic/notification/BL/BL-1`.*
