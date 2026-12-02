---
sidebar_position: 2
source_route: /calidad/import-permits/cenasa/list
source_component: CenasaListComponent
status: vigente
---

# Permisos CENASA

## Propósito

Gestiona permisos cenasa del módulo Calidad.

## Acceso

- **Menú:** Calidad → Permisos CENASA
- **Ruta directa:** `/calidad/import-permits/cenasa/list`
- **Componente:** `CenasaListComponent`

> Pantalla alcanzable también desde `/logistic/import-permits/cenasa/list`; el documento canónico vive en Calidad.

## Captura

![cenasa — captura real](/img/screenshots/calidad/permisos-importacion/cenasa.png)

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
        <td><code>/calidad/import-permits/cenasa/add</code></td>
      </tr>
      <tr>
        <td>Editar</td>
        <td>Editar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/calidad/import-permits/cenasa/edit/:id</code></td>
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

El listado combina filtros rápidos sobre la tabla —píldoras de estado y selector de año— con el panel lateral **Filtrar**, que reúne los campos de búsqueda. Los cambios se aplican de forma reactiva tras un breve retardo y pueden descartarse con **Limpiar**.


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
        <td>País de Origen (<code>originCountry</code>)</td>
        <td>Selector</td>
        <td>Países del nomenclador</td>
        <td>Muestra solo los permisos del país de origen seleccionado.</td>
      </tr>
      <tr>
        <td>País de Procedencia (<code>departureCountry</code>)</td>
        <td>Selector</td>
        <td>Países del nomenclador</td>
        <td>Filtra por el país de procedencia declarado en la solicitud.</td>
      </tr>
      <tr>
        <td>Solicita (<code>requestedBy</code>)</td>
        <td>Campo de texto</td>
        <td>Texto libre</td>
        <td>Busca por especialista o solicitante del permiso.</td>
      </tr>
      <tr>
        <td>Estado (<code>status</code>)</td>
        <td>Píldoras y selector del panel</td>
        <td>Todos, En proceso, Enviada, Aprobada, Rechazada, Vencida</td>
        <td>Reduce la tabla al estado elegido; <strong>Vencida</strong> se traduce internamente a <code>expired: true</code>, por lo que también incluye permisos cuyo plazo venció aunque su estado sea otro.</td>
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


![Permisos CENASA — panel de filtros abierto sobre el listado](/img/screenshots/calidad/permisos-importacion/cenasa-filtros.png)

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
        <td><code>/calidad/import-permits/cenasa/add</code></td>
      </tr>
      <tr>
        <td>Edición</td>
        <td>Icono lápiz de la fila</td>
        <td>Administrador, Especialista o Logístico</td>
        <td><code>/calidad/import-permits/cenasa/edit/:id</code>; no disponible cuando el estado es <code>aprobada</code>.</td>
      </tr>
      <tr>
        <td>Eliminación</td>
        <td>Icono papelera de la fila</td>
        <td>Administrador, Especialista o Logístico</td>
        <td>Desde el listado; no disponible en estados <code>enviada</code> ni <code>aprobada</code>.</td>
      </tr>
      <tr>
        <td>Vista previa y descarga</td>
        <td>Icono de documento → <strong>Vista Previa del Documento</strong> → <strong>Descargar PDF</strong></td>
        <td>Roles con acceso de consulta al módulo</td>
        <td>Abre el modelo PDF del permiso y permite guardarlo.</td>
      </tr>
      <tr>
        <td>Duplicado</td>
        <td>Icono copiar de la fila</td>
        <td>Administrador, Especialista o Logístico</td>
        <td>Solo para permisos <code>aprobada</code> y no vencidos; abre un diálogo y enlaza con <code>edit/:id</code>.</td>
      </tr>
      <tr>
        <td>Exportación</td>
        <td><strong>Generar Excel (.xlsx)</strong></td>
        <td>Roles con acceso de consulta al módulo</td>
        <td>Abre un diálogo para elegir los campos a exportar.</td>
      </tr>
  </tbody>
</table>
</div>


El componente también queda enlazado desde `/logistic/import-permits/cenasa/...`; ambas rutas cargan el mismo listado y formulario.

