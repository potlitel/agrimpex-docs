---
sidebar_position: 20
source_route: /management/nomenclatures/management-type/list
source_component: ManagementTypeListComponent
status: vigente
---

# Tipo de forma de gestión

## Propósito

Gestiona el nomenclador tipo de forma de gestión del sistema.

## Acceso

- **Menú:** Nomenclaturas → Tipo de forma de gestión
- **Ruta directa:** `/management/nomenclatures/management-type/list`
- **Componente:** `ManagementTypeListComponent`

> El frontend expone únicamente el listado de este nomenclador.

## Captura

![gestion — captura real](/img/screenshots/nomenclaturas/gestion.png)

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
        <td>Nombre</td>
        <td>Nombre del elemento de tipo de forma de gestión.</td>
        <td>Sí</td>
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
        <td><code>/management/nomenclatures/management-type/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/management-type/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** contiene un solo criterio, **Nombre**, un campo de texto que filtra las formas de gestión por su denominación. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Tipo de forma de gestión — panel de filtros](/img/screenshots/nomenclaturas/gestion-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/management-type/list`.*

## Operaciones y estados

**Columnas visibles:** **Nombre** y **Sync**.

La tabla no incluye cabecera **Acciones** ni botones por fila: cada celda muestra el nombre y su estado de sincronización con Recomplus. La barra incluye la exportación; no hay alta, edición ni eliminación.


<div class="table-wrapper">
<table>
  <caption>Operaciones y estados</caption>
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
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/management-type/list</code></td>
      </tr>
  </tbody>
</table>
</div>




![Tipo de forma de gestión — tabla y acciones del listado](/img/screenshots/nomenclaturas/gestion-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/management-type/list` con sus columnas y acciones.*

## Excepciones del nomenclador

El grupo está pendiente del backend y solo expone `/management/nomenclatures/management-type/list`. No hay rutas de formulario ni acciones de escritura: el listado se limita a consultar y exportar.

![Tipo de forma de gestión — listado sin operaciones de escritura](/img/screenshots/nomenclaturas/gestion-filtros.png)

*Captura tomada del backoffice Agrimpex: `/management/nomenclatures/management-type/list`, único estado disponible en el frontend.*
