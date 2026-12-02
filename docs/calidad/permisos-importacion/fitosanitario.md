---
sidebar_position: 3
source_route: /calidad/import-permits/phytosanitary/list
source_component: PhytosanitaryListComponent
status: vigente
---

# Permisos fitosanitarios

## Propósito

Gestiona permisos fitosanitarios del módulo Calidad.

## Acceso

- **Menú:** Calidad → Permisos fitosanitarios
- **Ruta directa:** `/calidad/import-permits/phytosanitary/list`
- **Componente:** `PhytosanitaryListComponent`

> Pantalla alcanzable también desde `/logistic/import-permits/phytosanitary/list`; el documento canónico vive en Calidad.

## Captura

![fitosanitario — captura real](/img/screenshots/calidad/permisos-importacion/fitosanitario.png)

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
        <td><code>/calidad/import-permits/phytosanitary/add</code></td>
      </tr>
      <tr>
        <td>Editar</td>
        <td>Editar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/calidad/import-permits/phytosanitary/edit/:id</code></td>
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

El listado dispone de un panel lateral **Filtrar** con los campos de búsqueda y, sobre la tabla, píldoras de estado y selector de año. Los filtros se aplican de forma reactiva y se pueden limpiar desde el propio panel.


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
        <td>Localiza el permiso por número de autorización.</td>
      </tr>
      <tr>
        <td>País de Origen (<code>originCountry</code>)</td>
        <td>Selector</td>
        <td>Países del nomenclador</td>
        <td>Restringe los resultados por país de origen.</td>
      </tr>
      <tr>
        <td>País de Procedencia (<code>departureCountry</code>)</td>
        <td>Selector</td>
        <td>Países del nomenclador</td>
        <td>Restringe los resultados por país de procedencia.</td>
      </tr>
      <tr>
        <td>Estado (<code>status</code>)</td>
        <td>Píldoras y selector del panel</td>
        <td>Todos, En proceso, Terminada, Enviada, Autorizada, Denegada</td>
        <td>Muestra solo los permisos en el estado seleccionado.</td>
      </tr>
      <tr>
        <td>Vigencia (<code>vigencia</code>)</td>
        <td>Selector</td>
        <td>Todas, Vigente, Vencido</td>
        <td>Complementa el estado y separa los permisos vigentes de los vencidos.</td>
      </tr>
      <tr>
        <td>Año (<code>year</code>)</td>
        <td>Selector desplegable</td>
        <td>Todos los años y los seis últimos ejercicios</td>
        <td>Limita la consulta al ejercicio elegido.</td>
      </tr>
  </tbody>
</table>
</div>


![Permisos fitosanitarios — panel de filtros del listado](/img/screenshots/calidad/permisos-importacion/fitosanitario-filtros.png)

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
        <td><code>/calidad/import-permits/phytosanitary/add</code></td>
      </tr>
      <tr>
        <td>Edición</td>
        <td>Icono lápiz de la fila</td>
        <td>Administrador, Especialista o Logístico</td>
        <td><code>/calidad/import-permits/phytosanitary/edit/:id</code></td>
      </tr>
      <tr>
        <td>Eliminación</td>
        <td>Icono papelera de la fila</td>
        <td>Administrador, Especialista o Logístico</td>
        <td>Desde el listado, previa confirmación.</td>
      </tr>
      <tr>
        <td>Vista previa y descarga</td>
        <td>Icono de documento → <strong>Vista Previa del Documento</strong> → <strong>Descargar PDF</strong></td>
        <td>Roles con acceso de consulta al módulo</td>
        <td>Genera el modelo PDF del permiso fitosanitario.</td>
      </tr>
      <tr>
        <td>Duplicado</td>
        <td>Icono copiar de la fila</td>
        <td>Administrador, Especialista o Logístico</td>
        <td>Solo para permisos <code>autorizada</code>; abre el diálogo de duplicado y enlaza con <code>edit/:id</code>.</td>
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


La ruta alternativa `/logistic/import-permits/phytosanitary/...` carga el mismo componente; el documento canónico permanece en Calidad.

![Permisos fitosanitarios — fila del listado con las acciones disponibles](/img/screenshots/calidad/permisos-importacion/fitosanitario-operaciones.png)

*Captura tomada del backoffice Agrimpex con la columna de acciones a la vista.*

## Formulario (alta y edición)

