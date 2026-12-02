---
sidebar_position: 2
source_route: /profile/preferences
source_component: PreferencesComponent
status: vigente
---

# Preferencias

## Propósito

Ajusta la visualización del inventario, el control de importaciones y las prioridades aduaneras.

## Acceso

- **Menú:** Perfil → Preferencias
- **Ruta directa:** `/profile/preferences`
- **Componente:** `PreferencesComponent`

## Captura

![preferencias — captura real](/img/screenshots/perfil/preferencias.png)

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
        <td>Preferencias de Visualización</td>
        <td>Edición inline, columnas y detalle de contenedores.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Control de Importaciones</td>
        <td>Nivel de detalle del listado de importaciones.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Prioridades Aduana</td>
        <td>Vista completa o compacta de prioridades.</td>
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
        <td>Guardar</td>
        <td>Guardar</td>
        <td>Todo usuario autenticado</td>
        <td><code>/profile/preferences</code></td>
      </tr>
      <tr>
        <td>Cancelar</td>
        <td>Cancelar</td>
        <td>Todo usuario autenticado</td>
        <td><code>/profile/preferences</code></td>
      </tr>
  </tbody>
</table>
</div>


## Preferencias de visualización

La vista `/profile/preferences` organiza los ajustes en tres tarjetas numeradas, con dos opciones seleccionables por tarjeta: seis opciones en total. La tabla **Acciones** anterior resume el propósito con **Guardar** y **Cancelar**, pero esos botones ya no aparecen en la pantalla: no hay cambios pendientes que confirmar ni descartar. Al pulsar una opción distinta de la seleccionada, la vista envía de inmediato una mutación GraphQL `updateUser` con el campo correspondiente. Si la mutación termina bien, la opción queda marcada con una tilde y aparece el aviso «Preferencia guardada»; si falla, aparece «Error al guardar la preferencia» y la selección anterior permanece.


<div class="table-wrapper">
<table>
  <caption>Preferencias de visualización</caption>
  <thead>
    <tr>
      <th scope="col">Grupo</th>
      <th scope="col">Opciones</th>
      <th scope="col">Campo que se actualiza</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>01 / EXPERIENCIA DE TRABAJO</td>
        <td>Vista Detallada, Vista Compacta</td>
        <td><code>terminalInventoryView</code></td>
      </tr>
      <tr>
        <td>02 / CONTROL OPERATIVO</td>
        <td>Vista Detallada, Vista Compacta</td>
        <td><code>importsControlView</code></td>
      </tr>
      <tr>
        <td>03 / OPERACIÓN ADUANERA</td>
        <td>Vista Detallada (Scroll Horizontal), Vista Compacta (SideSheet)</td>
        <td><code>customsPrioritiesView</code></td>
      </tr>
  </tbody>
</table>
</div>


### 01 / EXPERIENCIA DE TRABAJO — Preferencias de Visualización

Define cómo se muestra el inventario de terminal: edición inline, columnas y detalle de cada contenedor.

- **Vista Detallada** (etiqueta «Recomendado»): edición inline en la misma fila, columnas agrupadas por secciones, encabezados fijos con efecto scroll y datos completos del contenedor.
- **Vista Compacta**: edición mediante panel lateral, columnas esenciales solamente, panel lateral con el formulario completo y vista rápida y minimalista.

![Preferencias — grupo 01, Preferencias de Visualización](/img/screenshots/perfil/preferencias-visualizacion.png)

*Captura tomada del backoffice Agrimpex: primer grupo de preferencias.*

### 02 / CONTROL OPERATIVO — Control de Importaciones

Define el nivel de detalle del listado de importaciones, desde la vista completa hasta el acceso rápido por ficha lateral.

- **Vista Detallada**: todas las columnas del reporte, leyenda de colores por estado, edición inline en la misma fila y datos completos del contenedor.
- **Vista Compacta**: columnas esenciales solamente, ficha lateral de detalle, panel lateral con el formulario completo y vista rápida y minimalista.

![Preferencias — grupo 02, Control de Importaciones](/img/screenshots/perfil/preferencias-importaciones.png)

*Captura tomada del backoffice Agrimpex: segundo grupo de preferencias.*

### 03 / OPERACIÓN ADUANERA — Prioridades Aduana

Define cómo se consultan las prioridades de aduana, con todas las columnas o una vista compacta para trabajar más rápido.

- **Vista Detallada (Scroll Horizontal)**: todas las columnas con desplazamiento horizontal, estadía con colores por umbral, filtros por especialista y cliente y exportación XLSX disponible.
- **Vista Compacta (SideSheet)**: columnas esenciales solamente, panel lateral con el formulario completo, cálculo de estadía a la vista y vista rápida y minimalista.

![Preferencias — grupo 03, Prioridades Aduana](/img/screenshots/perfil/preferencias-aduana.png)

*Captura tomada del backoffice Agrimpex: tercer grupo de preferencias.*
