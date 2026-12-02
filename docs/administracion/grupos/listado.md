---
sidebar_position: 4
source_route: /management/group/list
source_component: GroupListComponent
status: vigente
---

# Listado de grupos

## Propósito

Consulta los grupos y sus roles asignados.

## Acceso

- **Menú:** Administración → Listado de grupos
- **Ruta directa:** `/management/group/list`
- **Componente:** `GroupListComponent`

> El grupo por defecto del sistema no se puede modificar ni eliminar.

## Captura

![listado — captura real](/img/screenshots/administracion/grupos/listado.png)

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
        <td>Nombre del grupo.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Activo</td>
        <td>Estado del grupo.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Roles</td>
        <td>Roles del grupo.</td>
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
        <td>Administrador</td>
        <td><code>/management/group/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador</td>
        <td><code>/management/group/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/group/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/group/list</code></td>
      </tr>
  </tbody>
</table>
</div>



## Filtros del listado

A diferencia del listado de usuarios, `GroupListComponent` no declara `reactiveFilters` ni monta el panel `ui-table-filter-sheet`: **no hay panel de filtros** y, por tanto, no hay botón **Filtrar** ni criterios de género, rol, fecha o estado. Aunque la tabla Campos anterior incluye una fila genérica «Filtrar», el componente no la implementa.


<div class="table-wrapper">
<table>
  <caption>Filtros del listado</caption>
  <thead>
    <tr>
      <th scope="col">Mecanismo</th>
      <th scope="col">Control</th>
      <th scope="col">Efecto</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Búsqueda</td>
        <td>Campo <strong>Buscar</strong> del componente genérico de tabla</td>
        <td>Filtra los grupos por nombre (<code>tableSearchableFields = ['name']</code>).</td>
      </tr>
      <tr>
        <td>Recarga</td>
        <td>Botón <strong>Recargar</strong></td>
        <td>Vuelve a consultar el listado sin cambiar la búsqueda.</td>
      </tr>
      <tr>
        <td>Ordenación</td>
        <td>Flechas de las columnas Nombre y Roles</td>
        <td>Ordena por <code>name</code> o por <code>roles</code>; la columna Activo no es ordenable.</td>
      </tr>
  </tbody>
</table>
</div>


Los roles se muestran como etiquetas y, como máximo, las dos primeras (`rolesLimitToShow = 2`); el resto queda resumido en el propio componente de etiquetas.

![Grupos — listado sin panel de filtros, solo búsqueda y recarga](/img/screenshots/administracion/grupos/listado-filtros.png)

*Captura tomada del backoffice Agrimpex en `/management/group/list`.*


## Operaciones y estados

Cada fila muestra Nombre, Activo, Roles y una columna **Acciones** alineada a la derecha; la paginación y la ordenación las gestiona la tabla genérica.


<div class="table-wrapper">
<table>
  <caption>Operaciones y estados</caption>
  <thead>
    <tr>
      <th scope="col">Operación</th>
      <th scope="col">Botón</th>
      <th scope="col">Rol</th>
      <th scope="col">Ruta o condición</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Alta</td>
        <td><strong>Añadir</strong>, en la barra de herramientas</td>
        <td>Administrador</td>
        <td><code>/management/group/add</code></td>
      </tr>
      <tr>
        <td>Edición</td>
        <td>Icono lápiz (<code>title</code> «Editar grupo»)</td>
        <td>Administrador</td>
        <td><code>/management/group/edit/:id</code>; el identificador numérico se convierte a IRI antes de navegar.</td>
      </tr>
      <tr>
        <td>Activación y desactivación</td>
        <td>Interruptor de la columna Activo</td>
        <td>Administrador</td>
        <td><code>toggleGroupActive</code> → <code>toggleState(id, valor)</code>; si falla, el interruptor se revierte y se muestra un aviso.</td>
      </tr>
      <tr>
        <td>Eliminación</td>
        <td>Icono papelera (<code>title</code> «Eliminar grupo»)</td>
        <td>Administrador</td>
        <td>Confirmación previa y recarga del listado; solo para grupos que no sean el predeterminado.</td>
      </tr>
  </tbody>
</table>
</div>


El grupo por defecto del sistema queda fuera de las tres operaciones de fila: su interruptor aparece deshabilitado con el aviso «Grupo por defecto del sistema (no se puede modificar ni eliminar)» y no se le muestran los botones de edición ni de eliminación (`@if (!item.isDefault)`). En el entorno local las filas proceden de grupos marcados como predeterminados, por lo que la captura muestra la columna **Acciones** vacía; los botones aparecen en cuanto se lista un grupo no predeterminado. El guard de la rama `group` (`AccessGuardCanMatchFn`) limita el segmento a `ROLE_ADMIN`, de modo que solo un administrador puede ejecutar estas acciones.

![Grupos — tabla del listado con la columna de acciones](/img/screenshots/administracion/grupos/listado-operaciones.png)

*Captura tomada del backoffice Agrimpex con la tabla y la columna de acciones a la vista.*
