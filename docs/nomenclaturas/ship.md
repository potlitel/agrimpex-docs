---
sidebar_position: 27
source_route: /management/nomenclatures/ship/list
source_component: ShipListComponent
status: vigente
---

# Buque

## Propósito

Gestiona el nomenclador buque del sistema.

## Acceso

- **Menú:** Nomenclaturas → Buque
- **Ruta directa:** `/management/nomenclatures/ship/list`
- **Componente:** `ShipListComponent`

> Las rutas `/management/nomenclatures/ship/add` y `/management/nomenclatures/ship/edit` comparten el formulario del nomenclador.

## Captura

![ship — captura real](/img/screenshots/nomenclaturas/ship.png)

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
        <td>Nombre del elemento de buque.</td>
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
        <td><code>/management/nomenclatures/ship/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/ship/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/ship/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/ship/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** ofrece **Nombre**, **No. IMO** y **Bandera**; la búsqueda genérica se aplica a esos tres campos. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Buque — panel de filtros](/img/screenshots/nomenclaturas/ship-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/ship/list`.*

## Operaciones y estados

**Columnas visibles:** **Nombre**, **No. IMO**, **Bandera**, **Operador**, **Estado** y **Acciones**.

**Añadir** depende de `canAdd` sobre `Buque`, la edición usa `/ship/edit?id=<id>` sin control de rol en el lápiz, el conmutador de **Estado** exige `canEdit` y la papelera aparece solo con `canDelete`.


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
        <td>Añadir buque</td>
        <td>Añadir</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/ship/add</code></td>
      </tr>
      <tr>
        <td>Editar buque</td>
        <td>Editar (lápiz)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/ship/edit?id=&lt;id&gt;</code></td>
      </tr>
      <tr>
        <td>Cambiar estado</td>
        <td>Conmutador Estado</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/ship/list</code></td>
      </tr>
      <tr>
        <td>Eliminar buque</td>
        <td>Eliminar (papelera)</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/ship/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/ship/list</code></td>
      </tr>
  </tbody>
</table>
</div>




![Buque — tabla y acciones del listado](/img/screenshots/nomenclaturas/ship-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/ship/list` con sus columnas y acciones.*

## Formulario (alta y edición)

`ShipFormComponent` se usa en `/ship/add` y `/ship/edit?id=<id>`; el `id` de edición viaja por parámetro de consulta.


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
        <td><code>required</code> y longitud máxima 255; «Campo obligatorio.».</td>
      </tr>
      <tr>
        <td>No. IMO</td>
        <td>Campo de texto</td>
        <td>No</td>
        <td>Longitud máxima 20; errores de la API.</td>
      </tr>
      <tr>
        <td>Bandera</td>
        <td>Campo de texto</td>
        <td>No</td>
        <td>Longitud máxima 100.</td>
      </tr>
      <tr>
        <td>Tipo</td>
        <td>Campo de texto</td>
        <td>No</td>
        <td>Longitud máxima 50.</td>
      </tr>
      <tr>
        <td>Operador</td>
        <td>Selector</td>
        <td>No</td>
        <td>Opciones cargadas desde el backend.</td>
      </tr>
      <tr>
        <td>Activo</td>
        <td>Conmutador</td>
        <td>No</td>
        <td>Enlazado a <code>status</code>.</td>
      </tr>
  </tbody>
</table>
</div>


**Regresar** y **Guardar** en alta; **Actualizar** en edición. 

![Buque — formulario compartido](/img/screenshots/nomenclaturas/ship-formulario.png)

*Captura tomada del backoffice Agrimpex: formulario de alta en `/management/nomenclatures/ship/add`.*
