---
sidebar_position: 2
source_route: /management/nomenclatures/currency/list
source_component: CurrencyListComponent
status: vigente
---

# Moneda

## Propósito

Gestiona el nomenclador moneda del sistema.

## Acceso

- **Menú:** Nomenclaturas → Moneda
- **Ruta directa:** `/management/nomenclatures/currency/list`
- **Componente:** `CurrencyListComponent`

> Las rutas `/management/nomenclatures/currency/add` y `/management/nomenclatures/currency/edit` comparten el formulario del nomenclador.

## Captura

![moneda — captura real](/img/screenshots/nomenclaturas/moneda.png)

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
        <td>Nombre del elemento de moneda.</td>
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
        <td><code>/management/nomenclatures/currency/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/currency/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/currency/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/currency/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** ofrece solo **Nombre**, un cuadro de texto que estrecha la tabla a las monedas cuyo nombre coincide. El componente declara también un control `code` en el modelo de filtros, pero no lo renderiza: no hay campo visible para filtrar por código. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus. El indicador `resourceKey="moneda"` muestra si la moneda está sincronizada con Recomplus.

![Moneda — panel de filtros](/img/screenshots/nomenclaturas/moneda-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/currency/list`.*

## Operaciones y estados

**Columnas visibles:** **Nombre**, **Código**, **Sync** y **Acciones**.

Cada fila puede abrirse con el botón de detalle (icono de ojo), que despliega una hoja lateral con los datos de la moneda. **Añadir** y el lápiz de edición no tienen `canAdd`/`canEdit` en la plantilla: los ve cualquier usuario que pueda entrar al módulo. La edición abre `/currency/edit?id=<id>`, con el identificador en un parámetro de consulta.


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
        <td>Consultar detalle</td>
        <td>Ver (ojo)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/currency/list</code></td>
      </tr>
      <tr>
        <td>Añadir moneda</td>
        <td>Añadir</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/currency/add</code></td>
      </tr>
      <tr>
        <td>Editar moneda</td>
        <td>Editar (lápiz)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/currency/edit?id=&lt;id&gt;</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/currency/list</code></td>
      </tr>
  </tbody>
</table>
</div>


No hay botón **Eliminar** en la tabla, aunque el componente implementa el método `delete()`; desde la interfaz solo se pueden consultar, crear y editar monedas.

![Moneda — tabla y acciones del listado](/img/screenshots/nomenclaturas/moneda-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/currency/list` con sus columnas y acciones.*

## Formulario (alta y edición)

Las rutas `/currency/add` y `/currency/edit?id=<id>` comparten `CurrencyFormComponent`: en alta se muestra vacío y en edición se precarga el registro indicado por el parámetro `id`. La tarjeta se titula «Añadir Moneda» o «Editar Moneda».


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
        <td><code>required</code> → «Campo obligatorio.»; la rama de error <code>pattern</code> está en la plantilla pero el control no lleva ese validador.</td>
      </tr>
      <tr>
        <td>Código</td>
        <td>Campo de texto</td>
        <td>Sí</td>
        <td><code>required</code> → «Campo obligatorio.».</td>
      </tr>
  </tbody>
</table>
</div>


El botón **Regresar** vuelve al listado y **Guardar** envía el formulario. 

![Moneda — formulario compartido](/img/screenshots/nomenclaturas/moneda-formulario.png)

*Captura tomada del backoffice Agrimpex: formulario de alta en `/management/nomenclatures/currency/add`.*
