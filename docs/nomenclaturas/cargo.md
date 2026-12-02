---
sidebar_position: 6
source_route: /management/nomenclatures/cargo/list
source_component: CargoListComponent
status: vigente
---

# Cargo

## Propósito

Gestiona el nomenclador cargo del sistema.

## Acceso

- **Menú:** Nomenclaturas → Cargo
- **Ruta directa:** `/management/nomenclatures/cargo/list`
- **Componente:** `CargoListComponent`

> Las rutas `/management/nomenclatures/cargo/add` y `/management/nomenclatures/cargo/edit` comparten el formulario del nomenclador.

## Captura

![cargo — captura real](/img/screenshots/nomenclaturas/cargo.png)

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
        <td>Nombre del elemento de cargo.</td>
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
        <td><code>/management/nomenclatures/cargo/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/cargo/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/cargo/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/cargo/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** ofrece **Nombre**, un campo de texto que filtra los cargos por su denominación; no hay otros criterios visibles. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Cargo — panel de filtros](/img/screenshots/nomenclaturas/cargo-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/cargo/list`.*

## Operaciones y estados

**Columnas visibles:** **Nombre** y **Acciones**.

El listado permite crear, editar y eliminar cargos. **Añadir** y la edición dependen de `canAdd`/`canEdit` sobre `Cargo`, y **Eliminar** exige `canDelete` además de `canEdit`. Para editar se navega a `/cargo/edit?id=<id>`, con el identificador en la consulta.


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
        <td>Añadir cargo</td>
        <td>Añadir</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/cargo/add</code></td>
      </tr>
      <tr>
        <td>Editar cargo</td>
        <td>Editar (lápiz)</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/cargo/edit?id=&lt;id&gt;</code></td>
      </tr>
      <tr>
        <td>Eliminar cargo</td>
        <td>Eliminar (papelera)</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/cargo/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/cargo/list</code></td>
      </tr>
  </tbody>
</table>
</div>




![Cargo — tabla y acciones del listado](/img/screenshots/nomenclaturas/cargo-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/cargo/list` con sus columnas y acciones.*

## Formulario (alta y edición)

`/cargo/add` y `/cargo/edit?id=<id>` comparten `CargoFormComponent`; la edición toma el registro del parámetro `id`.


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
        <td><code>required</code> y patrón que prohíbe números; mensajes «Campo obligatorio.» y «No se permiten caracteres numéricos (0-9) en este campo.».</td>
      </tr>
  </tbody>
</table>
</div>


**Regresar** y **Guardar**. 

![Cargo — formulario compartido](/img/screenshots/nomenclaturas/cargo-formulario.png)

*Captura tomada del backoffice Agrimpex: formulario de alta en `/management/nomenclatures/cargo/add`.*
