---
sidebar_position: 12
source_route: /management/nomenclatures/loads-type/list
source_component: LoadTypeListComponent
status: vigente
---

# Tipo de carga

## Propósito

Gestiona el nomenclador tipo de carga del sistema.

## Acceso

- **Menú:** Nomenclaturas → Tipo de carga
- **Ruta directa:** `/management/nomenclatures/loads-type/list`
- **Componente:** `LoadTypeListComponent`

> Las rutas `/management/nomenclatures/loads-type/add` y `/management/nomenclatures/loads-type/edit` comparten el formulario del nomenclador.

## Captura

![carga — captura real](/img/screenshots/nomenclaturas/carga.png)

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
        <td>Nombre del elemento de tipo de carga.</td>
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
        <td><code>/management/nomenclatures/loads-type/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/loads-type/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/loads-type/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/loads-type/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** consta de **Nombre**, texto de búsqueda, y **Activo**, conmutador para filtrar por el estado del tipo de carga. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Tipo de carga — panel de filtros](/img/screenshots/nomenclaturas/carga-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/loads-type/list`.*

## Operaciones y estados

**Columnas visibles:** **Nombre**, **Activo** y **Acciones**.

El listado ofrece alta, edición y eliminación. **Añadir** y el lápiz dependen de `canAdd`/`canEdit` sobre `TipoCarga`; **Eliminar** requiere además `canDelete`. La edición abre `/loads-type/edit?id=<id>`.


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
        <td>Añadir tipo</td>
        <td>Añadir</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/loads-type/add</code></td>
      </tr>
      <tr>
        <td>Editar tipo</td>
        <td>Editar (lápiz)</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/loads-type/edit?id=&lt;id&gt;</code></td>
      </tr>
      <tr>
        <td>Eliminar tipo</td>
        <td>Eliminar (papelera)</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/loads-type/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/loads-type/list</code></td>
      </tr>
  </tbody>
</table>
</div>




![Tipo de carga — tabla y acciones del listado](/img/screenshots/nomenclaturas/carga-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/loads-type/list` con sus columnas y acciones.*

## Formulario (alta y edición)

`LoadTypeFormComponent` es el formulario único para `/loads-type/add` y `/loads-type/edit?id=<id>`.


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
        <td><code>required</code> y patrón sin números: «Campo obligatorio.» o «No se permiten caracteres numéricos (0-9) en este campo.».</td>
      </tr>
      <tr>
        <td>Activo</td>
        <td>Conmutador</td>
        <td>No</td>
        <td>Inicializado en <code>true</code>.</td>
      </tr>
  </tbody>
</table>
</div>


**Regresar** y **Guardar**. 

![Tipo de carga — formulario compartido](/img/screenshots/nomenclaturas/carga-formulario.png)

*Captura tomada del backoffice Agrimpex: formulario de alta en `/management/nomenclatures/loads-type/add`.*
