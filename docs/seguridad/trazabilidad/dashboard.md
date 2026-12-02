---
sidebar_position: 4
source_route: /security/trace/dashboard
source_component: TraceDashboardComponent
status: vigente
---

# Dashboard de trazabilidad

## Propósito

Presenta indicadores agregados de los eventos de trazabilidad.

## Acceso

- **Menú:** Seguridad → Dashboard de trazabilidad
- **Ruta directa:** `/security/trace/dashboard`
- **Componente:** `TraceDashboardComponent`

## Captura

![dashboard — captura real](/img/screenshots/seguridad/trazabilidad/dashboard.png)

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
        <td>Total</td>
        <td>Cantidad total de eventos.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Estado</td>
        <td>Estado agrupado.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Especialista</td>
        <td>Especialista responsable.</td>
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
        <td>Administrador o Especialista</td>
        <td><code>/security/trace/dashboard</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/security/trace/dashboard</code></td>
      </tr>
  </tbody>
</table>
</div>


## Interpretación del panel

El dashboard resume la actividad registrada; **no muestra cifras fijas**, sino valores calculados al cargar la página con la sesión del usuario (Administrador o Especialista).


<div class="table-wrapper">
<table>
  <caption>Interpretación del panel</caption>
  <thead>
    <tr>
      <th scope="col">Indicador</th>
      <th scope="col">Significado</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Total de trazas</td>
        <td>Total de eventos informado por la paginación de la consulta de trazas.</td>
      </tr>
      <tr>
        <td>Trazas hoy</td>
        <td>Eventos con fecha de creación igual o posterior al inicio del día actual.</td>
      </tr>
      <tr>
        <td>Trazas esta semana</td>
        <td>Eventos con fecha de creación igual o posterior al inicio de la semana (domingo).</td>
      </tr>
      <tr>
        <td>Usuarios activos</td>
        <td>Cantidad de identificadores de usuario distintos presentes en los eventos consultados.</td>
      </tr>
      <tr>
        <td>Actividad reciente</td>
        <td>Barras por día de los últimos 30 días, escaladas respecto al día con más eventos.</td>
      </tr>
      <tr>
        <td>Por módulo</td>
        <td>Los diez módulos con más eventos, ordenados de mayor a menor y con barras relativas al módulo con más trazas.</td>
      </tr>
      <tr>
        <td>Top usuarios</td>
        <td>Los diez usuarios con más eventos en la muestra consultada.</td>
      </tr>
  </tbody>
</table>
</div>


Los desgloses se calculan sobre los eventos devueltos por la consulta (hasta 1000 registros recientes), mientras que el total procede del contador de paginación; por eso las sumas de las barras no tienen por qué coincidir con el total. El botón **Exportar CSV** descarga el informe de auditoría desde `/api/audit/export/csv`; si la descarga falla, el panel muestra un aviso de error sin modificar los datos.

![Dashboard de auditoría — indicadores agregados en el backoffice Agrimpex](/img/screenshots/seguridad/trazabilidad/dashboard-panel.png)

*Captura tomada del backoffice Agrimpex con los indicadores del panel de trazabilidad.*
