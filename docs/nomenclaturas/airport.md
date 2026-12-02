---
sidebar_position: 26
source_route: /management/nomenclatures/airport/list
source_component: AirportListComponent
status: vigente
---

# Aeropuerto

## Propósito

Gestiona el nomenclador aeropuerto del sistema.

## Acceso

- **Menú:** Nomenclaturas → Aeropuerto
- **Ruta directa:** `/management/nomenclatures/airport/list`
- **Componente:** `AirportListComponent`

> Las rutas `/management/nomenclatures/airport/add` y `/management/nomenclatures/airport/edit` comparten el formulario del nomenclador.

## Captura

![airport — captura real](/img/screenshots/nomenclaturas/airport.png)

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
        <td>Nombre del elemento de aeropuerto.</td>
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
        <td><code>/management/nomenclatures/airport/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/airport/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/airport/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/airport/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** reúne **Código**, **Nombre** y **Ciudad**, tres campos de texto; la búsqueda genérica se aplica sobre nombre, código y ciudad. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Aeropuerto — panel de filtros](/img/screenshots/nomenclaturas/airport-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/airport/list`.*

## Operaciones y estados

**Columnas visibles:** **Código**, **Nombre**, **Ciudad**, **País**, **Activo** y **Acciones**.

**Añadir** está sujeto a `canAdd` sobre `Aeropuerto`; el lápiz de edición no lleva control de rol y abre `/airport/edit?id=<id>`. El conmutador de **Activo** exige `canEdit`; no hay botón **Eliminar** en la tabla.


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
        <td>Añadir aeropuerto</td>
        <td>Añadir</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/airport/add</code></td>
      </tr>
      <tr>
        <td>Editar aeropuerto</td>
        <td>Editar (lápiz)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/airport/edit?id=&lt;id&gt;</code></td>
      </tr>
      <tr>
        <td>Cambiar estado</td>
        <td>Conmutador Activo</td>
        <td>Administrador; Especialista con permiso de actualización</td>
        <td><code>/management/nomenclatures/airport/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/airport/list</code></td>
      </tr>
  </tbody>
</table>
</div>




![Aeropuerto — tabla y acciones del listado](/img/screenshots/nomenclaturas/airport-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/airport/list` con sus columnas y acciones.*

## Formulario (alta y edición)

`AirportFormComponent` da servicio a `/airport/add` y `/airport/edit?id=<id>`; el identificador de edición se recibe por parámetro de consulta.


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
        <td><code>required</code> y longitud máxima 10; «Campo obligatorio.».</td>
      </tr>
      <tr>
        <td>Nombre</td>
        <td>Campo de texto</td>
        <td>Sí</td>
        <td><code>required</code> y longitud máxima 150; «Campo obligatorio.».</td>
      </tr>
      <tr>
        <td>País</td>
        <td>Selector de países</td>
        <td>Sí</td>
        <td><code>required</code> → «Campo obligatorio.».</td>
      </tr>
      <tr>
        <td>Ciudad</td>
        <td>Campo de texto</td>
        <td>No</td>
        <td>Sin validadores declarados.</td>
      </tr>
      <tr>
        <td>Activo</td>
        <td>Conmutador</td>
        <td>No</td>
        <td>Representa el estado del aeropuerto.</td>
      </tr>
  </tbody>
</table>
</div>


**Regresar** al listado; **Guardar** en alta y **Actualizar** en edición. 

![Aeropuerto — formulario compartido](/img/screenshots/nomenclaturas/airport-formulario.png)

*Captura tomada del backoffice Agrimpex: formulario de alta en `/management/nomenclatures/airport/add`.*
