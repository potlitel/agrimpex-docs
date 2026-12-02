---
sidebar_position: 19
source_route: /management/nomenclatures/supplier/list
source_component: SupplierListComponent
status: vigente
---

# Proveedor

## Propósito

Gestiona el nomenclador proveedor del sistema.

## Acceso

- **Menú:** Nomenclaturas → Proveedor
- **Ruta directa:** `/management/nomenclatures/supplier/list`
- **Componente:** `SupplierListComponent`

> El frontend expone únicamente el listado de este nomenclador.

## Captura

![proveedor — captura real](/img/screenshots/nomenclaturas/proveedor.png)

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
        <td>Nombre del elemento de proveedor.</td>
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
        <td><code>/management/nomenclatures/supplier/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/supplier/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** tiene nueve campos: **Nombre de la compañía**, **No. MINCEX**, **Denominacion**, **Codigo Proveedor**, **Pais**, **Tipo de Proveedor**, **Categoria del Proveedor**, **Nacionalidad** y **Termino Societario**. Los selectores cargan sus opciones al abrirse. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Proveedor — panel de filtros](/img/screenshots/nomenclaturas/proveedor-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/supplier/list`.*

## Operaciones y estados

**Columnas visibles:** **No. MINCEX**, **Nombre de la compañía**, **Codigo Proveedor**, **Categoria del Proveedor**, **País**, **Sync** y **Acciones**.

Las filas se abren en una hoja lateral de consulta con **Cerrar**. No aparecen botones **Añadir**, **Editar** ni **Eliminar**: el enrutador solo declara la ruta `list` y el módulo está pendiente de backend. Están disponibles el indicador de sincronización y la exportación.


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
        <td>Consultar detalle</td>
        <td>Ver (ojo)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/supplier/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/supplier/list</code></td>
      </tr>
  </tbody>
</table>
</div>




![Proveedor — tabla y acciones del listado](/img/screenshots/nomenclaturas/proveedor-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/supplier/list` con sus columnas y acciones.*

## Excepciones del nomenclador

`/management/nomenclatures/supplier/list` es la única ruta registrada. Los proveedores pueden consultarse y exportarse, pero el frontend no ofrece formulario de alta ni de edición.

![Proveedor — listado sin operaciones de escritura](/img/screenshots/nomenclaturas/proveedor-operaciones.png)

*Captura tomada del backoffice Agrimpex: `/management/nomenclatures/supplier/list`, único estado disponible en el frontend.*
