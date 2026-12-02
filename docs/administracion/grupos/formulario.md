---
sidebar_position: 5
source_route: /management/group/add
source_component: GroupFormComponent
status: vigente
---

# Formulario de grupos

## Propósito

Crea un grupo nuevo o edita uno existente con el mismo formulario.

## Acceso

- **Menú:** Administración → Formulario de grupos
- **Ruta directa:** `/management/group/add`
- **Componente:** `GroupFormComponent`

> Las rutas `add` y `edit/:id` comparten `GroupFormComponent`.

## Captura

![formulario — captura real](/img/screenshots/administracion/grupos/formulario.png)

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
        <td>Dato del formulario.</td>
        <td>Sí</td>
      </tr>
      <tr>
        <td>Activo</td>
        <td>Dato del formulario.</td>
        <td>Sí</td>
      </tr>
      <tr>
        <td>Roles</td>
        <td>Dato del formulario.</td>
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
        <td>Crear</td>
        <td>Añadir</td>
        <td>Administrador</td>
        <td><code>/management/group/add</code></td>
      </tr>
      <tr>
        <td>Editar</td>
        <td>Editar</td>
        <td>Administrador</td>
        <td><code>/management/group/edit/:id</code></td>
      </tr>
      <tr>
        <td>Guardar</td>
        <td>Guardar</td>
        <td>Administrador</td>
        <td><code>Formulario actual</code></td>
      </tr>
      <tr>
        <td>Cancelar</td>
        <td>Cancelar</td>
        <td>Administrador</td>
        <td><code>Listado del módulo</code></td>
      </tr>
  </tbody>
</table>
</div>



## Formulario (alta y edición)

Las rutas `/management/group/add` y `/management/group/edit/:id` comparten `GroupFormComponent`: en alta se abre vacío y en edición se precarga el grupo indicado por el segmento de ruta, que se convierte a IRI antes de consultarse. El grupo por defecto queda excluido de la edición porque el listado oculta su botón de lápiz, de modo que no se puede llegar a `edit/:id` para él.


<div class="table-wrapper">
<table>
  <caption>Formulario (alta y edición)</caption>
  <thead>
    <tr>
      <th scope="col">Campo</th>
      <th scope="col">Control</th>
      <th scope="col">Obligatorio</th>
      <th scope="col">Observaciones</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Nombre (<code>name</code>)</td>
        <td>Texto (<code>hlmInput</code>)</td>
        <td>Sí</td>
        <td>Marcado con asterisco y validador <code>required</code>; muestra los errores devueltos por la API.</td>
      </tr>
      <tr>
        <td>Activo (<code>active</code>)</td>
        <td>Interruptor (<code>hlm-switch</code>)</td>
        <td>No</td>
        <td>Valor inicial <code>true</code>. En el listado, el grupo por defecto tiene este interruptor deshabilitado.</td>
      </tr>
      <tr>
        <td>Roles (<code>roles</code>)</td>
        <td>Selector múltiple <code>ng-select</code></td>
        <td>Sí</td>
        <td>Marcado con asterisco. Las opciones son los roles disponibles en el sistema (<code>AVAILABLE_ROLES</code>: usuario, administrador, especialista, consultor, gerente de comercio exterior, especialista principal, calidad y logístico); cada opción muestra su nombre traducido. Placeholder «Seleccionar».</td>
      </tr>
  </tbody>
</table>
</div>


La descripción de la tarjeta cambia según la acción: «Ingrese la información requerida para crear un nuevo grupo.» en alta y «Actualice los permisos del grupo seleccionado.» en edición. El pie ofrece **Regresar**, que vuelve a `/management/group`, y **Guardar**; tras guardar se muestra «Operación completada correctamente» y se regresa al listado, mientras que un fallo de validación o de la mutación produce un aviso de error.

![Grupos — formulario compartido por las rutas add y edit/:id](/img/screenshots/administracion/grupos/formulario-formulario-general.png)

*Captura tomada del backoffice Agrimpex en `/management/group/add`.*
