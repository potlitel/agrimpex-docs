---
sidebar_position: 10
source_route: /management/nomenclatures/containers-state/list
source_component: ContainerStateListComponent
status: vigente
---

# Estados del contenedor

## Propósito

Gestiona el nomenclador estados del contenedor del sistema.

## Acceso

- **Menú:** Nomenclaturas → Estados del contenedor
- **Ruta directa:** `/management/nomenclatures/containers-state/list`
- **Componente:** `ContainerStateListComponent`

> Las rutas `/management/nomenclatures/containers-state/add` y `/management/nomenclatures/containers-state/edit` comparten el formulario del nomenclador.

## Captura

![contenedor-estado — captura real](/img/screenshots/nomenclaturas/contenedor-estado.png)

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
        <td>Nombre del elemento de estados del contenedor.</td>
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
        <td><code>/management/nomenclatures/containers-state/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/containers-state/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/containers-state/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/containers-state/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** incluye **Nombre**, de texto, y **Activo**, conmutador que separa los estados vigentes de los inactivos. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Estados del contenedor — panel de filtros](/img/screenshots/nomenclaturas/contenedor-estado-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/containers-state/list`.*

## Operaciones y estados

**Columnas visibles:** **Nombre**, **Activo** y **Acciones**.

Los botones **Añadir** y de edición están condicionados a `canAdd`/`canEdit` sobre `EstadoContenedor`; el conmutador de la columna **Activo** cambia el estado y la edición navega a `/containers-state/edit?id=<id>`. No se ofrece eliminación desde la tabla.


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
        <td>Añadir estado</td>
        <td>Añadir</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/containers-state/add</code></td>
      </tr>
      <tr>
        <td>Editar estado</td>
        <td>Editar (lápiz)</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/containers-state/edit?id=&lt;id&gt;</code></td>
      </tr>
      <tr>
        <td>Cambiar estado</td>
        <td>Conmutador Activo</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/containers-state/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/containers-state/list</code></td>
      </tr>
  </tbody>
</table>
</div>




![Estados del contenedor — tabla y acciones del listado](/img/screenshots/nomenclaturas/contenedor-estado-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/containers-state/list` con sus columnas y acciones.*

## Formulario (alta y edición)

`ContainerStateFormComponent` es el formulario compartido por `/containers-state/add` y `/containers-state/edit?id=<id>`.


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
        <td><code>required</code> con patrón sin números: «Campo obligatorio.» o «No se permiten caracteres numéricos (0-9) en este campo.».</td>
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

![Estados del contenedor — formulario compartido](/img/screenshots/nomenclaturas/contenedor-estado-formulario.png)

*Captura tomada del backoffice Agrimpex: formulario de alta en `/management/nomenclatures/containers-state/add`.*
