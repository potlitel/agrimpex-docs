---
sidebar_position: 25
source_route: /management/nomenclatures/airline/list
source_component: AirlineListComponent
status: vigente
---

# Aerolínea

## Propósito

Gestiona el nomenclador aerolínea del sistema.

## Acceso

- **Menú:** Nomenclaturas → Aerolínea
- **Ruta directa:** `/management/nomenclatures/airline/list`
- **Componente:** `AirlineListComponent`

> Las rutas `/management/nomenclatures/airline/add` y `/management/nomenclatures/airline/edit` comparten el formulario del nomenclador.

## Captura

![airline — captura real](/img/screenshots/nomenclaturas/airline.png)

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
        <td>Nombre del elemento de aerolínea.</td>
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
        <td><code>/management/nomenclatures/airline/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/airline/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/airline/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/airline/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** ofrece **Código** (control `iataCode`) y **Nombre**, ambos de texto. La barra incluye el indicador de sincronización sobre `Aerolinea` y la exportación. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Aerolínea — panel de filtros](/img/screenshots/nomenclaturas/airline-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/airline/list`.*

## Operaciones y estados

**Columnas visibles:** **Código**, **Nombre**, **País**, **Activo**, **Sync** y **Acciones**.

**Añadir**, el lápiz, la papelera y el conmutador de **Activo** dependen de `canAdd`, `canEdit`, `canDelete` y `canSync` sobre `Aerolinea`; la edición abre `/airline/edit?id=<id>`. La columna **Sync** indica si la aerolínea está sincronizada.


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
        <td>Añadir aerolínea</td>
        <td>Añadir</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/airline/add</code></td>
      </tr>
      <tr>
        <td>Editar aerolínea</td>
        <td>Editar (lápiz)</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/airline/edit?id=&lt;id&gt;</code></td>
      </tr>
      <tr>
        <td>Eliminar aerolínea</td>
        <td>Eliminar (papelera)</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/airline/list</code></td>
      </tr>
      <tr>
        <td>Cambiar estado</td>
        <td>Conmutador Activo</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/airline/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/airline/list</code></td>
      </tr>
  </tbody>
</table>
</div>




![Aerolínea — tabla y acciones del listado](/img/screenshots/nomenclaturas/airline-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/airline/list` con sus columnas y acciones.*

## Formulario (alta y edición)

`AirlineFormComponent` se comparte entre `/airline/add` y `/airline/edit?id=<id>`; los países se cargan al iniciar y el estado se traduce a `ACTIVE`/`INACTIVE`.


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
        <td>Campo de texto (<code>iataCode</code>)</td>
        <td>Sí</td>
        <td><code>required</code> y longitud máxima 5; «Campo obligatorio.».</td>
      </tr>
      <tr>
        <td>Nombre</td>
        <td>Campo de texto</td>
        <td>Sí</td>
        <td><code>required</code> y longitud máxima 150; «Campo obligatorio.».</td>
      </tr>
      <tr>
        <td>País</td>
        <td>Selector de países</td>
        <td>Sí</td>
        <td>Obligatorio; opciones cargadas al inicializar.</td>
      </tr>
      <tr>
        <td>Activo</td>
        <td>Conmutador</td>
        <td>No</td>
        <td>Se enlaza con <code>status</code>.</td>
      </tr>
      <tr>
        <td>Logotipo</td>
        <td>Zona de carga de imagen</td>
        <td>No</td>
        <td>Muestra «Seleccione el fichero de imagen o logotipo correspondiente» y el botón <strong>Seleccionar archivo imagen</strong>.</td>
      </tr>
  </tbody>
</table>
</div>


**Regresar** y **Guardar**. 

![Aerolínea — formulario compartido](/img/screenshots/nomenclaturas/airline-formulario.png)

*Captura tomada del backoffice Agrimpex: formulario de alta en `/management/nomenclatures/airline/add`.*