![Permisos CENASA — fila del listado con las acciones de edición, eliminación y documento](/img/screenshots/calidad/permisos-importacion/cenasa-operaciones.png)

*Captura tomada del backoffice Agrimpex con la columna de acciones a la vista.*

## Formulario (alta y edición)

Las rutas `/calidad/import-permits/cenasa/add` y `/calidad/import-permits/cenasa/edit/:id` cargan el mismo componente: en alta se abre vacío y en edición se precarga el registro. El formulario se organiza en tres pestañas. Si no hay productos asignados a líneas que requieran este permiso, se muestra el aviso **No hay productos disponibles** y el bloque de edición queda oculto hasta configurar la matriz de permisos.

### Pestaña Datos Generales


<div class="table-wrapper">
<table>
  <caption>Pestaña Datos Generales</caption>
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
        <td>País de Origen (<code>originCountry</code>)</td>
        <td>Selector</td>
        <td>Sí</td>
        <td>La etiqueta <strong>Seleccionar</strong> se muestra cuando no hay valor.</td>
      </tr>
      <tr>
        <td>País de Procedencia (<code>departureCountry</code>)</td>
        <td>Selector</td>
        <td>No</td>
        <td>Procedencia declarada de la mercancía.</td>
      </tr>
      <tr>
        <td>Fecha Solicitud (<code>requestDate</code>)</td>
        <td>Fecha</td>
        <td>No</td>
        <td>Fecha en que se radica la solicitud.</td>
      </tr>
      <tr>
        <td>Fecha Hasta (<code>dateTo</code>)</td>
        <td>Fecha</td>
        <td>No</td>
        <td>Límite de vigencia del permiso.</td>
      </tr>
      <tr>
        <td>Lugar de Ingreso (<code>entryPlace</code>)</td>
        <td>Selector múltiple de puertos</td>
        <td>No</td>
        <td>Placeholder: «Seleccionar puertos...».</td>
      </tr>
      <tr>
        <td>Solicita (<code>requestedBy</code>)</td>
        <td>Selector de especialista</td>
        <td>No</td>
        <td>Placeholder: «Seleccione el especialista de calidad...».</td>
      </tr>
      <tr>
        <td>Responsable (<code>responsible</code>)</td>
        <td>Texto</td>
        <td>No</td>
        <td>Responsable del trámite.</td>
      </tr>
      <tr>
        <td>Estado (<code>status</code>)</td>
        <td>Selector</td>
        <td>No</td>
        <td>Estado inicial del permiso.</td>
      </tr>
      <tr>
        <td>No. Autorización (<code>authorizationNo</code>)</td>
        <td>Texto</td>
        <td>No</td>
        <td>Se asigna al tramitar la solicitud.</td>
      </tr>
  </tbody>
</table>
</div>


### Pestaña Clientes

Tabla de filas con **Agregar Fila**. Cada fila exige **Cliente de Referencia** y **Dirección de Descarga**; las filas incompletas se señalan con el aviso «Fila incompleta: falta cliente o dirección de descarga» y se listan al guardar. Solo se admiten clientes con direcciones en común con el cliente de referencia.

### Pestaña Productos

Permite **Agregar producto con planta**. Cada línea dispone de Producto, Planta, Ítem, Cantidad, UM, Planta / Productor, Estado, Condado, Proveedor y No. Est. El selector de producto y planta es obligatorio para incorporar la línea.

**Botones:** **Regresar** vuelve al listado; **Preview** muestra el modelo del documento; **Generar Documento** y **Descargar PDF** producen el archivo; **Guardar** persiste el formulario (en edición, **Actualizar**).

![CENASA — pestaña Datos Generales del formulario](/img/screenshots/calidad/permisos-importacion/cenasa-formulario-general.png)

![CENASA — pestaña Clientes del formulario](/img/screenshots/calidad/permisos-importacion/cenasa-formulario-clientes.png)

![CENASA — pestaña Productos del formulario](/img/screenshots/calidad/permisos-importacion/cenasa-formulario-productos.png)

*Capturas tomadas del backoffice Agrimpex en la ruta de alta, una por pestaña.*
