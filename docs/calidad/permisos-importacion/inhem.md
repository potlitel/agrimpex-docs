---
sidebar_position: 4
source_route: /calidad/import-permits/inhem/list
source_component: InhemListComponent
status: vigente
---

# Permisos INHEM

## Propósito

Gestiona permisos inhem del módulo Calidad.

## Acceso

- **Menú:** Calidad → Permisos INHEM
- **Ruta directa:** `/calidad/import-permits/inhem/list`
- **Componente:** `InhemListComponent`

> Pantalla alcanzable también desde `/logistic/import-permits/inhem/list`; el documento canónico vive en Calidad.

## Captura

![inhem — captura real](/img/screenshots/calidad/permisos-importacion/inhem.png)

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
        <td>Contenedor evaluado.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>No. BL</td>
        <td>Conocimiento de embarque.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Estado</td>
        <td>Estado del trámite.</td>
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
        <td>Crear</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/calidad/import-permits/inhem/add</code></td>
      </tr>
      <tr>
        <td>Editar</td>
        <td>Editar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/calidad/import-permits/inhem/edit/:id</code></td>
      </tr>
      <tr>
        <td>Guardar</td>
        <td>Guardar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>Formulario actual</code></td>
      </tr>
      <tr>
        <td>Cancelar</td>
        <td>Cancelar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>Listado del módulo</code></td>
      </tr>
  </tbody>
</table>
</div>



## Filtros del listado

El listado de permisos INHEM ofrece el panel lateral **Filtrar**, píldoras de estado y selector de año. Los filtros se aplican de forma reactiva y se limpian con **Limpiar**.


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
        <td>No. Autorización (<code>authorizationNo</code>)</td>
        <td>Campo de texto</td>
        <td>Texto libre</td>
        <td>Localiza el permiso por su número de autorización.</td>
      </tr>
      <tr>
        <td>Entidad (<code>entity_name</code>)</td>
        <td>Campo de texto</td>
        <td>Texto libre</td>
        <td>Busca por el nombre de la entidad registrada.</td>
      </tr>
      <tr>
        <td>Estado (<code>status</code>)</td>
        <td>Píldoras y selector del panel</td>
        <td>Todos, En Proceso, Aprobado, Rechazado, Vencido</td>
        <td>Muestra únicamente los permisos en el estado elegido.</td>
      </tr>
      <tr>
        <td>Año (<code>year</code>)</td>
        <td>Selector desplegable</td>
        <td>Todos los años y los seis últimos ejercicios</td>
        <td>Limita los resultados al ejercicio seleccionado.</td>
      </tr>
  </tbody>
</table>
</div>


Además, al pulsar el número de autorización de una fila se abre **Ver Detalles** con la información resumida del permiso.

![Permisos INHEM — panel de filtros del listado](/img/screenshots/calidad/permisos-importacion/inhem-filtros.png)

*Captura tomada del backoffice Agrimpex con el panel «Filtrar» abierto.*

## Operaciones y documentos


<div class="table-wrapper">
<table>
  <caption>Operaciones y documentos</caption>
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
        <td><strong>Añadir</strong></td>
        <td>Administrador, Especialista o Logístico</td>
        <td><code>/calidad/import-permits/inhem/add</code></td>
      </tr>
      <tr>
        <td>Edición</td>
        <td>Icono lápiz de la fila</td>
        <td>Administrador, Especialista o Logístico</td>
        <td><code>/calidad/import-permits/inhem/edit/:id</code></td>
      </tr>
      <tr>
        <td>Eliminación</td>
        <td>Icono papelera de la fila</td>
        <td>Administrador, Especialista o Logístico</td>
        <td>Desde el listado, previa confirmación.</td>
      </tr>
      <tr>
        <td>Detalles</td>
        <td>Número de autorización (enlace)</td>
        <td>Roles con acceso de consulta al módulo</td>
        <td>Abre el modal <strong>Ver Detalles</strong>.</td>
      </tr>
      <tr>
        <td>Vista previa y descarga</td>
        <td>Icono de documento → <strong>Vista Previa del Documento</strong> → <strong>Descargar PDF</strong></td>
        <td>Roles con acceso de consulta al módulo</td>
        <td>Genera el modelo PDF del permiso INHEM.</td>
      </tr>
      <tr>
        <td>Exportación</td>
        <td><strong>Generar Excel (.xlsx)</strong></td>
        <td>Roles con acceso de consulta al módulo</td>
        <td>Abre un diálogo de selección de campos.</td>
      </tr>
  </tbody>
