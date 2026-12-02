---
sidebar_position: 4
source_route: /management/nomenclatures/container-type/list
source_component: ContainerTypeListComponent
status: vigente
---

# Tipo de contenedor

## Propósito

Gestiona el nomenclador tipo de contenedor del sistema.

## Acceso

- **Menú:** Nomenclaturas → Tipo de contenedor
- **Ruta directa:** `/management/nomenclatures/container-type/list`
- **Componente:** `ContainerTypeListComponent`

> Las rutas `/management/nomenclatures/container-type/add` y `/management/nomenclatures/container-type/edit` comparten el formulario del nomenclador.

## Captura

![contenedor-tipo — captura real](/img/screenshots/nomenclaturas/contenedor-tipo.png)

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
        <td>Nombre del elemento de tipo de contenedor.</td>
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
        <td><code>/management/nomenclatures/container-type/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/container-type/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/container-type/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/container-type/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** expone **Código** y **Nombre** como campos de texto y **Activo** como conmutador; las tres condiciones se combinan sobre el listado. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Tipo de contenedor — panel de filtros](/img/screenshots/nomenclaturas/contenedor-tipo-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/container-type/list`.*

## Operaciones y estados

**Columnas visibles:** **Código**, **Nombre**, **Activo** y **Acciones**.

**Añadir** y el lápiz de edición aparecen solo cuando `canAdd`/`canEdit` lo permiten sobre `TipoContenedor`. El conmutador de **Activo** cambia el estado del registro y la edición usa `/container-type/edit?id=<id>`. No hay botón **Eliminar** en la tabla.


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
        <td><code>/management/nomenclatures/container-type/add</code></td>
      </tr>
      <tr>
        <td>Editar tipo</td>
        <td>Editar (lápiz)</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/container-type/edit?id=&lt;id&gt;</code></td>
      </tr>
      <tr>
        <td>Cambiar estado</td>
        <td>Conmutador Activo</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/container-type/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/container-type/list</code></td>
      </tr>
  </tbody>
</table>
</div>




![Tipo de contenedor — tabla y acciones del listado](/img/screenshots/nomenclaturas/contenedor-tipo-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/container-type/list` con sus columnas y acciones.*

## Formulario (alta y edición)

`ContainerTypeFormComponent` es el formulario único de `/container-type/add` y `/container-type/edit?id=<id>`.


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
        <td><code>required</code>, <code>minLength(2)</code>, <code>maxLength(2)</code>, patrón sin números y validador asíncrono de unicidad; mensajes «Este valor es demasiado corto…», «Este valor es demasiado largo…», «No se permiten caracteres numéricos (0-9) en este campo.» y «⚠️ Este código ya está registrado en el sistema.».</td>
      </tr>
      <tr>
        <td>Nombre</td>
        <td>Campo de texto</td>
        <td>No</td>
        <td>El control no declara validadores en TypeScript; el elemento lleva <code>pattern</code>, pero el bloque de mensaje está comentado.</td>
      </tr>
      <tr>
        <td>Activo</td>
        <td>Conmutador</td>
        <td>No</td>
        <td>Valor inicial <code>true</code>; determina si el tipo está disponible.</td>
      </tr>
  </tbody>
</table>
</div>


**Regresar** y **Guardar**. 

![Tipo de contenedor — formulario compartido](/img/screenshots/nomenclaturas/contenedor-tipo-formulario.png)

*Captura tomada del backoffice Agrimpex: formulario de alta en `/management/nomenclatures/container-type/add`.*
