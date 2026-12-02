---
sidebar_position: 1
source_route: /reports
source_component: ReportsManagementPage
status: vigente
---

# Reportes

## Propósito

Panel de entrada a los reportes operativos y de exportación.

## Acceso

- **Menú:** Reportes → Reportes
- **Ruta directa:** `/reports`
- **Componente:** `ReportsManagementPage`

## Captura

![index — captura real](/img/screenshots/reportes/index.png)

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
        <td>Tipo de Reporte</td>
        <td>Reporte seleccionado.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Rango de fechas de arribo</td>
        <td>Período del reporte.</td>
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
        <td><code>/reports/days-range</code></td>
      </tr>
      <tr>
        <td>Exportar Excel</td>
        <td>Exportar Excel</td>
        <td>Administrador, Especialista, Calidad, Consultor o Logístico</td>
        <td><code>/reports/arrived-enabled</code></td>
      </tr>
  </tbody>
</table>
</div>


## Mapa del módulo

Reportes no es una pantalla con controles propios: `/reports` carga `ReportsManagementPage`, un contenedor con `router-outlet` que solo delega en sus rutas hijas. El enrutador declara la ruta vacía (`''`, con `pathMatch: 'full'`) con `redirectTo: 'days-range'`, por lo que abrir `/reports` muestra `/reports/days-range`. El segmento `reports` está concedido por la ACL a Administrador, Especialista, Calidad, Consultor y Logístico; prioridades aduaneras añade además un guard `canMatch` más estricto.


<div class="table-wrapper">
<table>
  <caption>Mapa del módulo</caption>
  <thead>
    <tr>
      <th scope="col">Grupo</th>
      <th scope="col">Ruta</th>
      <th scope="col">Rol requerido</th>
      <th scope="col">Qué muestra</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Reportes de listado</td>
        <td><code>/reports/days-range</code>, <code>/reports/count-by-status</code>, <code>/reports/summary-by-specialist</code>, <code>/reports/status-by-specialist</code></td>
        <td>Administrador, Especialista, Calidad, Consultor o Logístico</td>
        <td><code>ReportsListComponent</code>: pestañas de tipo de reporte, filtro <strong>Resumen General</strong> / <strong>Refrigerados (RH)</strong>, <strong>Generar</strong> y <strong>Exportar Excel</strong>.</td>
      </tr>
      <tr>
        <td>Monitorización</td>
        <td><code>/reports/monitoring</code></td>
        <td>Administrador, Especialista, Calidad, Consultor o Logístico</td>
        <td><code>MonitoringReportsComponent</code>: siete condiciones operativas en el panel lateral, indicadores de tiempo por contenedor, <strong>Actualizar</strong> y <strong>Exportar Excel</strong>.</td>
      </tr>
      <tr>
        <td>Prioridades aduaneras</td>
        <td><code>/reports/customs-priorities</code></td>
        <td>Administrador, Especialista, Logístico o Consultor</td>
        <td><code>CustomsPrioritiesReportComponent</code>: cargas en trámite de aduana con filtros, cálculo de estadía, detalle y exportación. El guard <code>canMatch</code> excluye a Calidad aunque el ACL del módulo la incluya.</td>
      </tr>
      <tr>
        <td>Exportación</td>
        <td><code>/reports/arrived-enabled</code> y las variantes de arribos, precios, tendencias y alertas</td>
        <td>Administrador, Especialista, Calidad, Consultor o Logístico</td>
        <td><code>ExportReportsComponent</code>: una sola pantalla para todas las variantes, con rango de fechas en arribos, selección de columnas y exportación a Excel.</td>
      </tr>
  </tbody>
</table>
</div>


![Reportes de listado — backoffice Agrimpex](/img/screenshots/reportes/index-mapa-listados.png)

*Captura tomada del backoffice Agrimpex con el reporte por rango de días.*

![Monitorización — backoffice Agrimpex](/img/screenshots/reportes/index-mapa-monitorizacion.png)

*Captura tomada del backoffice Agrimpex con el panel de monitorización.*

El panel de **Monitoreo de Contenedores** (`/reports/monitoring`, `MonitoringReportsComponent`) no es una única tabla: el lateral ofrece siete condiciones operativas. Cada una tiene su propio criterio, su indicador de tiempo —**Horas** o **Días** según el reporte—, umbrales de color y una captura propia. Se abren pulsando el botón correspondiente; **24h sin Especialista** queda seleccionada al entrar. Las siete comparten las acciones **Actualizar** y **Exportar Excel** y están disponibles para los roles del segmento `reports`.


<div class="table-wrapper">
<table>
  <caption>Mapa del módulo</caption>
  <thead>
    <tr>
      <th scope="col">Reporte del panel</th>
      <th scope="col">Qué sigue</th>
      <th scope="col">Detalle y captura</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>24h sin Especialista</td>
        <td>Contenedores con más de 24 horas sin asignación de especialista; se mide en horas.</td>
        <td>[Ver sección](/docs/reportes/monitorizacion#24h-sin-especialista)</td>
      </tr>
      <tr>
        <td>48h en Trámite Aduana</td>
        <td>Contenedores en trámite de aduana por más de 48 horas; se mide en horas.</td>
        <td>[Ver sección](/docs/reportes/monitorizacion#48h-en-trámite-aduana)</td>
      </tr>
      <tr>
        <td>25 días sin extraer</td>
        <td>Contenedores sin extraer hace más de 25 días; se mide en días.</td>
        <td>[Ver sección](/docs/reportes/monitorizacion#25-días-sin-extraer)</td>
      </tr>
      <tr>
        <td>Demora en Devolución (15 días)</td>
        <td>Contenedores con demora en devolución mayor a 15 días; se mide en días.</td>
        <td>[Ver sección](/docs/reportes/monitorizacion#demora-en-devolución-15-días)</td>
      </tr>
      <tr>
        <td>Habilitados no liberados</td>
        <td>Contenedores habilitados pero no liberados; se mide en días.</td>
        <td>[Ver sección](/docs/reportes/monitorizacion#habilitados-no-liberados)</td>
      </tr>
      <tr>
        <td>Almacenaje en Terminal</td>
        <td>Contenedores en almacenaje en terminal (Mariel/SCU); se mide en días.</td>
        <td>[Ver sección](/docs/reportes/monitorizacion#almacenaje-en-terminal)</td>
      </tr>
      <tr>
        <td>Habilitados sin extraer 72h</td>
        <td>Contenedores habilitados sin extraer en 72 horas; se mide en horas.</td>
        <td>[Ver sección](/docs/reportes/monitorizacion#habilitados-sin-extraer-72h)</td>
      </tr>
  </tbody>
</table>
</div>


Los totales y los valores de cada tabla dependen de los datos del entorno y no se presentan como garantizados.

![Prioridades aduaneras — backoffice Agrimpex](/img/screenshots/reportes/index-mapa-prioridades.png)

*Captura tomada del backoffice Agrimpex con el listado de prioridades de aduana.*

![Exportación — backoffice Agrimpex](/img/screenshots/reportes/index-mapa-exportacion.png)

*Captura tomada del backoffice Agrimpex con la exportación de arribos habilitados.*
