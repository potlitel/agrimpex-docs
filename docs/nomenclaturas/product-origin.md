---
sidebar_position: 22
source_route: /management/nomenclatures/product-origin/list
source_component: ProductOriginListComponent
status: vigente
---

# Origen de producto

## Propósito

Gestiona el nomenclador origen de producto del sistema.

## Acceso

- **Menú:** Nomenclaturas → Origen de producto
- **Ruta directa:** `/management/nomenclatures/product-origin/list`
- **Componente:** `ProductOriginListComponent`

> Las rutas `/management/nomenclatures/product-origin/add` y `/management/nomenclatures/product-origin/edit` comparten el formulario del nomenclador.

## Captura

![product-origin — captura real](/img/screenshots/nomenclaturas/product-origin.png)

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
        <td>Nombre del elemento de origen de producto.</td>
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
        <td><code>/management/nomenclatures/product-origin/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/product-origin/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/product-origin/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/product-origin/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** incluye **Código** y **Nombre**, dos campos de texto. No hay indicador de sincronización en este listado. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Origen de producto — panel de filtros](/img/screenshots/nomenclaturas/product-origin-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/product-origin/list`.*

## Operaciones y estados

**Columnas visibles:** **Código**, **Nombre**, **País**, **Activo** y **Acciones**.

**Añadir**, el lápiz y la papelera están sujetos a `canAdd`, `canEdit` y `canDelete` sobre `OrigenProducto`; el conmutador de **Activo** cambia el estado y la edición navega a `/product-origin/edit?id=<id>`. Los datos de este nomenclador provienen de un repositorio de pruebas en el frontend.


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
        <td>Añadir origen</td>
        <td>Añadir</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/product-origin/add</code></td>
      </tr>
      <tr>
        <td>Editar origen</td>
        <td>Editar (lápiz)</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/product-origin/edit?id=&lt;id&gt;</code></td>
      </tr>
      <tr>
        <td>Eliminar origen</td>
        <td>Eliminar (papelera)</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/product-origin/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/product-origin/list</code></td>
      </tr>
  </tbody>
</table>
</div>




![Origen de producto — tabla y acciones del listado](/img/screenshots/nomenclaturas/product-origin-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/product-origin/list` con sus columnas y acciones.*

## Formulario (alta y edición)

`ProductOriginFormComponent` se usa tanto en `/product-origin/add` como en `/product-origin/edit?id=<id>`; la edición localiza el registro por el parámetro `id`.


<div class="table-wrapper">
<table>
  <caption>Formulario (alta y edición)</caption>
  <thead>
    <tr>
      <th scope="col">Campo</th>
      <th scope="col">Control</th>
      <th scope="col">Obligatorio</th>
      <th scope="col">Validación y mensaje</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Código</td>
        <td>Campo de texto</td>
        <td>Sí</td>
        <td><code>required</code> y longitud máxima 5; «Campo obligatorio.».</td>
      </tr>
      <tr>
        <td>Nombre</td>
        <td>Campo de texto</td>
        <td>Sí</td>
        <td><code>required</code> y longitud máxima 100; «Campo obligatorio.».</td>
      </tr>
      <tr>
        <td>País</td>
        <td>Campo de texto libre</td>
        <td>No</td>
        <td>Longitud máxima 100: no es un selector, se escribe el nombre del país.</td>
      </tr>
      <tr>
        <td>Activo</td>
        <td>Conmutador</td>
        <td>No</td>
        <td>Representa el estado del origen.</td>
      </tr>
  </tbody>
</table>
</div>


**Regresar** y **Guardar**. 

![Origen de producto — formulario compartido](/img/screenshots/nomenclaturas/product-origin-formulario.png)

*Captura tomada del backoffice Agrimpex: formulario de alta en `/management/nomenclatures/product-origin/add`.*
