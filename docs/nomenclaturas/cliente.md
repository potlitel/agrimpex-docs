---
sidebar_position: 18
source_route: /management/nomenclatures/client/list
source_component: ClientListComponent
status: vigente
---

# Cliente

## Propósito

Gestiona el nomenclador cliente del sistema.

## Acceso

- **Menú:** Nomenclaturas → Cliente
- **Ruta directa:** `/management/nomenclatures/client/list`
- **Componente:** `ClientListComponent`

> El frontend expone únicamente el listado de este nomenclador.

## Captura

![cliente — captura real](/img/screenshots/nomenclaturas/cliente.png)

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
        <td>Nombre del elemento de cliente.</td>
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
        <td><code>/management/nomenclatures/client/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/client/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** muestra nueve criterios: **Nombre**, **NIT**, **Codigo Cliente**, **Pais**, **Tipo de Cliente**, **Categoria del Cliente**, **Nacionalidad**, **Termino Societario** y **Tipo de forma gestión**; los selectores de país y forma de gestión cargan sus opciones al inicializarse. Los campos `manager` y `email` existen en el modelo pero no se renderizan. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Cliente — panel de filtros](/img/screenshots/nomenclaturas/cliente-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/client/list`.*

## Operaciones y estados

**Columnas visibles:** **NIT**, **Nombre**, **Codigo Cliente**, **Pais**, **Categoria del Cliente**, **Tipo de forma gestión**, **Sync** y **Acciones**.

El botón de ojo abre la ficha del cliente y, desde ella, **Asociar direcciones** abre un modal con el selector múltiple «Seleccionar direcciones de descarga» y los botones **Cancelar** y **Guardar**. No hay alta, edición ni eliminación de clientes en el listado; la barra ofrece sincronización y exportación.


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
        <td>Consultar ficha</td>
        <td>Ver (ojo)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/client/list</code></td>
      </tr>
      <tr>
        <td>Asociar direcciones de descarga</td>
        <td>Asociar direcciones</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/client/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/client/list</code></td>
      </tr>
  </tbody>
</table>
</div>




![Cliente — tabla y acciones del listado](/img/screenshots/nomenclaturas/cliente-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/client/list` con sus columnas y acciones.*

## Excepciones del nomenclador

La ruta `/management/nomenclatures/client` está marcada como pendiente del backend y solo registra `list`. El único formulario observable es el modal de asociación de direcciones dentro de la ficha; no existe formulario de alta ni de edición de clientes.

![Cliente — listado sin operaciones de escritura](/img/screenshots/nomenclaturas/cliente-operaciones.png)

*Captura tomada del backoffice Agrimpex: `/management/nomenclatures/client/list`, único estado disponible en el frontend.*
