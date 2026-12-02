---
sidebar_position: 3
source_route: /reports/count-by-status
source_component: ReportsListComponent
status: vigente
---

# Reporte por estado

## Propósito

Agrupa contenedores por estado operativo.

## Acceso

- **Menú:** Reportes → Reporte por estado
- **Ruta directa:** `/reports/count-by-status`
- **Componente:** `ReportsListComponent`

## Captura

![por-estado — captura real](/img/screenshots/reportes/por-estado.png)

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
        <td>Buscar</td>
        <td>Filtro de texto para localizar registros.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Filtrar</td>
        <td>Aplica los filtros seleccionados al listado.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Tipo de Reporte</td>
        <td>Tipo de reporte a generar.</td>
        <td>Sí</td>
      </tr>
      <tr>
        <td>Estado</td>
        <td>Estado operativo.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Cantidad de Contenedores</td>
        <td>Total del grupo.</td>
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
        <td>Generar</td>
        <td>Generar</td>
        <td>Administrador, Especialista, Calidad, Consultor o Logístico</td>
        <td><code>/reports/count-by-status</code></td>
      </tr>
      <tr>
        <td>Exportar Excel</td>
        <td>Exportar Excel</td>
        <td>Administrador, Especialista, Calidad, Consultor o Logístico</td>
        <td><code>/reports/count-by-status</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

`ReportsListComponent` ofrece dos niveles de selección antes de generar. Las pestañas del encabezado cambian el tipo de reporte y descartan los resultados anteriores; el panel **Tipo de Reporte** elige entre **Resumen General** y **Refrigerados (RH)** y envía ese valor al procesamiento de los contenedores.


<div class="table-wrapper">
<table>
  <caption>Filtros del listado</caption>
  <thead>
    <tr>
      <th scope="col">Filtro</th>
      <th scope="col">Control</th>
      <th scope="col">Valores admitidos</th>
      <th scope="col">Efecto</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Tipo de reporte</td>
        <td>Pestañas del encabezado</td>
        <td><strong>Rango de Días</strong>, <strong>Conteo por Estado</strong>, <strong>Resumen por Especialista</strong>, <strong>Estado por Especialista</strong></td>
        <td>Selecciona el reporte (<code>reportType</code>), resalta la pestaña activa y limpia la tabla ya generada. Cada pestaña corresponde a una ruta: <code>/reports/days-range</code>, <code>/reports/count-by-status</code>, <code>/reports/summary-by-specialist</code> y <code>/reports/status-by-specialist</code>.</td>
      </tr>
      <tr>
        <td>Tipo de Reporte</td>
        <td>Botones de opción del panel</td>
        <td><strong>Resumen General</strong> (<code>general</code>) o <strong>Refrigerados (RH)</strong> (<code>refrigerated</code>)</td>
        <td>Pasa <code>filterType</code> a la generación y determina qué contenedores se agrupan por estado.</td>
      </tr>
  </tbody>
</table>
</div>


La tabla resultante muestra las columnas **Estado** y **Cantidad de Contenedores**, agrupando los contenedores por su estado operativo, y un pie con el total. Los valores dependen de los datos del entorno, por lo que no se presentan cifras garantizadas.

![Reporte por estado — panel de filtros en el backoffice Agrimpex](/img/screenshots/reportes/por-estado-filtros.png)

*Captura tomada del backoffice Agrimpex con el panel de filtros visible.*

## Operaciones y estados

Las operaciones son de consulta y están disponibles para **Administrador, Especialista, Calidad, Consultor o Logístico** en `/reports/count-by-status`.


<div class="table-wrapper">
<table>
  <caption>Operaciones y estados</caption>
  <thead>
    <tr>
      <th scope="col">Operación</th>
      <th scope="col">Control</th>
      <th scope="col">Condición y efecto</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Generar</td>
        <td>Botón <strong>Generar</strong></td>
        <td>Consulta el repositorio de contenedores, agrupa los resultados por estado con el filtro activo y muestra la tabla. Durante la consulta el botón indica «Generando...».</td>
      </tr>
      <tr>
        <td>Cancelar</td>
        <td>Botón <strong>Cancelar</strong></td>
        <td>Aparece después de generar y devuelve la pantalla al estado de configuración, sin resultados.</td>
      </tr>
      <tr>
        <td>Exportar Excel</td>
        <td>Botón <strong>Exportar Excel</strong></td>
        <td>Se habilita una vez generado el reporte. Abre el diálogo de exportación con <strong>Estado</strong> y <strong>Cantidad</strong> como campos obligatorios; el libro resultante usa esas columnas y un nombre base derivado del tipo de reporte.</td>
      </tr>
  </tbody>
</table>
</div>


Antes de generar, el área central indica **Configuración de reporte** y pide seleccionar los parámetros; si no hay contenedores disponibles muestra **Sin resultados**. Los totales dependen del entorno y no se garantizan.

![Reporte por estado — operaciones en el backoffice Agrimpex](/img/screenshots/reportes/por-estado-operaciones.png)

*Captura tomada del backoffice Agrimpex con el botón «Generar» y el área de resultados.*
