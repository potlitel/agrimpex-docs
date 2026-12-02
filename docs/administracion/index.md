---
sidebar_position: 1
source_route: /management/group
source_component: GroupManagementPage
status: vigente
---

# Administración

## Propósito

Punto de entrada a la gestión de usuarios, grupos y herramientas de apoyo.

## Acceso

- **Menú:** Administración → Administración
- **Ruta directa:** `/management/group`
- **Componente:** `GroupManagementPage`

## Captura

![index — captura real](/img/screenshots/administracion/index.png)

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
        <td>Nombre</td>
        <td>Nombre del recurso.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Activo</td>
        <td>Estado del recurso.</td>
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
        <td>Ir a usuarios</td>
        <td>Buscar</td>
        <td>Administrador</td>
        <td><code>/management/user/list</code></td>
      </tr>
      <tr>
        <td>Ir a grupos</td>
        <td>Buscar</td>
        <td>Administrador</td>
        <td><code>/management/group/list</code></td>
      </tr>
      <tr>
        <td>Ir al asistente</td>
        <td>Acceder</td>
        <td>Todo usuario autenticado</td>
        <td><code>/ai-assistant</code></td>
      </tr>
  </tbody>
</table>
</div>



## Mapa del módulo

`GroupManagementPage` y `UserManagementPage` son contenedores con un único `router-outlet`: no tienen controles propios. El enrutador monta bajo `/management` las ramas `group` y `user`, mientras que `/ai-assistant` es una rama independiente. La ruta vacía y la ruta comodín de cada contenedor redirigen a `list`: en particular, al abrir `/management/group` se muestra el listado de grupos en `/management/group/list`.


<div class="table-wrapper">
<table>
  <caption>Mapa del módulo</caption>
  <thead>
    <tr>
      <th scope="col">Destino</th>
      <th scope="col">Ruta</th>
      <th scope="col">Rol</th>
      <th scope="col">Contenido</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Inicio de Administración</td>
        <td><code>/management/group</code> → <code>/management/group/list</code></td>
        <td>Administrador</td>
        <td>Contenedor de grupos; la ruta vacía redirige al listado.</td>
      </tr>
      <tr>
        <td>Listado de usuarios</td>
        <td><code>/management/user/list</code></td>
        <td>Administrador</td>
        <td>Tabla de cuentas con búsqueda, panel <strong>Filtrar</strong> y acciones por fila.</td>
      </tr>
      <tr>
        <td>Formulario de usuarios</td>
        <td><code>/management/user/add</code> y <code>/management/user/edit?id=&lt;id&gt;</code></td>
        <td>Administrador</td>
        <td>Alta y edición comparten <code>UserFormComponent</code>; el identificador viaja por parámetro de consulta.</td>
      </tr>
      <tr>
        <td>Listado de grupos</td>
        <td><code>/management/group/list</code></td>
        <td>Administrador</td>
        <td>Tabla de grupos con búsqueda, recarga y acciones por fila.</td>
      </tr>
      <tr>
        <td>Formulario de grupos</td>
        <td><code>/management/group/add</code> y <code>/management/group/edit/:id</code></td>
        <td>Administrador</td>
        <td>Alta y edición comparten <code>GroupFormComponent</code>; el identificador viaja por segmento de ruta.</td>
      </tr>
      <tr>
        <td>Asistente IA</td>
        <td><code>/ai-assistant</code></td>
        <td>Todo usuario autenticado</td>
        <td>Panel de chat con sugerencias, consultas e historial.</td>
      </tr>
  </tbody>
</table>
</div>


El guard `AccessGuardCanMatchFn` restringe los segmentos raíz `group` y `user` a `ROLE_ADMIN`; la rama `ai-assistant` no declara guard de rol y está disponible para cualquier usuario con sesión válida. Las rutas `add` y `edit` de usuarios también registran `AccessGuardCanDeactivateFn`, que avisa si hay cambios sin guardar.

![Administración — listado de usuarios del mapa del módulo](/img/screenshots/administracion/index-mapa-usuarios.png)

*Captura tomada del backoffice Agrimpex: destino `/management/user/list`.*

![Administración — listado de grupos del mapa del módulo](/img/screenshots/administracion/index-mapa-grupos.png)

*Captura tomada del backoffice Agrimpex: `/management/group` redirige a `/management/group/list`.*

![Administración — asistente IA del mapa del módulo](/img/screenshots/administracion/index-mapa-asistente.png)

*Captura tomada del backoffice Agrimpex: destino `/ai-assistant`.*
