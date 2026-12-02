---
sidebar_position: 28
source_route: /management/nomenclatures/download-address/list
source_component: DownloadAddressListComponent
status: vigente
---

# Dirección de descarga

## Propósito

Gestiona el nomenclador dirección de descarga del sistema.

## Acceso

- **Menú:** Nomenclaturas → Dirección de descarga
- **Ruta directa:** `/management/nomenclatures/download-address/list`
- **Componente:** `DownloadAddressListComponent`

> Las rutas `/management/nomenclatures/download-address/add` y `/management/nomenclatures/download-address/edit` comparten el formulario del nomenclador.

## Captura

![download-address — captura real](/img/screenshots/nomenclaturas/download-address.png)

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
        <td>Nombre del elemento de dirección de descarga.</td>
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
        <td><code>/management/nomenclatures/download-address/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/download-address/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/download-address/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/download-address/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** muestra **Licencia Sanitaria**, **Dirección** y **Actividad**, tres campos de texto que se combinan para estrechar el listado. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Dirección de descarga — panel de filtros](/img/screenshots/nomenclaturas/download-address-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/download-address/list`.*

## Operaciones y estados

**Columnas visibles:** **Licencia Sanitaria**, **Fecha de vencimiento**, **Dirección**, **Actividad**, **Estado** y **Acciones**; las fechas se muestran en formato `dd/MM/yyyy`..

**Añadir** está sujeto a `canAdd` sobre `DireccionDescarga`. El ojo abre una hoja de detalle con el botón **Salir**; el lápiz edita en `/download-address/edit?id=<id>`, el conmutador de **Estado** exige `canEdit` y la papelera `canDelete`.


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
        <td>Añadir dirección</td>
        <td>Añadir</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/download-address/add</code></td>
      </tr>
      <tr>
        <td>Consultar detalle</td>
        <td>Ver (ojo)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/download-address/list</code></td>
      </tr>
      <tr>
        <td>Editar dirección</td>
        <td>Editar (lápiz)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/download-address/edit?id=&lt;id&gt;</code></td>
      </tr>
      <tr>
        <td>Cambiar estado</td>
        <td>Conmutador Estado</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/download-address/list</code></td>
      </tr>
      <tr>
        <td>Eliminar dirección</td>
        <td>Eliminar (papelera)</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/download-address/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/download-address/list</code></td>
      </tr>
  </tbody>
</table>
</div>




![Dirección de descarga — tabla y acciones del listado](/img/screenshots/nomenclaturas/download-address-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/download-address/list` con sus columnas y acciones.*

## Formulario (alta y edición)

`DownloadAddressFormComponent` atiende `/download-address/add` y `/download-address/edit?id=<id>`, con el identificador en la consulta.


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
        <td>Licencia Sanitaria</td>
        <td>Campo de texto</td>
        <td>Sí</td>
        <td><code>required</code> y longitud máxima 50; «Campo obligatorio.».</td>
      </tr>
      <tr>
        <td>Fecha de vencimiento</td>
        <td>Selector de fecha</td>
        <td>Sí</td>
        <td><code>required</code> → «Campo obligatorio.».</td>
      </tr>
      <tr>
        <td>Dirección</td>
        <td>Área de texto</td>
        <td>Sí</td>
        <td><code>required</code> y longitud máxima 500.</td>
      </tr>
      <tr>
        <td>Actividad</td>
        <td>Área de texto</td>
        <td>Sí</td>
        <td><code>required</code> y longitud máxima 500.</td>
      </tr>
      <tr>
        <td>Clientes</td>
        <td>Selector múltiple</td>
        <td>No</td>
        <td>Placeholder «Seleccionar clientes...».</td>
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

![Dirección de descarga — formulario compartido](/img/screenshots/nomenclaturas/download-address-formulario.png)

*Captura tomada del backoffice Agrimpex: formulario de alta en `/management/nomenclatures/download-address/add`.*
