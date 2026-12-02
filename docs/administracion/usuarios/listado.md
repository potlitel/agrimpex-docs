---
sidebar_position: 2
source_route: /management/user/list
source_component: UserListComponent
status: vigente
---

# Listado de usuarios

## Propósito

Consulta, filtra y administra las cuentas de usuario del sistema.

## Acceso

- **Menú:** Administración → Listado de usuarios
- **Ruta directa:** `/management/user/list`
- **Componente:** `UserListComponent`

## Captura

![listado — captura real](/img/screenshots/administracion/usuarios/listado.png)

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
        <td>Nombre del usuario.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Usuario</td>
        <td>Nombre de usuario.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Email</td>
        <td>Correo electrónico.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Activo</td>
        <td>Estado de la cuenta.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Rol</td>
        <td>Rol asignado.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Grupos</td>
        <td>Grupos asociados.</td>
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
        <td>Administrador</td>
        <td><code>/management/user/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador</td>
        <td><code>/management/user/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/user/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/user/list</code></td>
      </tr>
  </tbody>
</table>
</div>



## Filtros del listado

El botón **Filtrar** de la barra de herramientas abre un panel lateral (`ui-table-filter-sheet`) con cuatro criterios. Los cambios se aplican de forma reactiva tras 650 ms de inactividad y se descartan los valores vacíos antes de enviarlos a la tabla. El rango de fechas solo se aplica cuando se han elegido las dos fechas; si falta alguna, se ignora.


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
        <td>Género</td>
        <td>Selector (<code>ui-select</code>, control <code>gender</code>)</td>
        <td>Los valores de <code>AVAILABLE_GENDERS</code>; placeholder «Seleccionar».</td>
        <td>Muestra solo las cuentas del género elegido.</td>
      </tr>
      <tr>
        <td>Rol</td>
        <td>Selector (<code>ui-select</code>, control <code>groups_roles</code>)</td>
        <td>Los roles disponibles en el sistema (<code>AVAILABLE_ROLES</code>); placeholder «Seleccionar».</td>
        <td>Reduce la tabla a los usuarios con ese rol.</td>
      </tr>
      <tr>
        <td>Último acceso</td>
        <td>Campo de texto con selector de rango (<code>mwlFlatpickr</code>, <code>mode="range"</code>)</td>
        <td>Dos fechas, desde y hasta.</td>
        <td>Envía <code>after</code> con el inicio del día elegido y <code>before</code> con el final del día elegido, de modo que incluye jornadas completas.</td>
      </tr>
      <tr>
        <td>Activo</td>
        <td>Interruptor (<code>hlm-switch</code>, control <code>enabled</code>)</td>
        <td>Sin valor, activo o inactivo.</td>
        <td>Filtra por estado de la cuenta; sin marcar no restringe los resultados.</td>
      </tr>
  </tbody>
</table>
</div>


Además del panel, el campo **Buscar** de la tabla realiza una búsqueda rápida sobre correo electrónico y nombre completo (`email`, `fullName`). El pie del panel ofrece **Limpiar**, habilitado solo cuando hay filtros activos: restablece los cuatro criterios y la ordenación de las columnas.

![Usuarios — panel de filtros abierto sobre el listado](/img/screenshots/administracion/usuarios/listado-filtros.png)

*Captura tomada del backoffice Agrimpex con el panel «Filtrar» abierto.*


## Operaciones y estados

Las filas muestran Nombre, Email, Rol, Área, Último acceso, Activo y la columna de acciones alineada a la derecha; el correo es un enlace `mailto:` y el estado se manipula con un interruptor. La tabla pagina los resultados y permite ordenar por nombre, email y estado.


<div class="table-wrapper">
<table>
  <caption>Operaciones y estados</caption>
  <thead>
    <tr>
      <th scope="col">Operación</th>
      <th scope="col">Botón</th>
      <th scope="col">Rol</th>
      <th scope="col">Ruta o condición</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Alta</td>
        <td><strong>Añadir</strong>, en la barra de herramientas</td>
        <td>Administrador</td>
        <td><code>/management/user/add</code></td>
      </tr>
      <tr>
        <td>Edición</td>
        <td>Icono lápiz de la fila</td>
        <td>Administrador</td>
        <td><code>/management/user/edit/?id=&lt;id&gt;</code>; el <code>id</code> se envía como parámetro de consulta.</td>
      </tr>
      <tr>
        <td>Envío de correo</td>
        <td>Enlace sobre la dirección de la columna Email</td>
        <td>Administrador</td>
        <td>Abre el cliente de correo con <code>mailto:</code>; no navega dentro del backoffice.</td>
      </tr>
      <tr>
        <td>Activación y desactivación</td>
        <td>Interruptor de la columna Activo</td>
        <td>Administrador</td>
        <td><code>toggleUser</code> → <code>toggleState(id, valor)</code>; si la API falla, el interruptor vuelve a su estado anterior y se muestra un aviso de error.</td>
      </tr>
      <tr>
        <td>Eliminación</td>
        <td>—</td>
        <td>—</td>
        <td>El componente conserva <code>deleteUser()</code> con confirmación, pero el botón de papelera está comentado en la plantilla: no hay eliminación visible desde este listado.</td>
      </tr>
  </tbody>
</table>
</div>


El interruptor está deshabilitado para la propia cuenta (`authIsCurrentUserId` sobre el IRI) y para cualquier usuario con `ROLE_ADMIN` (`isAdminUser`), de modo que un administrador no puede desactivarse a sí mismo ni desactivar a otro administrador desde la tabla. El guard de la rama `user` (`AccessGuardCanMatchFn`) restringe el segmento a `ROLE_ADMIN`, por lo que, aunque el inventario declara también otros roles para **Añadir** y **Eliminar**, en la aplicación solo un administrador alcanza estas pantallas.

![Usuarios — tabla del listado con la columna de acciones a la vista](/img/screenshots/administracion/usuarios/listado-operaciones.png)

*Captura tomada del backoffice Agrimpex con la columna de acciones visible.*
