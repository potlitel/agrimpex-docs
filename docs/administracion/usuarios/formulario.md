---
sidebar_position: 3
source_route: /management/user/add
source_component: UserFormComponent
status: vigente
---

# Formulario de usuarios

## Propósito

Crea un usuario nuevo o modifica los datos de uno existente con el mismo formulario.

## Acceso

- **Menú:** Administración → Formulario de usuarios
- **Ruta directa:** `/management/user/add`
- **Componente:** `UserFormComponent`

> Las rutas `add` y `edit` comparten `UserFormComponent`; la edición precarga el usuario seleccionado.

## Captura

![formulario — captura real](/img/screenshots/administracion/usuarios/formulario.png)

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
        <td>Usuario</td>
        <td>Dato del formulario.</td>
        <td>Sí</td>
      </tr>
      <tr>
        <td>Email</td>
        <td>Dato del formulario.</td>
        <td>Sí</td>
      </tr>
      <tr>
        <td>Género</td>
        <td>Dato del formulario.</td>
        <td>Sí</td>
      </tr>
      <tr>
        <td>Activo</td>
        <td>Dato del formulario.</td>
        <td>Sí</td>
      </tr>
      <tr>
        <td>Apellido</td>
        <td>Dato del formulario.</td>
        <td>Sí</td>
      </tr>
      <tr>
        <td>Contraseña</td>
        <td>Dato del formulario.</td>
        <td>Sí</td>
      </tr>
      <tr>
        <td>Teléfono</td>
        <td>Dato del formulario.</td>
        <td>Sí</td>
      </tr>
      <tr>
        <td>Rol</td>
        <td>Dato del formulario.</td>
        <td>Sí</td>
      </tr>
      <tr>
        <td>Dni</td>
        <td>Dato del formulario.</td>
        <td>Sí</td>
      </tr>
      <tr>
        <td>Grupos</td>
        <td>Dato del formulario.</td>
        <td>Sí</td>
      </tr>
      <tr>
        <td>Fecha de nacimiento</td>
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
        <td><code>/management/user/add</code></td>
      </tr>
      <tr>
        <td>Editar</td>
        <td>Editar</td>
        <td>Administrador</td>
        <td><code>/management/user/edit</code></td>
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

Las rutas `/management/user/add` y `/management/user/edit?id=<id>` comparten `UserFormComponent`. La tabla anterior resume los campos del inventario; la siguiente detalla los controles y validadores declarados en el componente. En alta se abre vacío y se genera automáticamente una contraseña aleatoria de 12 caracteres; en edición se precarga el usuario del parámetro de consulta, se retira el control de contraseña y se deshabilita **Activo** cuando se edita la propia cuenta. Los cambios sin guardar se conservan en `FormStateManager` durante 10 minutos y, al abandonar la ruta, se pregunta si se descartan.


