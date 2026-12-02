---
sidebar_position: 5
source_route: /reports/status-by-specialist
source_component: ReportsListComponent
status: vigente
---

# Reporte estado por especialista

## Propósito

Presenta una matriz de contenedores por especialista y estado operativo.

## Acceso

- **Menú:** Reportes → Reporte estado por especialista
- **Ruta directa:** `/reports/status-by-specialist`
- **Componente:** `ReportsListComponent`

## Captura

![estado-por-especialista — captura real](/img/screenshots/reportes/estado-por-especialista.png)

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
        <td>Especialista</td>
        <td>Especialista responsable.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Estado</td>
        <td>Estado operativo.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Total</td>
        <td>Total de la combinación.</td>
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
        <td><code>/reports/status-by-specialist</code></td>
      </tr>
      <tr>
        <td>Exportar Excel</td>
        <td>Exportar Excel</td>
        <td>Administrador, Especialista, Calidad, Consultor o Logístico</td>
        <td><code>/reports/status-by-specialist</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

Este reporte comparte `ReportsListComponent` con los otros tres reportes de listado, pero tiene una particularidad: el panel de botones de opción **Tipo de Reporte** no se muestra en esta variante, por lo que la única selección previa son las pestañas del encabezado.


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
        <td>Fija <code>reportType</code> en <code>STATUS_BY_SPECIALIST</code> y muestra esta matriz en <code>/reports/status-by-specialist</code>; al cambiar de pestaña se limpia la tabla.</td>
      </tr>
      <tr>
        <td>Tipo de Reporte</td>
        <td>No disponible en esta variante</td>
        <td>—</td>
        <td>La plantilla oculta el panel <strong>Resumen General</strong> / <strong>Refrigerados (RH)</strong> cuando el reporte es <code>STATUS_BY_SPECIALIST</code>.</td>
      </tr>
  </tbody>
</table>
</div>


La tabla resultante tiene una columna **Especialista**, una columna por cada estado operativo presente en los datos generados y una columna final **Total**. Las columnas de estado se derivan de las propias filas, de modo que la matriz se mantiene alineada con los resultados; los valores dependen del entorno y no se garantizan.

![Estado por especialista — panel de filtros en el backoffice Agrimpex](/img/screenshots/reportes/estado-por-especialista-filtros.png)

*Captura tomada del backoffice Agrimpex con el selector de tipo de reporte visible.*

## Operaciones y estados

Las acciones son compartidas por `ReportsListComponent` y están disponibles para **Administrador, Especialista, Calidad, Consultor o Logístico** en `/reports/status-by-specialist`.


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
        <td>Consulta el repositorio y construye la matriz de especialistas por estado; muestra el total agregado al terminar.</td>
      </tr>
      <tr>
        <td>Cancelar</td>
        <td>Botón <strong>Cancelar</strong></td>
        <td>Aparece después de generar y devuelve la pantalla al estado de configuración.</td>
      </tr>
      <tr>
        <td>Exportar Excel</td>
        <td>Botón <strong>Exportar Excel</strong></td>
        <td>Se habilita tras generar. Abre el diálogo con <strong>Especialista</strong> y <strong>Total</strong> como campos obligatorios y las columnas de estado como opcionales; el libro usa las columnas elegidas y un nombre base derivado del tipo de reporte.</td>
      </tr>
  </tbody>
</table>
</div>


Antes de generar se muestra **Configuración de reporte** con la instrucción de seleccionar parámetros; durante la consulta aparece el estado de carga y sin datos se indica **Sin resultados**.

![Estado por especialista — operaciones en el backoffice Agrimpex](/img/screenshots/reportes/estado-por-especialista-operaciones.png)

*Captura tomada del backoffice Agrimpex con el botón «Generar» y el área de resultados.*
