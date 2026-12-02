---
sidebar_position: 32
source_route: /management/nomenclatures/unit-of-measure/list
source_component: UnitOfMeasureListComponent
status: vigente
---

# Unidad de medida

## Propósito

Gestiona el nomenclador unidad de medida del sistema.

## Acceso

- **Menú:** Nomenclaturas → Unidad de medida
- **Ruta directa:** `/management/nomenclatures/unit-of-measure/list`
- **Componente:** `UnitOfMeasureListComponent`

> Las rutas `/management/nomenclatures/unit-of-measure/add` y `/management/nomenclatures/unit-of-measure/edit` comparten el formulario del nomenclador.

## Captura

![unit-of-measure — captura real](/img/screenshots/nomenclaturas/unit-of-measure.png)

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
        <td>Nombre del elemento de unidad de medida.</td>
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
        <td><code>/management/nomenclatures/unit-of-measure/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/unit-of-measure/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/unit-of-measure/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/unit-of-measure/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** tiene **Nombre**, **Código**, **Tipo** y **Estado**. La barra incluye el indicador de sincronización (`canSync` sobre `UnitOfMeasure`); la edición y la eliminación están sujetas a permisos. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Unidad de medida — panel de filtros](/img/screenshots/nomenclaturas/unit-of-measure-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/unit-of-measure/list`.*

## Operaciones y estados

**Columnas visibles:** **Nombre**, **Código**, **Símbolo**, **Tipo**, **Factor de conversión**, **Estado**, **Sync** y **Acciones**.

**Añadir** exige `canAdd` sobre `UnitOfMeasure`; el lápiz abre `/unit-of-measure/edit?id=<id>` solo con `canEdit`. La papelera requiere `canDelete` y `canEdit`; si no se puede editar, la celda muestra `--`. El conmutador de estado también depende de `canEdit`.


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
        <td>Añadir unidad</td>
        <td>Añadir</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/unit-of-measure/add</code></td>
      </tr>
      <tr>
        <td>Editar unidad</td>
        <td>Editar (lápiz)</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/unit-of-measure/edit?id=&lt;id&gt;</code></td>
      </tr>
      <tr>
        <td>Cambiar estado</td>
        <td>Conmutador Estado</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/unit-of-measure/list</code></td>
      </tr>
      <tr>
        <td>Eliminar unidad</td>
        <td>Eliminar (papelera)</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/unit-of-measure/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/unit-of-measure/list</code></td>
      </tr>
  </tbody>
</table>
</div>




![Unidad de medida — tabla y acciones del listado](/img/screenshots/nomenclaturas/unit-of-measure-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/unit-of-measure/list` con sus columnas y acciones.*

## Formulario (alta y edición)

`UnitOfMeasureFormComponent` atiende `/unit-of-measure/add` y `/unit-of-measure/edit?id=<id>`, con el `id` por parámetro de consulta.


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
        <td>Marcado con asterisco; el formulario no renderiza mensajes de error junto al campo.</td>
      </tr>
      <tr>
        <td>Código</td>
        <td>Campo de texto</td>
        <td>Sí</td>
        <td>Marcado con asterisco; sin mensaje visible.</td>
      </tr>
      <tr>
        <td>Símbolo</td>
        <td>Campo de texto</td>
        <td>Sí</td>
        <td>Marcado con asterisco; sin mensaje visible.</td>
      </tr>
      <tr>
        <td>Tipo</td>
        <td>Selector</td>
        <td>Sí</td>
        <td>Opciones: Peso, Volumen, Unidad y Longitud.</td>
      </tr>
      <tr>
        <td>Factor de conversión</td>
        <td>Campo numérico</td>
        <td>No</td>
        <td>Paso 0.01.</td>
      </tr>
      <tr>
        <td>Activo</td>
        <td>Conmutador</td>
        <td>No</td>
        <td>Representa el estado de la unidad.</td>
      </tr>
  </tbody>
</table>
</div>


**Regresar** y **Guardar** en alta; **Actualizar** en edición. 

![Unidad de medida — formulario compartido](/img/screenshots/nomenclaturas/unit-of-measure-formulario.png)

*Captura tomada del backoffice Agrimpex: formulario de alta en `/management/nomenclatures/unit-of-measure/add`.*
