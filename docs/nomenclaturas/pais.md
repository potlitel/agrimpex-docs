---
sidebar_position: 7
source_route: /management/nomenclatures/country/list
source_component: CountryListComponent
status: vigente
---

# País

## Propósito

Gestiona el nomenclador país del sistema.

## Acceso

- **Menú:** Nomenclaturas → País
- **Ruta directa:** `/management/nomenclatures/country/list`
- **Componente:** `CountryListComponent`

> Las rutas `/management/nomenclatures/country/add` y `/management/nomenclatures/country/edit` comparten el formulario del nomenclador.

## Captura

![pais — captura real](/img/screenshots/nomenclaturas/pais.png)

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
        <td>Nombre del elemento de país.</td>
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
        <td><code>/management/nomenclatures/country/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/country/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/country/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/country/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** permite buscar por **Nombre** y por **Código**, ambos campos de texto. El indicador Recomplus con `resourceKey="pais"` informa del estado de sincronización de cada fila. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![País — panel de filtros](/img/screenshots/nomenclaturas/pais-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/country/list`.*

## Operaciones y estados

**Columnas visibles:** **Nombre**, **Código**, **Sync** y **Acciones**.

**Añadir**, editar y eliminar están sujetos a `canAdd`, `canEdit` y `canDelete` sobre el recurso `Pais`; la edición abre `/country/edit?id=<id>`. La columna **Sync** muestra el resultado de la sincronización con Recomplus.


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
        <td>Añadir país</td>
        <td>Añadir</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/country/add</code></td>
      </tr>
      <tr>
        <td>Editar país</td>
        <td>Editar (lápiz)</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/country/edit?id=&lt;id&gt;</code></td>
      </tr>
      <tr>
        <td>Eliminar país</td>
        <td>Eliminar (papelera)</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/country/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/country/list</code></td>
      </tr>
  </tbody>
</table>
</div>




![País — tabla y acciones del listado](/img/screenshots/nomenclaturas/pais-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/country/list` con sus columnas y acciones.*

## Formulario (alta y edición)

`CountryFormComponent` es compartido por `/country/add` y `/country/edit?id=<id>`.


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
        <td>Código</td>
        <td>Campo de texto</td>
        <td>Sí</td>
        <td><code>required</code> → «Campo obligatorio.»</td>
      </tr>
  </tbody>
</table>
</div>


**Regresar** al listado y **Guardar**. 

![País — formulario compartido](/img/screenshots/nomenclaturas/pais-formulario.png)

*Captura tomada del backoffice Agrimpex: formulario de alta en `/management/nomenclatures/country/add`.*