<div class="table-wrapper">
<table>
  <caption>Formulario (alta y edición)</caption>
  <thead>
    <tr>
      <th scope="col">Campo</th>
      <th scope="col">Control</th>
      <th scope="col">Obligatorio</th>
      <th scope="col">Validaciones y observaciones</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Nombre (<code>name</code>)</td>
        <td>Texto</td>
        <td>Sí</td>
        <td><code>required</code>; muestra el error de la API si vuelve uno asociado al campo.</td>
      </tr>
      <tr>
        <td>Apellido (<code>lastname</code>)</td>
        <td>Texto</td>
        <td>Sí</td>
        <td><code>required</code>; igualmente muestra errores de la API.</td>
      </tr>
      <tr>
        <td>Email (<code>email</code>)</td>
        <td>Texto tipo <code>email</code></td>
        <td>Sí</td>
        <td><code>required</code> y formato de correo, validados al perder el foco (<code>updateOn: 'blur'</code>). La unicidad se comprueba de forma asíncrona con 500 ms de retardo: mientras está pendiente aparece «🔍 Verificando unicidad...» y, si ya existe, «⚠️ Este email ya está registrado en el sistema.».</td>
      </tr>
      <tr>
        <td>Dni (<code>dni</code>)</td>
        <td>Texto de hasta 11 caracteres</td>
        <td>Sí</td>
        <td><code>required</code> y validación del carné de identidad (<code>ciLength</code>, <code>ciInvalid</code>, <code>ciNumeric</code>); el campo acepta solo dígitos. La unicidad también es asíncrona: «🔍 Verificando unicidad...» / «⚠️ Este DNI ya está registrado en el sistema.».</td>
      </tr>
      <tr>
        <td>Teléfono (<code>mobile</code>)</td>
        <td>Texto</td>
        <td>No</td>
        <td>Sin validador <code>required</code> en el control; puede mostrar errores devueltos por la API.</td>
      </tr>
      <tr>
        <td>Género (<code>gender</code>)</td>
        <td>Selector <code>ng-select</code></td>
        <td>No</td>
        <td>Opciones de <code>AVAILABLE_GENDERS</code>, placeholder «Seleccionar». El servicio del CI lo completa y lo bloquea automáticamente cuando el carné es válido; también se deshabilita al editar una instancia de paciente.</td>
      </tr>
      <tr>
        <td>Cargo (<code>cargo</code>)</td>
        <td>Selector <code>ng-select</code></td>
        <td>No</td>
        <td>Lista de la consulta <code>GetCargos</code>, con <code>name</code> como etiqueta y <code>id</code> como valor.</td>
      </tr>
      <tr>
        <td>Área (<code>area</code>)</td>
        <td>Selector <code>ng-select</code></td>
        <td>No</td>
        <td>Lista de la consulta <code>GetAreas</code>, con el mismo formato que Cargo.</td>
      </tr>
      <tr>
        <td>Grupos (<code>groups</code>)</td>
        <td>Selector múltiple <code>ng-select</code></td>
        <td>Sí</td>
        <td>Lista de grupos disponibles, <code>required</code>, con <code>name</code> como etiqueta y <code>id</code> como valor.</td>
      </tr>
      <tr>
        <td>Roles (<code>roles</code>)</td>
        <td>Control de lista</td>
        <td>No</td>
        <td>Declarado en el formulario y en el esquema de mutación con los valores de <code>AVAILABLE_ROLES</code>; la plantilla actual no muestra un selector propio para él.</td>
      </tr>
      <tr>
        <td>Activo (<code>enabled</code>)</td>
        <td>Interruptor <code>hlm-switch</code></td>
        <td>No</td>
        <td>Valor inicial <code>true</code>; se deshabilita al editar la propia cuenta.</td>
      </tr>
      <tr>
        <td>Contraseña (<code>password</code>)</td>
        <td>Campo de contraseña, solo en alta</td>
        <td>Sí</td>
        <td><code>required</code> y <code>passwordStrength()</code>: al menos 10 caracteres con minúscula, mayúscula, dígito y símbolo. El icono de actualizar genera una clave aleatoria que se muestra como «Contraseña autogenerada»; la clave se cifra antes de enviarse.</td>
      </tr>
      <tr>
        <td>Fecha de nacimiento (<code>birthdate</code>)</td>
        <td>Control de fecha derivado del CI</td>
        <td>No</td>
        <td>No se edita directamente: el servicio del carné la extrae, la escribe y la deshabilita.</td>
      </tr>
  </tbody>
</table>
</div>


Al escribir 11 dígitos en el DNI, `UserFormCiService` intenta extraer la fecha de nacimiento y el género del carné y los autocompleta. Si la validación es correcta, sobre el formulario aparece el aviso de validación de CI con la fecha, el género y la edad calculada; si faltan dígitos o la estructura no es válida, los campos vuelven a estar habilitados y se muestran los errores `ciLength`, `ciInvalid` o `ciNumeric` correspondientes.

El pie ofrece **Regresar** y **Guardar**. Tras guardar se muestra «Operación completada correctamente» y se vuelve al listado; si falla la validación o la mutación, aparece un aviso de error.

![Usuarios — formulario de alta compartido por las rutas add y edit](/img/screenshots/administracion/usuarios/formulario-formulario-general.png)

*Captura tomada del backoffice Agrimpex en `/management/user/add`.*
