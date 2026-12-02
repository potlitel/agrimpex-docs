---
sidebar_position: 31
source_route: /management/nomenclatures/brand/list
source_component: BrandListComponent
status: vigente
---

# Marca

## Propósito

Gestiona el nomenclador marca del sistema.

## Acceso

- **Menú:** Nomenclaturas → Marca
- **Ruta directa:** `/management/nomenclatures/brand/list`
- **Componente:** `BrandListComponent`

> Las rutas `/management/nomenclatures/brand/add` y `/management/nomenclatures/brand/edit` comparten el formulario del nomenclador.

## Captura

![brand — captura real](/img/screenshots/nomenclaturas/brand.png)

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
        <td>Nombre del elemento de marca.</td>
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
        <td><code>/management/nomenclatures/brand/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/brand/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/brand/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/brand/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** incluye **Nombre** y **Descripción**, dos campos de texto. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Marca — panel de filtros](/img/screenshots/nomenclaturas/brand-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/brand/list`.*

## Operaciones y estados

**Columnas visibles:** **Nombre**, **Descripción**, **Activo** y **Acciones**; la celda de **Activo** muestra **Sí** o **No** y no es un conmutador..

**Añadir** depende de `canAdd` sobre `Marca`. La edición navega a `/brand/edit/<id>` por segmento de ruta y la papelera elimina la marca; no hay conmutador de estado en la tabla.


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
        <td>Añadir marca</td>
        <td>Añadir</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/brand/add</code></td>
      </tr>
      <tr>
        <td>Editar marca</td>
        <td>Editar (lápiz)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/brand/edit/&lt;id&gt;</code></td>
      </tr>
      <tr>
        <td>Eliminar marca</td>
        <td>Eliminar (papelera)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/brand/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/brand/list</code></td>
      </tr>
  </tbody>
</table>
</div>




![Marca — tabla y acciones del listado](/img/screenshots/nomenclaturas/brand-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/brand/list` con sus columnas y acciones.*

## Formulario (alta y edición)

`BrandFormComponent` sirve para `/brand/add` y `/brand/edit/<id>`; el `id` se toma del segmento de la ruta.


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
        <td>Nombre</td>
        <td>Campo de texto</td>
        <td>Sí</td>
        <td><code>required</code> y longitud máxima 100; «Campo obligatorio.».</td>
      </tr>
      <tr>
        <td>Descripción</td>
        <td>Área de texto</td>
        <td>No</td>
        <td>Longitud máxima 500.</td>
      </tr>
      <tr>
        <td>Activo</td>
        <td>Conmutador</td>
        <td>No</td>
        <td>Representa el estado de la marca.</td>
      </tr>
  </tbody>
</table>
</div>


**Regresar** y **Guardar** en los dos modos. En este nomenclador la edición se resuelve con datos de prueba (`MOCK_BRANDS`) y el envío muestra una confirmación, sin mutación GraphQL.

![Marca — formulario compartido](/img/screenshots/nomenclaturas/brand-formulario.png)

*Captura tomada del backoffice Agrimpex: formulario de alta en `/management/nomenclatures/brand/add`.*