</table>
</div>


La ruta alternativa `/logistic/import-permits/inhem/...` carga el mismo componente; el documento canónico permanece en Calidad.

![Permisos INHEM — fila del listado con las acciones disponibles](/img/screenshots/calidad/permisos-importacion/inhem-operaciones.png)

*Captura tomada del backoffice Agrimpex con la tabla de resultados y sus acciones.*

## Formulario (alta y edición)

Las rutas `/calidad/import-permits/inhem/add` y `/calidad/import-permits/inhem/edit/:id` comparten el formulario. Si no hay productos asignados a líneas que requieran este permiso, se presenta el aviso **No hay productos disponibles** y el bloque de captura queda inhabilitado hasta ajustar la matriz de permisos.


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
        <td>Registro Entidades (<code>entityId</code>)</td>
        <td>Selector</td>
        <td>Sí</td>
        <td>Placeholder: «Seleccione entidad».</td>
      </tr>
      <tr>
        <td>Fecha de Solicitud (<code>requestDate</code>)</td>
        <td>Fecha</td>
        <td>Sí</td>
        <td>Debe ser anterior a la fecha de vigencia inicial.</td>
      </tr>
      <tr>
        <td>Vigencia — Desde (<code>dateFrom</code>)</td>
        <td>Fecha</td>
        <td>Sí</td>
        <td>Inicio de la vigencia.</td>
      </tr>
      <tr>
        <td>Vigencia — Hasta (<code>dateTo</code>)</td>
        <td>Fecha</td>
        <td>Sí</td>
        <td>Fin de la vigencia.</td>
      </tr>
      <tr>
        <td>Estado (<code>status</code>)</td>
        <td>Selector</td>
        <td>No</td>
        <td>Placeholder: «Seleccione estado».</td>
      </tr>
      <tr>
        <td>Especialista Calidad (<code>qualitySpecialist</code>)</td>
        <td>Selector</td>
        <td>No</td>
        <td>Placeholder: «Seleccione especialista».</td>
      </tr>
      <tr>
        <td>No. Autorización (<code>authorizationNo</code>)</td>
        <td>Texto</td>
        <td>No</td>
        <td>Placeholder: «Número de autorización».</td>
      </tr>
      <tr>
        <td>País Origen (<code>originCountry</code>)</td>
        <td>Selector</td>
        <td>No</td>
        <td>Placeholder: «Seleccione país».</td>
      </tr>
  </tbody>
</table>
</div>


**Validación de fechas:** «La Fecha de Solicitud debe ser anterior a la Fecha de Vigencia (Desde)». Los campos obligatorios se marcan con el indicador de validación correspondiente.

**Categorías / Marcas / Fabricantes:** sección de tabla con **+ Agregar**. Cada fila admite Categoría (texto libre, p. ej. «Cremas» o «LICORES»), Marca y Fabricante (selectores), así como la asignación de **Productos de:** la categoría. El estado vacío indica «No hay categorías agregadas. Haga clic en "+ Agregar" para comenzar».

**Botones:** **Regresar** vuelve al listado, **Preview** abre la vista previa, **Generar PDF** y **Descargar PDF** producen el documento, y **Guardar** persiste el formulario (en edición, **Actualizar**).

![Permisos INHEM — formulario de alta](/img/screenshots/calidad/permisos-importacion/inhem-formulario.png)

*Captura tomada del backoffice Agrimpex en la ruta de alta.*
