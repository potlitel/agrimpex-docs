---
sidebar_position: 3
source_route: /security/trace/list
source_component: TraceListComponent
status: vigente
---

# Listado de trazabilidad

## Propósito

Consulta los eventos de trazabilidad registrados en el sistema.

## Acceso

- **Menú:** Seguridad → Listado de trazabilidad
- **Ruta directa:** `/security/trace/list`
- **Componente:** `TraceListComponent`

## Captura

![listado — captura real](/img/screenshots/seguridad/trazabilidad/listado.png)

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
        <td>Contenedor</td>
        <td>Identificador del contenedor.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>No. BL</td>
        <td>Conocimiento de embarque.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Estado</td>
        <td>Estado del evento.</td>
        <td>No</td>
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
        <td><code>/security/trace/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/security/trace/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El botón **Filtrar** de la barra de herramientas abre un panel lateral (`ui-table-filter-sheet`) con ocho criterios declarados en `formFilter`. Los cambios se aplican de forma reactiva tras 650 ms de inactividad, se descartan los valores vacíos y el botón **Limpiar** restablece los criterios y la ordenación.


<div class="table-wrapper">
<table>
  <caption>Filtros del listado</caption>
  <thead>
    <tr>
      <th scope="col">Filtro</th>
      <th scope="col">Control</th>
      <th scope="col">Valores admitidos</th>
      <th scope="col">Efecto</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Usuario</td>
        <td>Campo de texto (<code>userIdentifier</code>)</td>
        <td>Texto libre; coincide con el identificador de usuario.</td>
        <td>Reduce la tabla a las trazas de ese usuario; es también el campo de búsqueda rápida (<code>USER_IDENTIFIER</code>).</td>
      </tr>
      <tr>
        <td>Rol</td>
        <td>Selector (<code>ui-select</code>, control <code>userRole</code>)</td>
        <td>Los roles disponibles (<code>AVAILABLE_ROLES</code>); placeholder «Seleccionar».</td>
        <td>Muestra solo los eventos realizados con el rol elegido.</td>
      </tr>
      <tr>
        <td>Fecha de Creación</td>
        <td>Campo de texto con selector de rango (<code>mwlFlatpickr</code>, <code>mode="range"</code>)</td>
        <td>Dos fechas, desde y hasta; placeholder «Seleccionar».</td>
        <td>Envía <code>after</code> con el inicio del día elegido y <code>before</code> con el final del día elegido. Si falta alguna fecha, el rango se ignora.</td>
      </tr>
      <tr>
        <td>Modulo</td>
        <td>Selector (<code>ui-select</code>, control <code>module</code>) precedido de un campo <strong>Buscar</strong> que filtra las opciones</td>
        <td><code>AVAILABLE_MODULES</code> más los módulos que lleguen por parámetro de URL.</td>
        <td>Limita los eventos al módulo seleccionado; el campo de búsqueda solo filtra la lista de opciones.</td>
      </tr>
      <tr>
        <td>Acción</td>
        <td>Selector (<code>ui-select</code>, control <code>action</code>)</td>
        <td><code>CREATE</code>, <code>UPDATE</code> y <code>DELETE</code>.</td>
        <td>Muestra únicamente las trazas con esa acción.</td>
      </tr>
      <tr>
        <td>Entidad</td>
        <td>Campo de texto (<code>entityClass</code>), ejemplo <code>App\Entity\Client</code></td>
        <td>Nombre de clase, completo o abreviado.</td>
        <td>Se normaliza al nombre corto tras la última <code>\\</code> porque el backend aplica <code>LIKE</code> sobre <code>entityClass</code>.</td>
      </tr>
      <tr>
        <td>ID Entidad</td>
        <td>Campo de texto (<code>entityId</code>)</td>
        <td>Identificador de la entidad auditada.</td>
        <td>Aísla los eventos de un registro concreto.</td>
      </tr>
      <tr>
        <td>ID Correlación</td>
        <td>Campo de texto (<code>correlationId</code>)</td>
        <td>Identificador de correlación de la traza.</td>
        <td>Permite localizar la traza asociada a una notificación; se precarga desde el parámetro <code>traceId</code> de la URL.</td>
      </tr>
  </tbody>
</table>
</div>


Además del panel, la tabla muestra las columnas Usuario, Rol, Fecha de Creación, Modulo, Acción, Entidad, ID Entidad y Cambios, y ofrece un campo **Buscar** para localizar registros por identificador de usuario. Las columnas y los filtros son de solo lectura: no hay altas, ediciones ni borrados desde este listado.

![Listado de trazabilidad — panel de filtros abierto en el backoffice Agrimpex](/img/screenshots/seguridad/trazabilidad/listado-filtros.png)

*Captura tomada del backoffice Agrimpex con el panel «Filtrar» abierto.*

## Operaciones y estados

Solo están disponibles las operaciones de consulta, para **Administrador o Especialista**:


<div class="table-wrapper">
<table>
  <caption>Operaciones y estados</caption>
  <thead>
    <tr>
      <th scope="col">Operación</th>
      <th scope="col">Control</th>
      <th scope="col">Condición y efecto</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Búsqueda rápida</td>
        <td>Campo <strong>Buscar</strong> de la tabla</td>
        <td>Filtra sobre <code>USER_IDENTIFIER</code>, el único campo declarado como searchable por el repositorio de trazas. Se combina con los filtros del panel.</td>
      </tr>
      <tr>
        <td>Recarga</td>
        <td>Botón <strong>Recargar</strong></td>
        <td>Vuelve a consultar el listado con el filtro y la ordenación vigentes.</td>
      </tr>
      <tr>
        <td>Diferencias</td>
        <td>Botón <strong>1 cambio</strong> / <strong>N cambios</strong> de la columna <strong>Cambios</strong></td>
        <td>Se muestra solo cuando la traza tiene <code>oldValues</code> o <code>newValues</code>; si no hay cambios, la celda muestra «-». Abre el diálogo de comparación.</td>
      </tr>
  </tbody>
</table>
</div>


El diálogo de diferencias presenta una tabla **Campo | Antes | Después** construida desde los valores antiguos y nuevos de la traza. Los campos que ya no existen se marcan como «eliminado»; los valores que son referencias a entidades se resuelven a etiquetas legibles cuando el catálogo está disponible. El pie del diálogo muestra usuario, rol, acción, fecha, IP e ID de correlación. Se cierra con el botón **X** de la cabecera.

No hay operaciones de escritura: el componente no ofrece altas, ediciones, borrados ni cambios de estado, y las acciones de la tabla se limitan a consultar el evento y sus diferencias.

![Listado de trazabilidad — columna de cambios y acciones en el backoffice Agrimpex](/img/screenshots/seguridad/trazabilidad/listado-operaciones.png)

*Captura tomada del backoffice Agrimpex con la columna «Cambios» visible al desplazar la tabla.*
