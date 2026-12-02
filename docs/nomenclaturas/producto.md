---
sidebar_position: 14
source_route: /management/nomenclatures/product/list
source_component: ProductListComponent
status: vigente
---

# Producto

## Propósito

Gestiona el nomenclador producto del sistema.

## Acceso

- **Menú:** Nomenclaturas → Producto
- **Ruta directa:** `/management/nomenclatures/product/list`
- **Componente:** `ProductListComponent`

> Las rutas `/management/nomenclatures/product/add` y `/management/nomenclatures/product/edit` comparten el formulario del nomenclador.

## Captura

![producto — captura real](/img/screenshots/nomenclaturas/producto.png)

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
        <td>Nombre del elemento de producto.</td>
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
        <td><code>/management/nomenclatures/product/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/product/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/product/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/management/nomenclatures/product/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** reúne **Nombre**, **Código**, **Descripción** y **Codigo de Catalogo** como campos de texto, además de **Linea de Producto** y **Tipo de Producto** como selectores cargados desde consultas comunes. El indicador de Recomplus y el botón de exportación completan la barra de herramientas. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Producto — panel de filtros](/img/screenshots/nomenclaturas/producto-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/product/list`.*

## Operaciones y estados

**Columnas visibles:** **Código**, **Nombre**, **Descripción**, **Linea de Producto**, **Unidad de Medida**, **Sync** y **Acciones**.

Las filas solo ofrecen el botón de detalle (ojo), que abre una hoja lateral con las secciones «Informacion General», «Clasificacion Arancelaria», «Descripciones» y «Otros» y un botón **Cerrar**. El componente no dibuja botones **Añadir**, **Editar** ni **Eliminar**, aunque el enrutador sí registra `/product/add` y `/product/edit`; el único control de permiso del listado es `canSync` sobre `Productos`.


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
        <td><code>/management/nomenclatures/product/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/product/list</code></td>
      </tr>
  </tbody>
</table>
</div>


Las acciones de escritura no están accesibles desde este listado: el alta y la edición solo pueden alcanzarse escribiendo la ruta directamente.

![Producto — tabla y acciones del listado](/img/screenshots/nomenclaturas/producto-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/product/list` con sus columnas y acciones.*

## Formulario (alta y edición)

Aunque la tabla no ofrece accesos, `/product/add` y `/product/edit?id=<id>` cargan `ProductFormComponent`; el identificador se recibe como parámetro de consulta.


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
        <td><code>required</code> y validación sin números: «Campo obligatorio.» o «No se permiten caracteres numéricos (0-9) en este campo.».</td>
      </tr>
      <tr>
        <td>Código</td>
        <td>Campo de texto</td>
        <td>No</td>
        <td>Sin validadores declarados.</td>
      </tr>
      <tr>
        <td>Descripción</td>
        <td>Área de texto</td>
        <td>No</td>
        <td>Sin validadores declarados.</td>
      </tr>
  </tbody>
</table>
</div>


**Regresar** y **Guardar**; tras guardar vuelve a `/management/nomenclatures/product`. 

![Producto — formulario compartido](/img/screenshots/nomenclaturas/producto-formulario.png)

*Captura tomada del backoffice Agrimpex: formulario de alta en `/management/nomenclatures/product/add`.*
