---
sidebar_position: 9
source_route: /management/nomenclatures/state/list
source_component: StateListComponent
status: vigente
---

# Estado

## Propósito

Gestiona el nomenclador estado del sistema.

## Acceso

- **Menú:** Nomenclaturas → Estado
- **Ruta directa:** `/management/nomenclatures/state/list`
- **Componente:** `StateListComponent`

> Las rutas `/management/nomenclatures/state/add` y `/management/nomenclatures/state/edit` comparten el formulario del nomenclador.

## Captura

![estado — captura real](/img/screenshots/nomenclaturas/estado.png)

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
        <td>Nombre del elemento de estado.</td>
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
        <td><code>/management/nomenclatures/state/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/state/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/state/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/state/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** ofrece **Nombre**, campo de texto, y **Activo**, conmutador para separar estados vigentes de inactivos. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Estado — panel de filtros](/img/screenshots/nomenclaturas/estado-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/state/list`.*

## Operaciones y estados

**Columnas visibles:** **Nombre**, **País**, **Activo** y **Acciones**.

**Añadir** y la edición se comprueban con `canAdd`/`canEdit` sobre `Estado`; no hay botón **Eliminar** y la edición abre `/state/edit?id=<id>`. La regla especial del formulario se refleja en el listado: si Estados Unidos no figura entre los países disponibles, el componente muestra el panel «Error de configuración» con el texto «No se puede proceder: USA no está disponible en la lista de países. Contacte al administrador del sistema.».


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
        <td>Administrador</td>
        <td><code>/management/nomenclatures/state/add</code></td>
      </tr>
      <tr>
        <td>Editar estado</td>
        <td>Editar (lápiz)</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/state/edit?id=&lt;id&gt;</code></td>
      </tr>
      <tr>
        <td>Cambiar estado</td>
        <td>Conmutador Activo</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/state/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/state/list</code></td>
      </tr>
  </tbody>
</table>
</div>




![Estado — tabla y acciones del listado](/img/screenshots/nomenclaturas/estado-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/state/list` con sus columnas y acciones.*

## Formulario (alta y edición)

`StateFormComponent` atiende `/state/add` y `/state/edit?id=<id>`; el `id` viaja como parámetro de consulta.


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
        <td><code>required</code> y patrón sin números; mensajes «Campo obligatorio.» y «No se permiten caracteres numéricos (0-9) en este campo.».</td>
      </tr>
      <tr>
        <td>País</td>
        <td>Selector de países</td>
        <td>Sí</td>
        <td><code>required</code> → «Campo obligatorio.». Si USA está presente, el valor se fuerza a USA y el control queda deshabilitado.</td>
      </tr>
      <tr>
        <td>Activo</td>
        <td>Conmutador</td>
        <td>No</td>
        <td>Valor inicial <code>true</code>.</td>
      </tr>
  </tbody>
</table>
</div>


**Regresar** y **Guardar**; **Guardar** se deshabilita si no está USA o el formulario es inválido. El panel de error de configuración aparece antes de cualquier guardado cuando falta USA.

![Estado — formulario compartido](/img/screenshots/nomenclaturas/estado-formulario.png)

*Captura tomada del backoffice Agrimpex: formulario de alta en `/management/nomenclatures/state/add`.*
