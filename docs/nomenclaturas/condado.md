---
sidebar_position: 8
source_route: /management/nomenclatures/county/list
source_component: CountyListComponent
status: vigente
---

# Condado

## Propósito

Gestiona el nomenclador condado del sistema.

## Acceso

- **Menú:** Nomenclaturas → Condado
- **Ruta directa:** `/management/nomenclatures/county/list`
- **Componente:** `CountyListComponent`

> Las rutas `/management/nomenclatures/county/add` y `/management/nomenclatures/county/edit` comparten el formulario del nomenclador.

## Captura

![condado — captura real](/img/screenshots/nomenclaturas/condado.png)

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
        <td>Nombre del elemento de condado.</td>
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
        <td><code>/management/nomenclatures/county/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/county/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/county/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/county/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** contiene **Estado**, un selector con las opciones cargadas y placeholder «Seleccionar opción», y **Activo**, un conmutador. El control **Nombre** está comentado en la plantilla: no se puede filtrar por nombre desde el panel. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Condado — panel de filtros](/img/screenshots/nomenclaturas/condado-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/county/list`.*

## Operaciones y estados

**Columnas visibles:** **Nombre**, **Estado**, **Activo** y **Acciones**.

Los estados del selector se obtienen con `fetchAllStates()`. **Añadir** y la edición se rigen por `canAdd`/`canEdit` sobre `Condado`; no hay botón **Eliminar** y la edición usa `/county/edit?id=<id>`.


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
        <td>Añadir condado</td>
        <td>Añadir</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/county/add</code></td>
      </tr>
      <tr>
        <td>Editar condado</td>
        <td>Editar (lápiz)</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/county/edit?id=&lt;id&gt;</code></td>
      </tr>
      <tr>
        <td>Cambiar estado</td>
        <td>Conmutador Activo</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/county/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/county/list</code></td>
      </tr>
  </tbody>
</table>
</div>




![Condado — tabla y acciones del listado](/img/screenshots/nomenclaturas/condado-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/county/list` con sus columnas y acciones.*

## Formulario (alta y edición)

`CountyFormComponent` sirve para `/county/add` y `/county/edit?id=<id>`, con `id` por parámetro de consulta.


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
        <td>Estado</td>
        <td>Selector de estados</td>
        <td>Sí</td>
        <td><code>required</code> → «Campo obligatorio.»; las opciones vienen de <code>fetchAllStates()</code>.</td>
      </tr>
      <tr>
        <td>Activo</td>
        <td>Conmutador</td>
        <td>No</td>
        <td>Se inicializa en <code>true</code>.</td>
      </tr>
  </tbody>
</table>
</div>


**Regresar** y **Guardar**. 

![Condado — formulario compartido](/img/screenshots/nomenclaturas/condado-formulario.png)

*Captura tomada del backoffice Agrimpex: formulario de alta en `/management/nomenclatures/county/add`.*
