---
sidebar_position: 23
source_route: /management/nomenclatures/port/list
source_component: PortListComponent
status: vigente
---

# Puerto

## Propósito

Gestiona el nomenclador puerto del sistema.

## Acceso

- **Menú:** Nomenclaturas → Puerto
- **Ruta directa:** `/management/nomenclatures/port/list`
- **Componente:** `PortListComponent`

> Las rutas `/management/nomenclatures/port/add` y `/management/nomenclatures/port/edit` comparten el formulario del nomenclador.

## Captura

![port — captura real](/img/screenshots/nomenclaturas/port.png)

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
        <td>Nombre del elemento de puerto.</td>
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
        <td><code>/management/nomenclatures/port/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/port/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/port/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/port/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** ofrece **Código** y **Nombre** como campos de texto. La barra también incluye el indicador de sincronización, condicionado a `canSync` sobre `Puerto`, y la exportación. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Puerto — panel de filtros](/img/screenshots/nomenclaturas/port-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/port/list`.*

## Operaciones y estados

**Columnas visibles:** **Código**, **Nombre**, **País**, **Ciudad**, **Estado**, **Sync** y **Acciones**.

**Añadir**, el lápiz, la papelera y el conmutador de estado se comprueban con `canAdd`, `canEdit`, `canDelete` y `canSync` sobre `Puerto`. La edición abre `/port/edit?id=<id>` y el conmutador de **Estado** muestra **Activo** o **Inactivo**. La columna **Sync** refleja la sincronización con Recomplus.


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
        <td>Añadir puerto</td>
        <td>Añadir</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/port/add</code></td>
      </tr>
      <tr>
        <td>Editar puerto</td>
        <td>Editar (lápiz)</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/port/edit?id=&lt;id&gt;</code></td>
      </tr>
      <tr>
        <td>Eliminar puerto</td>
        <td>Eliminar (papelera)</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/port/list</code></td>
      </tr>
      <tr>
        <td>Cambiar estado</td>
        <td>Conmutador Estado</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/port/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/port/list</code></td>
      </tr>
  </tbody>
</table>
</div>




![Puerto — tabla y acciones del listado](/img/screenshots/nomenclaturas/port-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/port/list` con sus columnas y acciones.*

## Formulario (alta y edición)

`PortFormComponent` es el formulario de `/port/add` y `/port/edit?id=<id>`; los países se cargan al inicializar el formulario y el componente distingue el caso de Estados Unidos para ajustar el destino.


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
        <td>Marcado como obligatorio.</td>
      </tr>
      <tr>
        <td>Nombre</td>
        <td>Campo de texto</td>
        <td>Sí</td>
        <td>Marcado como obligatorio.</td>
      </tr>
      <tr>
        <td>País</td>
        <td>Selector de países</td>
        <td>Sí</td>
        <td>Obligatorio; las opciones se cargan con <code>fetchAllCountries()</code> y enlazan por identificador.</td>
      </tr>
      <tr>
        <td>Ciudad</td>
        <td>Campo de texto</td>
        <td>No</td>
        <td>Sin validadores declarados.</td>
      </tr>
      <tr>
        <td>Activo</td>
        <td>Conmutador</td>
        <td>No</td>
        <td>Representa el estado del puerto.</td>
      </tr>
  </tbody>
</table>
</div>


**Regresar** vuelve al listado; **Guardar** en alta y **Actualizar** en edición. El formulario no muestra mensajes de validación propios junto a los campos; solo los asteriscos de obligatoriedad.

![Puerto — formulario compartido](/img/screenshots/nomenclaturas/port-formulario.png)

*Captura tomada del backoffice Agrimpex: formulario de alta en `/management/nomenclatures/port/add`.*
