---
sidebar_position: 4
source_route: /reports/summary-by-specialist
source_component: ReportsListComponent
status: vigente
---

# Reporte resumen por especialista

## Propósito

Muestra contenedores por especialista clasificados por rangos de días.

## Acceso

- **Menú:** Reportes → Reporte resumen por especialista
- **Ruta directa:** `/reports/summary-by-specialist`
- **Componente:** `ReportsListComponent`

## Captura

![por-especialista — captura real](/img/screenshots/reportes/por-especialista.png)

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
        <td>Especialista</td>
        <td>Especialista responsable.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Días</td>
        <td>Rango de días.</td>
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
        <td><code>/reports/summary-by-specialist</code></td>
      </tr>
      <tr>
        <td>Exportar Excel</td>
        <td>Exportar Excel</td>
        <td>Administrador, Especialista, Calidad, Consultor o Logístico</td>
        <td><code>/reports/summary-by-specialist</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

Este reporte comparte `ReportsListComponent` con los otros tres reportes de listado. Las pestañas del encabezado seleccionan el tipo de reporte y descartan los resultados anteriores; el panel **Tipo de Reporte** elige entre **Resumen General** y **Refrigerados (RH)**, valor que se aplica al procesar la matriz de especialistas.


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
        <td>Fija <code>reportType</code> en <code>SUMMARY_BY_SPECIALIST</code> y muestra esta matriz en <code>/reports/summary-by-specialist</code>; al cambiar de pestaña se limpia la tabla.</td>
      </tr>
      <tr>
        <td>Tipo de Reporte</td>
        <td>Botones de opción del panel</td>
        <td><strong>Resumen General</strong> (<code>general</code>) o <strong>Refrigerados (RH)</strong> (<code>refrigerated</code>)</td>
        <td>Pasa <code>filterType</code> a la generación y determina cómo se distribuyen los contenedores de cada especialista por rango de días.</td>
      </tr>
  </tbody>
</table>
</div>


La tabla resultante tiene una columna **Especialista**, una columna por rango (`0-4`, `5-9`, `10-19`, `20-29`, `30-59` y `60+` días) y una columna final **Total**. Los importes y totales se derivan de los datos del entorno y no se presentan como garantizados.

![Resumen por especialista — panel de filtros en el backoffice Agrimpex](/img/screenshots/reportes/por-especialista-filtros.png)

*Captura tomada del backoffice Agrimpex con el panel de filtros visible.*

## Operaciones y estados

Las acciones son compartidas por `ReportsListComponent` y están disponibles para **Administrador, Especialista, Calidad, Consultor o Logístico** en `/reports/summary-by-specialist`.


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
        <td>Consulta el repositorio y construye la matriz de especialistas con la pestaña y el filtro activos; muestra el total agregado al terminar.</td>
      </tr>
      <tr>
        <td>Cancelar</td>
        <td>Botón <strong>Cancelar</strong></td>
        <td>Aparece después de generar y devuelve la pantalla al estado de configuración.</td>
      </tr>
      <tr>
        <td>Exportar Excel</td>
        <td>Botón <strong>Exportar Excel</strong></td>
        <td>Se habilita tras generar. Abre el diálogo con <strong>Especialista</strong> y <strong>Total</strong> como campos obligatorios y los rangos de días como opcionales; el libro usa las columnas elegidas y un nombre base derivado del tipo de reporte.</td>
      </tr>
  </tbody>
</table>
</div>


Antes de generar se muestra **Configuración de reporte** con la instrucción de seleccionar parámetros; durante la consulta aparece el estado de carga y sin datos se indica **Sin resultados**.

![Resumen por especialista — operaciones en el backoffice Agrimpex](/img/screenshots/reportes/por-especialista-operaciones.png)

*Captura tomada del backoffice Agrimpex con el botón «Generar» y el área de resultados.*
