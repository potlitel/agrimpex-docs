---
sidebar_position: 5
source_route: /management/nomenclatures/area/list
source_component: AreaListComponent
status: vigente
---

# Área

## Propósito

Gestiona el nomenclador área del sistema.

## Acceso

- **Menú:** Nomenclaturas → Área
- **Ruta directa:** `/management/nomenclatures/area/list`
- **Componente:** `AreaListComponent`

> Las rutas `/management/nomenclatures/area/add` y `/management/nomenclatures/area/edit` comparten el formulario del nomenclador.

## Captura

![area — captura real](/img/screenshots/nomenclaturas/area.png)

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
        <td>Nombre del elemento de área.</td>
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
        <td><code>/management/nomenclatures/area/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/area/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/area/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/area/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** contiene únicamente **Nombre**, un cuadro de texto para localizar áreas. El modelo de filtros también declara `description`, pero esa columna está comentada y no hay campo visible para ella. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Área — panel de filtros](/img/screenshots/nomenclaturas/area-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/area/list`.*

## Operaciones y estados

**Columnas visibles:** **Nombre** y **Acciones**.

Las tres operaciones de escritura están presentes: **Añadir**, el lápiz de edición y el icono de eliminación. Alta y edición se gatean con `canAdd`/`canEdit` sobre `Area`; **Eliminar** exige además `canDelete`. La edición lleva el `id` por parámetro de consulta en `/area/edit?id=<id>`.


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
        <td>Añadir área</td>
        <td>Añadir</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/area/add</code></td>
      </tr>
      <tr>
        <td>Editar área</td>
        <td>Editar (lápiz)</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/area/edit?id=&lt;id&gt;</code></td>
      </tr>
      <tr>
        <td>Eliminar área</td>
        <td>Eliminar (papelera)</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/area/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/area/list</code></td>
      </tr>
  </tbody>
</table>
</div>




![Área — tabla y acciones del listado](/img/screenshots/nomenclaturas/area-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/area/list` con sus columnas y acciones.*

## Formulario (alta y edición)

`AreaFormComponent` se usa en `/area/add` y en `/area/edit?id=<id>`, con el identificador recibido como parámetro de consulta.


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
        <td><code>required</code> y patrón sin dígitos; «Campo obligatorio.» o «No se permiten caracteres numéricos (0-9) en este campo.».</td>
      </tr>
  </tbody>
</table>
</div>


**Regresar** al listado y **Guardar**. 

![Área — formulario compartido](/img/screenshots/nomenclaturas/area-formulario.png)

*Captura tomada del backoffice Agrimpex: formulario de alta en `/management/nomenclatures/area/add`.*
