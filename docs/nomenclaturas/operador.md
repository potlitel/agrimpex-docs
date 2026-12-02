---
sidebar_position: 11
source_route: /management/nomenclatures/operator/list
source_component: OperatorListComponent
status: vigente
---

# Operador

## Propósito

Gestiona el nomenclador operador del sistema.

## Acceso

- **Menú:** Nomenclaturas → Operador
- **Ruta directa:** `/management/nomenclatures/operator/list`
- **Componente:** `OperatorListComponent`

> Las rutas `/management/nomenclatures/operator/add` y `/management/nomenclatures/operator/edit` comparten el formulario del nomenclador.

## Captura

![operador — captura real](/img/screenshots/nomenclaturas/operador.png)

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
        <td>Nombre del elemento de operador.</td>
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
        <td><code>/management/nomenclatures/operator/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/operator/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/operator/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/operator/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** tiene siete controles: **Nombre** (texto), **Trámites documentarios**, **Emisión del BL (Bill of Lading)**, **Demora en devolución Contenedor seco**, **Demora en devolución contenedor refrigerado**, **Días libres contenedor seco** y **Días libres contenedor refrigerado** (los seis últimos, campos numéricos). No hay filtro por estado. El indicador `resourceKey="transporte"` resume la sincronización con Recomplus. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Operador — panel de filtros](/img/screenshots/nomenclaturas/operador-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/operator/list`.*

## Operaciones y estados

**Columnas visibles:** **Nombre**, **Moneda**, **Trámites documentarios**, **Emisión del BL (Bill of Lading)**, **Demora en devolución Contenedor seco**, **Demora en devolución contenedor refrigerado**, **Días libres contenedor seco**, **Días libres contenedor refrigerado**, **Estado**, **Sync** y **Acciones**.

La tabla es más ancha que la zona visible y se desplaza horizontalmente para alcanzar **Acciones**. **Añadir** y el lápiz se muestran según `canAdd`/`canEdit` sobre `Operador`; la edición abre `/operator/edit?id=<id>`. Las rutas de alta y edición llevan `canDeactivate`, que avisa de los cambios sin guardar. No hay botón **Eliminar**.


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
        <td>Añadir operador</td>
        <td>Añadir</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/operator/add</code></td>
      </tr>
      <tr>
        <td>Editar operador</td>
        <td>Editar (lápiz)</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/operator/edit?id=&lt;id&gt;</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/operator/list</code></td>
      </tr>
  </tbody>
</table>
</div>




![Operador — tabla y acciones del listado](/img/screenshots/nomenclaturas/operador-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/operator/list` con sus columnas y acciones.*

## Formulario (alta y edición)

`OperatorFormComponent` se comparte entre `/operator/add` y `/operator/edit?id=<id>` y reúne nueve campos. El guardián `canDeactivate` conserva el borrador y pregunta si se descartan los cambios al salir.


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
        <td><code>required</code> → «Campo obligatorio.»; el bloque de error comprueba por error la clave <code>currency</code>.</td>
      </tr>
      <tr>
        <td>Moneda</td>
        <td>Selector de monedas</td>
        <td>Sí</td>
        <td><code>required</code> → «Campo obligatorio.».</td>
      </tr>
      <tr>
        <td>Trámites documentarios</td>
        <td>Campo numérico</td>
        <td>Sí</td>
        <td><code>required</code>, mínimo 0.01, patrón con hasta dos decimales; «Ingrese un número válido con hasta 2 decimales».</td>
      </tr>
      <tr>
        <td>Emisión del BL (Bill of Lading)</td>
        <td>Campo numérico</td>
        <td>Sí</td>
        <td>Mismas reglas que Trámites documentarios.</td>
      </tr>
      <tr>
        <td>Demora en devolución Contenedor seco</td>
        <td>Campo numérico</td>
        <td>Sí</td>
        <td><code>required</code>, mínimo 0.01 y hasta dos decimales.</td>
      </tr>
      <tr>
        <td>Demora en devolución contenedor refrigerado</td>
        <td>Campo numérico</td>
        <td>Sí</td>
        <td><code>required</code>, mínimo 0.01 y hasta dos decimales.</td>
      </tr>
      <tr>
        <td>Días libres contenedor seco</td>
        <td>Campo numérico</td>
        <td>Sí</td>
        <td><code>required</code>, mínimo 1, solo enteros; «Ingrese un número entero válido».</td>
      </tr>
      <tr>
        <td>Días libres contenedor refrigerado</td>
        <td>Campo numérico</td>
        <td>Sí</td>
        <td><code>required</code>, mínimo 1, solo enteros.</td>
      </tr>
      <tr>
        <td>Activo</td>
        <td>Conmutador</td>
        <td>No</td>
        <td>Representa el estado del operador.</td>
      </tr>
  </tbody>
</table>
</div>


**Regresar** y **Guardar**. Si hay cambios sin guardar aparece el diálogo «Estado previo» / «Cambios sin guardar».

![Operador — formulario compartido](/img/screenshots/nomenclaturas/operador-formulario.png)

*Captura tomada del backoffice Agrimpex: formulario de alta en `/management/nomenclatures/operator/add`.*
