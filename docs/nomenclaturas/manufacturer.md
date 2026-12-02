---
sidebar_position: 30
source_route: /management/nomenclatures/manufacturer/list
source_component: ManufacturerListComponent
status: vigente
---

# Fabricante

## Propósito

Gestiona el nomenclador fabricante del sistema.

## Acceso

- **Menú:** Nomenclaturas → Fabricante
- **Ruta directa:** `/management/nomenclatures/manufacturer/list`
- **Componente:** `ManufacturerListComponent`

> Las rutas `/management/nomenclatures/manufacturer/add` y `/management/nomenclatures/manufacturer/edit` comparten el formulario del nomenclador.

## Captura

![manufacturer — captura real](/img/screenshots/nomenclaturas/manufacturer.png)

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
        <td>Nombre del elemento de fabricante.</td>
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
        <td><code>/management/nomenclatures/manufacturer/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/manufacturer/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/manufacturer/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/manufacturer/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** ofrece **Nombre**, **Código** y **País**, todos campos de texto. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Fabricante — panel de filtros](/img/screenshots/nomenclaturas/manufacturer-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/manufacturer/list`.*

## Operaciones y estados

**Columnas visibles:** **Código**, **Nombre**, **País**, **Activo** y **Acciones**.

**Añadir** se comprueba con `canAdd` sobre `Fabricante`. A diferencia de la mayoría, la edición usa un segmento de ruta: `/manufacturer/edit/<id>`. La papelera pide confirmación con «¿Eliminar Fabricante?» y el conmutador de **Activo** requiere `canEdit`; cuando no hay permiso se muestra **Sí** o **No**.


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
        <td>Añadir fabricante</td>
        <td>Añadir</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/manufacturer/add</code></td>
      </tr>
      <tr>
        <td>Editar fabricante</td>
        <td>Editar (lápiz)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/manufacturer/edit/&lt;id&gt;</code></td>
      </tr>
      <tr>
        <td>Cambiar estado</td>
        <td>Conmutador Activo</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/manufacturer/list</code></td>
      </tr>
      <tr>
        <td>Eliminar fabricante</td>
        <td>Eliminar (papelera)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/manufacturer/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/manufacturer/list</code></td>
      </tr>
  </tbody>
</table>
</div>




![Fabricante — tabla y acciones del listado](/img/screenshots/nomenclaturas/manufacturer-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/manufacturer/list` con sus columnas y acciones.*

## Formulario (alta y edición)

`ManufacturerFormComponent` es el formulario de `/manufacturer/add` y `/manufacturer/edit/<id>`; aquí el identificador viaja como segmento de la ruta, no como parámetro de consulta.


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
        <td><code>required</code> y longitud máxima 10; «Campo obligatorio.».</td>
      </tr>
      <tr>
        <td>Nombre</td>
        <td>Campo de texto</td>
        <td>Sí</td>
        <td><code>required</code> y longitud máxima 100; «Campo obligatorio.».</td>
      </tr>
      <tr>
        <td>Descripción</td>
        <td>Área de texto</td>
        <td>No</td>
        <td>Longitud máxima 500.</td>
      </tr>
      <tr>
        <td>País</td>
        <td>Selector de países</td>
        <td>No</td>
        <td>Se enlaza por nombre.</td>
      </tr>
      <tr>
        <td>Activo</td>
        <td>Conmutador</td>
        <td>No</td>
        <td>Representa el estado del fabricante.</td>
      </tr>
  </tbody>
</table>
</div>


**Regresar** y **Guardar**; el botón de guardado mantiene la misma etiqueta en alta y en edición. 

![Fabricante — formulario compartido](/img/screenshots/nomenclaturas/manufacturer-formulario.png)

*Captura tomada del backoffice Agrimpex: formulario de alta en `/management/nomenclatures/manufacturer/add`.*
