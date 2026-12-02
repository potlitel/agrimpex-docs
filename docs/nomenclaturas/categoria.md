---
sidebar_position: 33
source_route: /management/nomenclatures/categoria/list
source_component: CategoriaListComponent
status: vigente
---

# Categoría

## Propósito

Gestiona el nomenclador categoría del sistema.

## Acceso

- **Menú:** Nomenclaturas → Categoría
- **Ruta directa:** `/management/nomenclatures/categoria/list`
- **Componente:** `CategoriaListComponent`

> Las rutas `/management/nomenclatures/categoria/add` y `/management/nomenclatures/categoria/edit` comparten el formulario del nomenclador.

## Captura

![categoria — captura real](/img/screenshots/nomenclaturas/categoria.png)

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
        <td>Nombre del elemento de categoría.</td>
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
        <td><code>/management/nomenclatures/categoria/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/categoria/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/categoria/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/categoria/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** ofrece **Código** y **Nombre**, ambos campos de texto; la búsqueda genérica se aplica a esos dos campos. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Categoría — panel de filtros](/img/screenshots/nomenclaturas/categoria-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/categoria/list`.*

## Operaciones y estados

**Columnas visibles:** **Código**, **Nombre** y **Acciones**.

**Añadir** se comprueba con `canAdd` sobre `Categoria`; la edición abre `/categoria/edit/<id>` como segmento de ruta y la papelera elimina la categoría.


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
        <td>Añadir categoría</td>
        <td>Añadir</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/categoria/add</code></td>
      </tr>
      <tr>
        <td>Editar categoría</td>
        <td>Editar (lápiz)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/categoria/edit/&lt;id&gt;</code></td>
      </tr>
      <tr>
        <td>Eliminar categoría</td>
        <td>Eliminar (papelera)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/categoria/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/categoria/list</code></td>
      </tr>
  </tbody>
</table>
</div>




![Categoría — tabla y acciones del listado](/img/screenshots/nomenclaturas/categoria-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/categoria/list` con sus columnas y acciones.*

## Formulario (alta y edición)

`CategoriaFormComponent` se usa en `/categoria/add` y `/categoria/edit/<id>`; el identificador forma parte de la ruta.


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
        <td><code>required</code> con <code>maxlength="2"</code>; «Campo obligatorio.» o «Este valor es demasiado largo…».</td>
      </tr>
      <tr>
        <td>Nombre</td>
        <td>Campo de texto</td>
        <td>Sí</td>
        <td><code>required</code> y longitud máxima 200; «Campo obligatorio.».</td>
      </tr>
  </tbody>
</table>
</div>


**Regresar** y **Guardar** en ambos modos. 

![Categoría — formulario compartido](/img/screenshots/nomenclaturas/categoria-formulario.png)

*Captura tomada del backoffice Agrimpex: formulario de alta en `/management/nomenclatures/categoria/add`.*
