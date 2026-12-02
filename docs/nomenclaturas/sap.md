---
sidebar_position: 15
source_route: /management/nomenclatures/sap/list
source_component: SAPListComponent
status: vigente
---

# Estado de solicitud de importación

## Propósito

Gestiona el nomenclador estado de solicitud de importación del sistema.

## Acceso

- **Menú:** Nomenclaturas → Estado de solicitud de importación
- **Ruta directa:** `/management/nomenclatures/sap/list`
- **Componente:** `SAPListComponent`

> Las rutas `/management/nomenclatures/sap/add` y `/management/nomenclatures/sap/edit` comparten el formulario del nomenclador.

## Captura

![sap — captura real](/img/screenshots/nomenclaturas/sap.png)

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
        <td>Nombre del elemento de estado de solicitud de importación.</td>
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
        <td><code>/management/nomenclatures/sap/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/sap/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/sap/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/sap/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** tiene **Nombre**, campo de texto, y **Activo**, selector con las opciones **Todas**, **Activo** e **Inactivo**. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Estado de solicitud de importación — panel de filtros](/img/screenshots/nomenclaturas/sap-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/sap/list`.*

## Operaciones y estados

**Columnas visibles:** **Nombre**, **Activo** y **Acciones**.

**Añadir** abre el alta y el lápiz edita con `/sap/edit?id=<id>`; las rutas no llevan `canAdd`/`canEdit`, así que los botones son visibles para quien tenga acceso al módulo. La columna **Activo** funciona como conmutador. El componente posee un método `delete()`, pero no hay botón **Eliminar** en la plantilla.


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
        <td>Añadir estado</td>
        <td>Añadir</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/sap/add</code></td>
      </tr>
      <tr>
        <td>Editar estado</td>
        <td>Editar (lápiz)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/sap/edit?id=&lt;id&gt;</code></td>
      </tr>
      <tr>
        <td>Cambiar estado</td>
        <td>Conmutador Activo</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/sap/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/sap/list</code></td>
      </tr>
  </tbody>
</table>
</div>




![Estado de solicitud de importación — tabla y acciones del listado](/img/screenshots/nomenclaturas/sap-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/sap/list` con sus columnas y acciones.*

## Formulario (alta y edición)

`SAPFormComponent` se comparte entre `/sap/add` y `/sap/edit?id=<id>`; en edición toma el `id` del parámetro de consulta.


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
        <td><code>required</code> y patrón sin números: «Campo obligatorio.» o «No se permiten caracteres numéricos (0-9) en este campo.».</td>
      </tr>
      <tr>
        <td>Activo</td>
        <td>Conmutador</td>
        <td>No</td>
        <td>Determina si el estado está vigente.</td>
      </tr>
  </tbody>
</table>
</div>


**Regresar** y **Guardar**. 

![Estado de solicitud de importación — formulario compartido](/img/screenshots/nomenclaturas/sap-formulario.png)

*Captura tomada del backoffice Agrimpex: formulario de alta en `/management/nomenclatures/sap/add`.*
