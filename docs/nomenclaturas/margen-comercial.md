---
sidebar_position: 34
source_route: /management/nomenclatures/margen-comercial/list
source_component: MargenComercialListComponent
status: vigente
---

# Margen comercial

## Propósito

Gestiona el nomenclador margen comercial del sistema.

## Acceso

- **Menú:** Nomenclaturas → Margen comercial
- **Ruta directa:** `/management/nomenclatures/margen-comercial/list`
- **Componente:** `MargenComercialListComponent`

> Las rutas `/management/nomenclatures/margen-comercial/add` y `/management/nomenclatures/margen-comercial/edit` comparten el formulario del nomenclador.

## Captura

![margen-comercial — captura real](/img/screenshots/nomenclaturas/margen-comercial.png)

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
        <td>Nombre del elemento de margen comercial.</td>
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
        <td><code>/management/nomenclatures/margen-comercial/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/margen-comercial/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/margen-comercial/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/margen-comercial/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** dispone en dos columnas **Nombre**, **Tasa Agrimpex**, **Valor mínimo**, **Valor máximo** y **Categoría**; la búsqueda genérica actúa sobre el nombre. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Margen comercial — panel de filtros](/img/screenshots/nomenclaturas/margen-comercial-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/margen-comercial/list`.*

## Operaciones y estados

**Columnas visibles:** **Nombre**, **Categoría**, **Unidad de medida**, **TMC**, **Tasa Agrimpex**, **Valor mínimo**, **Valor máximo** y **Acciones**; la celda de categoría muestra `codigo -) nombre`..

**Añadir** exige `canAdd` sobre `Margen Comercial`; la edición abre `/margen-comercial/edit/<id>` por segmento de ruta y la papelera elimina el margen. Las etiquetas de este grupo usan el vocablo `MARGEN_COMERCIAL`, no `NOMENCLATURES`.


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
        <td>Añadir margen</td>
        <td>Añadir</td>
        <td>Administrador</td>
        <td><code>/management/nomenclatures/margen-comercial/add</code></td>
      </tr>
      <tr>
        <td>Editar margen</td>
        <td>Editar (lápiz)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/margen-comercial/edit/&lt;id&gt;</code></td>
      </tr>
      <tr>
        <td>Eliminar margen</td>
        <td>Eliminar (papelera)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/margen-comercial/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/margen-comercial/list</code></td>
      </tr>
  </tbody>
</table>
</div>




![Margen comercial — tabla y acciones del listado](/img/screenshots/nomenclaturas/margen-comercial-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/margen-comercial/list` con sus columnas y acciones.*

## Formulario (alta y edición)

`MargenComercialFormComponent` se comparte entre `/margen-comercial/add` y `/margen-comercial/edit/<id>`; el identificador viaja como segmento de ruta.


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
        <td><code>required</code> y longitud máxima 200; «Campo obligatorio.».</td>
      </tr>
      <tr>
        <td>Categoría</td>
        <td>Selector</td>
        <td>Sí</td>
        <td>Obligatorio, con placeholder «Seleccionar categoría»; «Campo obligatorio.».</td>
      </tr>
      <tr>
        <td>Unidad de medida</td>
        <td>Selector</td>
        <td>No</td>
        <td>Placeholder «Seleccionar unidad de medida».</td>
      </tr>
      <tr>
        <td>Valor mínimo</td>
        <td>Campo numérico</td>
        <td>No</td>
        <td>Paso 0.0001, valor por defecto 0.</td>
      </tr>
      <tr>
        <td>Valor máximo</td>
        <td>Campo numérico</td>
        <td>No</td>
        <td>Paso 0.0001, valor por defecto 0.</td>
      </tr>
      <tr>
        <td>TMC</td>
        <td>Campo numérico</td>
        <td>No</td>
        <td>Sin validadores declarados.</td>
      </tr>
      <tr>
        <td>Tasa Agrimpex</td>
        <td>Campo de texto</td>
        <td>No</td>
        <td>Longitud máxima 50; se valida al perder el foco.</td>
      </tr>
  </tbody>
</table>
</div>


**Regresar** y **Guardar**; el envío pasa por `onSubmit()`, que muestra avisos como «Si valor mínimo y valor máximo son mayores que 0, la Tasa Agrimpex no puede ser 0» o «La tasa Agrimpex (…) debe ser mayor o igual al valor mínimo (…)». 

![Margen comercial — formulario compartido](/img/screenshots/nomenclaturas/margen-comercial-formulario.png)

*Captura tomada del backoffice Agrimpex: formulario de alta en `/management/nomenclatures/margen-comercial/add`.*