Las rutas `/calidad/import-permits/phytosanitary/add` y `/calidad/import-permits/phytosanitary/edit/:id` comparten el formulario; la segunda precarga el registro. Si no existen productos asignados a líneas que requieran permiso, aparece el aviso **No hay productos disponibles** y se bloquea la edición hasta configurar la matriz de permisos.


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
        <td>Solicitud de Permiso Fitosanitario de (<code>permitType</code>)</td>
        <td>Selector</td>
        <td>Sí</td>
        <td>Determina el tipo de solicitud.</td>
      </tr>
      <tr>
        <td>Fecha Solicitud (<code>requestDate</code>)</td>
        <td>Fecha</td>
        <td>No</td>
        <td>Fecha de radicación.</td>
      </tr>
      <tr>
        <td>Fecha Desde (<code>dateFrom</code>)</td>
        <td>Fecha</td>
        <td>No</td>
        <td>Inicio del período solicitado.</td>
      </tr>
      <tr>
        <td>Fecha Hasta (<code>dateTo</code>)</td>
        <td>Fecha</td>
        <td>No</td>
        <td>Debe ser posterior a <strong>Fecha Desde</strong>; si no, se muestra «La fecha Hasta debe ser posterior a la fecha Desde».</td>
      </tr>
      <tr>
        <td>País de Origen (<code>originCountryId</code>)</td>
        <td>Selector</td>
        <td>No</td>
        <td>Origen declarado de la mercancía.</td>
      </tr>
      <tr>
        <td>País de Procedencia (<code>departureCountryId</code>)</td>
        <td>Selector</td>
        <td>No</td>
        <td>Procedencia declarada.</td>
      </tr>
      <tr>
        <td>Destino del Producto (<code>destinationPorts</code>)</td>
        <td>Selector múltiple de puertos</td>
        <td>No</td>
        <td>Puertos de destino.</td>
      </tr>
      <tr>
        <td>Lugar de Arribo (<code>arrivalPorts</code>)</td>
        <td>Selector múltiple de puertos</td>
        <td>No</td>
        <td>Puertos de arribo.</td>
      </tr>
      <tr>
        <td>Uso del producto (<code>finalUse</code>)</td>
        <td>Texto</td>
        <td>No</td>
        <td>Uso final declarado.</td>
      </tr>
      <tr>
        <td>Observaciones (<code>observations</code>)</td>
        <td>Área de texto</td>
        <td>No</td>
        <td>Notas adicionales del trámite.</td>
      </tr>
      <tr>
        <td>Número de permiso anterior (<code>previousPermitNo</code>)</td>
        <td>Texto</td>
        <td>No</td>
        <td>Referencia a un permiso previo.</td>
      </tr>
      <tr>
        <td>Solicitante (<code>responsible</code>)</td>
        <td>Texto</td>
        <td>No</td>
        <td>Solicitante del permiso.</td>
      </tr>
      <tr>
        <td>Especialista (<code>requestedBy</code>)</td>
        <td>Selector de especialista</td>
        <td>No</td>
        <td>Especialista responsable.</td>
      </tr>
      <tr>
        <td>Estado (<code>status</code>)</td>
        <td>Selector</td>
        <td>No</td>
        <td>Estado del tramite.</td>
      </tr>
      <tr>
        <td>No. Autorización (<code>authorizationNo</code>)</td>
        <td>Texto</td>
        <td>No</td>
        <td>Se asigna al autorizar la solicitud.</td>
      </tr>
  </tbody>
</table>
</div>


**Datos de Contrato (Solo Lectura):** No. Contrato, No. Licencia Cámara de Comercio y No. Resolución MINCEX se muestran como información precargada y no se editan en este formulario.

**Productos:** se incorporan con **Agregar Producto**. Cada línea registra Producto, Peso Neto (KG) y Peso Bruto (KG). Es obligatorio agregar al menos un producto: «Debe agregar al menos un producto.»

**Botones:** **Regresar** vuelve al listado, **Preview** muestra el modelo del documento, **Descargar PDF** obtiene el archivo y **Guardar** persiste el formulario (en edición, **Actualizar**).

![Permisos fitosanitarios — formulario de alta](/img/screenshots/calidad/permisos-importacion/fitosanitario-formulario.png)

*Captura tomada del backoffice Agrimpex en la ruta de alta.*
