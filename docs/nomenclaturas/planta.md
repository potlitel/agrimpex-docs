---
sidebar_position: 13
source_route: /management/nomenclatures/plant/list
source_component: PlantListComponent
status: vigente
---

# Planta

## Propósito

Gestiona el nomenclador planta del sistema.

## Acceso

- **Menú:** Nomenclaturas → Planta
- **Ruta directa:** `/management/nomenclatures/plant/list`
- **Componente:** `PlantListComponent`

> Las rutas `/management/nomenclatures/plant/add` y `/management/nomenclatures/plant/edit` comparten el formulario del nomenclador.

## Captura

![planta — captura real](/img/screenshots/nomenclaturas/planta.png)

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
        <td>Nombre del elemento de planta.</td>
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
        <td><code>/management/nomenclatures/plant/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/plant/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/plant/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/plant/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** incluye **Código** (texto), **Producto** y **País** (selectores con placeholder «Seleccionar opción»), **Estado** (solo cuando el país es Estados Unidos) y **Condado** (cuando el país es USA y los condados están habilitados, con los avisos «Cargando condados de …» y «No hay condados disponibles para el estado seleccionado»). El modelo declara `name` sin control visible. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Planta — panel de filtros](/img/screenshots/nomenclaturas/planta-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/plant/list`.*

## Operaciones y estados

**Columnas visibles:** **Nombre**, **Código**, **Productos**, **País**, **Estado**, **Condado**, **Activo** y **Acciones**.

**Añadir** y la edición se comprueban con `canAdd`/`canEdit` sobre `Plantas`; no hay botón **Eliminar** y la edición usa `/plant/edit?id=<id>`. Las rutas de alta y edición llevan `canDeactivate` para conservar el borrador. El conmutador de **Activo** cambia el estado de la planta.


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
        <td>Añadir planta</td>
        <td>Añadir</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/plant/add</code></td>
      </tr>
      <tr>
        <td>Editar planta</td>
        <td>Editar (lápiz)</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/plant/edit?id=&lt;id&gt;</code></td>
      </tr>
      <tr>
        <td>Cambiar estado</td>
        <td>Conmutador Activo</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/plant/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/plant/list</code></td>
      </tr>
  </tbody>
</table>
</div>




![Planta — tabla y acciones del listado](/img/screenshots/nomenclaturas/planta-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/plant/list` con sus columnas y acciones.*

## Formulario (alta y edición)

`PlantFormComponent` se usa en `/plant/add` y `/plant/edit?id=<id>`. El selector de productos admite varios elementos y muestra «Modo de selección única (compatibilidad)» cuando trabaja en modo simple.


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
        <td><code>required</code> → «Campo obligatorio.».</td>
      </tr>
      <tr>
        <td>Código</td>
        <td>Campo de texto</td>
        <td>No</td>
        <td>Sin validador obligatorio.</td>
      </tr>
      <tr>
        <td>Dirección</td>
        <td>Campo de texto</td>
        <td>Sí</td>
        <td><code>required</code> → «Campo obligatorio.».</td>
      </tr>
      <tr>
        <td>Activo</td>
        <td>Conmutador</td>
        <td>Sí</td>
        <td><code>required</code>, con valor inicial <code>true</code>.</td>
      </tr>
      <tr>
        <td>Productos</td>
        <td>Selector múltiple</td>
        <td>Sí</td>
        <td><code>required</code> y <code>minLength(1)</code>: «Campo obligatorio.», «Debe seleccionar al menos <code>\{count\}</code> producto» y «No se permiten productos duplicados».</td>
      </tr>
      <tr>
        <td>País</td>
        <td>Selector</td>
        <td>Sí</td>
        <td><code>required</code> → «Campo obligatorio.».</td>
      </tr>
      <tr>
        <td>Estado</td>
        <td>Selector</td>
        <td>Condicional</td>
        <td>Obligatorio cuando el país es USA.</td>
      </tr>
      <tr>
        <td>Condado</td>
        <td>Selector</td>
        <td>Condicional</td>
        <td>Obligatorio cuando el país es USA y hay condados; <strong>Guardar</strong> se deshabilita si faltan.</td>
      </tr>
  </tbody>
</table>
</div>


**Regresar** y **Guardar**. El formulario conserva el borrador y avisa al abandonar la ruta.

![Planta — formulario compartido](/img/screenshots/nomenclaturas/planta-formulario.png)

*Captura tomada del backoffice Agrimpex: formulario de alta en `/management/nomenclatures/plant/add`.*
