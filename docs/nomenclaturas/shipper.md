---
sidebar_position: 24
source_route: /management/nomenclatures/shipper/list
source_component: ShipperListComponent
status: vigente
---

# Embarcador

## Propósito

Gestiona el nomenclador embarcador del sistema.

## Acceso

- **Menú:** Nomenclaturas → Embarcador
- **Ruta directa:** `/management/nomenclatures/shipper/list`
- **Componente:** `ShipperListComponent`

> Las rutas `/management/nomenclatures/shipper/add` y `/management/nomenclatures/shipper/edit` comparten el formulario del nomenclador.

## Captura

![shipper — captura real](/img/screenshots/nomenclaturas/shipper.png)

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
        <td>Nombre del elemento de embarcador.</td>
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
        <td><code>/management/nomenclatures/shipper/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/shipper/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/shipper/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/shipper/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** tiene **NIT** y **Nombre**, dos campos de texto; no hay indicador de sincronización en la barra. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Embarcador — panel de filtros](/img/screenshots/nomenclaturas/shipper-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/shipper/list`.*

## Operaciones y estados

**Columnas visibles:** **NIT**, **Nombre**, **País**, **Contacto**, **Teléfono** y **Acciones** (las filas incluyen una celda final con lápiz y papelera).

**Añadir**, editar y eliminar están sujetos a `canAdd`, `canEdit` y `canDelete` sobre `Embarcador`; el conmutador cambia el estado y la edición usa `/shipper/edit?id=<id>`.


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
        <td>Añadir embarcador</td>
        <td>Añadir</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/shipper/add</code></td>
      </tr>
      <tr>
        <td>Editar embarcador</td>
        <td>Editar (lápiz)</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/shipper/edit?id=&lt;id&gt;</code></td>
      </tr>
      <tr>
        <td>Eliminar embarcador</td>
        <td>Eliminar (papelera)</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/shipper/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/shipper/list</code></td>
      </tr>
  </tbody>
</table>
</div>




![Embarcador — tabla y acciones del listado](/img/screenshots/nomenclaturas/shipper-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/shipper/list` con sus columnas y acciones.*

## Formulario (alta y edición)

`ShipperFormComponent` atiende `/shipper/add` y `/shipper/edit?id=<id>`; el selector de países se rellena con las opciones cargadas al iniciar.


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
        <td>NIT</td>
        <td>Campo de texto</td>
        <td>Sí</td>
        <td><code>required</code> → «Campo obligatorio.».</td>
      </tr>
      <tr>
        <td>Nombre</td>
        <td>Campo de texto</td>
        <td>Sí</td>
        <td><code>required</code> y longitud máxima 200.</td>
      </tr>
      <tr>
        <td>País</td>
        <td>Selector de países</td>
        <td>No</td>
        <td>Opciones cargadas al inicializar; placeholder «Seleccionar opción».</td>
      </tr>
      <tr>
        <td>Contacto</td>
        <td>Campo de texto</td>
        <td>No</td>
        <td>Sin validadores declarados.</td>
      </tr>
      <tr>
        <td>Teléfono</td>
        <td>Campo de texto</td>
        <td>No</td>
        <td>Sin validadores declarados.</td>
      </tr>
      <tr>
        <td>Email</td>
        <td>Campo de texto</td>
        <td>No</td>
        <td>Sin validadores declarados.</td>
      </tr>
      <tr>
        <td>Activo</td>
        <td>Conmutador</td>
        <td>No</td>
        <td>Representa el estado del embarcador.</td>
      </tr>
  </tbody>
</table>
</div>


**Regresar** y **Guardar**. 

![Embarcador — formulario compartido](/img/screenshots/nomenclaturas/shipper-formulario.png)

*Captura tomada del backoffice Agrimpex: formulario de alta en `/management/nomenclatures/shipper/add`.*
