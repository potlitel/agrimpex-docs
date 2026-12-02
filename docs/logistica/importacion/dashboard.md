---
sidebar_position: 2
source_route: /logistic/import
source_component: ImportDashboardComponent
status: vigente
---

# Dashboard de importación

## Propósito

Muestra el estado general de las importaciones y abre los listados operativos.

## Acceso

- **Menú:** Logística → Dashboard de importación
- **Ruta directa:** `/logistic/import`
- **Componente:** `ImportDashboardComponent`

## Captura

![dashboard — captura real](/img/screenshots/logistica/importacion/dashboard.png)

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
        <td>No. BL</td>
        <td>Número de conocimiento de embarque.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Días en puerto</td>
        <td>Permanencia del contenedor en terminal.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Estado</td>
        <td>Estado logístico actual.</td>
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
        <td>Buscar</td>
        <td>Buscar</td>
        <td>Administrador, Especialista, Consultor o Logístico</td>
        <td><code>/logistic/import</code></td>
      </tr>
      <tr>
        <td>Ver estadísticas</td>
        <td>Acceder</td>
        <td>Administrador, Especialista, Consultor o Logístico</td>
        <td><code>/logistic/import/stats</code></td>
      </tr>
  </tbody>
</table>
</div>


## Interpretación del panel

`/logistic/import` abre el panel «Control de Carga» sin filtros: la parte superior calcula un indicador `X/4` con el número de procesos completados hoy y muestra textos de estado — «FALTAN IMPORTACIONES HOY», «IMPORTACIONES EN PROGRESO» o «IMPORTACIONES COMPLETADAS HOY» — junto a cuatro marcadores: Inventario en Terminales, No Devueltos, Extracción Diaria y Recepción Puerta. Los indicadores se actualizan periódicamente y muestran también la hora de la última actualización; reflejan la actividad del día, no un resultado garantizado.

Las cuatro tarjetas enlazan con `tc-mariel`, `no-devueltos`, `extraidos` y `recepcion-puerta` bajo `/logistic/import`. Cada tarjeta describe el proceso, presenta los chips «Formato inicial» y «Formato nuevo» cuando hay configuración de formato y, si existe un fichero reciente, muestra «Último fichero importado» con su nombre, estado `SUCCESS`, `PARTIAL` o `ERROR`, fecha, número de registros, errores y hora. El pie «Continuar proceso» abre el formulario correspondiente. Los botones «Estadísticas» y «Ver Registro de Importaciones» llevan a `/logistic/import/stats` y `/logistic/import/logs`. El panel solo consulta y navega: no edita registros.

![Importación — indicadores de control de carga](/img/screenshots/logistica/importacion/dashboard-panel-estados.png)

*Captura tomada del backoffice Agrimpex: indicador del día y marcadores de los cuatro procesos.*

![Importación — tarjetas de procesos del dashboard](/img/screenshots/logistica/importacion/dashboard-panel-tarjetas.png)

*Captura tomada del backoffice Agrimpex: tarjetas de Mariel, no devueltos, extracción y recepción.*
