---
sidebar_position: 3
source_route: /management/nomenclatures/permit-type/list
source_component: PermitTypeListComponent
status: vigente
---

# Tipo de permiso

## Propósito

Gestiona el nomenclador tipo de permiso del sistema.

## Acceso

- **Menú:** Nomenclaturas → Tipo de permiso
- **Ruta directa:** `/management/nomenclatures/permit-type/list`
- **Componente:** `PermitTypeListComponent`

> Las rutas `/management/nomenclatures/permit-type/add` y `/management/nomenclatures/permit-type/edit` comparten el formulario del nomenclador.

## Captura

![permiso — captura real](/img/screenshots/nomenclaturas/permiso.png)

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
        <td>Nombre del elemento de tipo de permiso.</td>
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
        <td><code>/management/nomenclatures/permit-type/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/permit-type/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/permit-type/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/permit-type/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** tiene **Nombre**, de texto, y **Activo**, un conmutador: el texto busca por nombre y el conmutador restringe la tabla a los tipos activos o inactivos. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Tipo de permiso — panel de filtros](/img/screenshots/nomenclaturas/permiso-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/permit-type/list`.*

## Operaciones y estados

**Columnas visibles:** **Nombre**, **Activo** y **Acciones**.

La celda **Activo** es un conmutador cuando `canEdit` está activo; en caso contrario muestra la etiqueta **Activo** o **Inactivo** sin permitir cambios. **Añadir** y la edición están sujetos a `canAdd` y `canEdit` sobre el recurso `TipoPermiso`; la edición abre `/permit-type/edit?id=<id>`.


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
        <td><code>/management/nomenclatures/permit-type/add</code></td>
      </tr>
      <tr>
        <td>Editar tipo</td>
        <td>Editar (lápiz)</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/permit-type/edit?id=&lt;id&gt;</code></td>
      </tr>
      <tr>
        <td>Cambiar estado</td>
        <td>Conmutador Activo</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/permit-type/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/permit-type/list</code></td>
      </tr>
  </tbody>
</table>
</div>


El componente define `delete()`, pero la plantilla no incluye botón **Eliminar**.

![Tipo de permiso — tabla y acciones del listado](/img/screenshots/nomenclaturas/permiso-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/permit-type/list` con sus columnas y acciones.*

## Formulario (alta y edición)

`PermitTypeFormComponent` atiende tanto `/permit-type/add` como `/permit-type/edit?id=<id>`; edición recibe el `id` por parámetro de consulta.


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
        <td><code>required</code> y patrón <code>^[^0-9]*$</code>; muestra «Campo obligatorio.» o «No se permiten caracteres numéricos (0-9) en este campo.».</td>
      </tr>
      <tr>
        <td>Activo</td>
        <td>Conmutador</td>
        <td>No</td>
        <td>Se inicializa en <code>true</code>; representa el estado del tipo de permiso.</td>
      </tr>
  </tbody>
</table>
</div>


**Regresar** vuelve al listado; **Guardar** conserva el registro. 

![Tipo de permiso — formulario compartido](/img/screenshots/nomenclaturas/permiso-formulario.png)

*Captura tomada del backoffice Agrimpex: formulario de alta en `/management/nomenclatures/permit-type/add`.*
