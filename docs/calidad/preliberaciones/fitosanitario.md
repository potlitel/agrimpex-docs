---
sidebar_position: 7
source_route: /calidad/preliberations/phytosanitary/list
source_component: PrelibPhytosanitaryListComponent
status: vigente
---

# Preliberación fitosanitaria

## Propósito

Gestiona preliberación fitosanitaria del módulo Calidad.

## Acceso

- **Menú:** Calidad → Preliberación fitosanitaria
- **Ruta directa:** `/calidad/preliberations/phytosanitary/list`
- **Componente:** `PrelibPhytosanitaryListComponent`

> Pantalla alcanzable también desde `/logistic/preliberations/phytosanitary/list`; el documento canónico vive en Calidad.

## Captura

![fitosanitario — captura real](/img/screenshots/calidad/preliberaciones/fitosanitario.png)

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
        <td><code>/calidad/preliberations/phytosanitary/add</code></td>
      </tr>
      <tr>
        <td>Editar</td>
        <td>Editar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/calidad/preliberations/phytosanitary/edit/:id</code></td>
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

El listado de preliberaciones fitosanitarias reúne el panel lateral **Filtrar**, píldoras de estado, selector de año y las acciones de actualización y exportación PDF sobre la tabla.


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
        <td>No. Permiso (<code>permitNo</code>)</td>
        <td>Campo de texto</td>
        <td>Texto libre</td>
        <td>Localiza la preliberación por número de permiso fitosanitario.</td>
      </tr>
      <tr>
        <td>Buque/Vuelo (<code>shipName</code>)</td>
        <td>Campo de texto</td>
        <td>Texto libre</td>
        <td>Busca por buque o vuelo declarado.</td>
      </tr>
      <tr>
        <td>BL/AWB (<code>blNo</code>)</td>
        <td>Campo de texto</td>
        <td>Texto libre</td>
        <td>Filtra por conocimiento de embarque o guía aérea.</td>
      </tr>
      <tr>
        <td>Estado (<code>status</code>)</td>
        <td>Píldoras y selector del panel</td>
        <td>Todos, En proceso, Aprobado, Rechazado</td>
        <td>Muestra solo las preliberaciones en el estado elegido.</td>
      </tr>
      <tr>
        <td>Año (<code>year</code>)</td>
        <td>Selector desplegable</td>
        <td>Todos los años y los seis últimos ejercicios</td>
        <td>Limita la consulta al ejercicio indicado.</td>
      </tr>
  </tbody>
</table>
</div>


Si el servidor no responde, el listado muestra «No se pudo conectar con el servidor. Verifique su conexión e intente nuevamente».

![Preliberación fitosanitaria — panel de filtros del listado](/img/screenshots/calidad/preliberaciones/fitosanitario-filtros.png)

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
        <td>Actualizar</td>
        <td><strong>Actualizar</strong></td>
        <td>Roles con acceso al módulo</td>
        <td>Recarga los datos del repositorio del listado.</td>
      </tr>
      <tr>
        <td>Exportación PDF</td>
        <td><strong>Exportar PDF</strong></td>
        <td>Roles con acceso al módulo</td>
        <td>Genera el PDF del listado filtrado.</td>
      </tr>
      <tr>
        <td>Alta</td>
        <td><strong>Añadir</strong></td>
        <td>Administrador, Especialista o Logístico</td>
        <td><code>/calidad/preliberations/phytosanitary/add</code></td>
      </tr>
      <tr>
        <td>Edición</td>
        <td>Icono lápiz de la fila</td>
        <td>Administrador, Especialista o Logístico</td>
        <td><code>/calidad/preliberations/phytosanitary/edit/:id</code></td>
      </tr>
      <tr>
        <td>Eliminación</td>
        <td>Icono papelera de la fila</td>
        <td>Administrador, Especialista o Logístico</td>
        <td>Desde el listado, previa confirmación.</td>
      </tr>
      <tr>
        <td>Detalles</td>
        <td>Fila / <strong>Ver Detalles</strong></td>
        <td>Roles con acceso de consulta al módulo</td>
        <td>Abre el modal con el resumen de la preliberación.</td>
      </tr>
      <tr>
        <td>Vista previa y descarga</td>
        <td><strong>Elaborar Modelo</strong> → <strong>Vista Previa del Documento</strong> → <strong>Descargar PDF</strong></td>
        <td>Roles con acceso de consulta al módulo</td>
        <td>Genera el modelo PDF de la preliberación.</td>
      </tr>
  </tbody>
</table>
</div>


La ruta alternativa `/logistic/preliberations/phytosanitary/...` carga el mismo componente; el documento canónico permanece en Calidad.

![Preliberación fitosanitaria — fila del listado con las acciones disponibles](/img/screenshots/calidad/preliberaciones/fitosanitario-operaciones.png)

*Captura tomada del backoffice Agrimpex con la columna de acciones a la vista.*

## Formulario (alta y edición)

Las rutas `/calidad/preliberations/phytosanitary/add` y `/calidad/preliberations/phytosanitary/edit/:id` comparten el formulario. Tiene dos pestañas —**Datos Generales** y **Productos**— y dentro de la primera se despliegan las secciones **Datos Marítimos**, **Datos Aéreos** y **Recibido Por** según el tipo de transporte (Marítimo o Aéreo). La cabecera identifica la terminal Mariel o Santiago.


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
        <td>No. Permiso Fitosanitario (<code>permitNo</code>)</td>
        <td>Texto</td>
        <td>No</td>
        <td>Número asignado a la preliberación.</td>
      </tr>
      <tr>
        <td>Tipo de Transporte (<code>transportType</code>)</td>
        <td>Selector</td>
        <td>Sí</td>
        <td>Valores Marítimo o Aéreo; por defecto Marítimo.</td>
      </tr>
      <tr>
        <td>Fecha Solicitud (<code>requestDate</code>)</td>
        <td>Fecha</td>
        <td>Sí</td>
        <td>Fecha de radicación.</td>
      </tr>
      <tr>
        <td>No. Vuelo/Buque (<code>shipName</code>)</td>
        <td>Texto</td>
        <td>No</td>
        <td>Identificador del medio de transporte.</td>
      </tr>
      <tr>
        <td>País de Origen (<code>originCountry</code>)</td>
        <td>Selector</td>
        <td>No</td>
        <td>Origen declarado de la mercancía.</td>
      </tr>
      <tr>
        <td>Certificado Fitosanitario (<code>certificateId</code>)</td>
        <td>Selector</td>
        <td>Sí</td>
        <td>«Este campo es obligatorio».</td>
      </tr>
      <tr>
        <td>Cliente (<code>clientId</code>)</td>
        <td>Selector</td>
        <td>Sí</td>
        <td>Muestra Contacto, Teléfono, Destino, Dirección y Actividad del cliente.</td>
      </tr>
      <tr>
        <td>Puerto de Ingreso (<code>portId</code>)</td>
        <td>Selector</td>
        <td>Sí</td>
        <td>Obligatorio en transporte marítimo.</td>
      </tr>
      <tr>
        <td>No. Manifiesto (<code>manifestNo</code>)</td>
        <td>Texto</td>
        <td>No</td>
        <td>Datos Marítimos; se completa desde el BL.</td>
      </tr>
      <tr>
        <td>BL (<code>blNo</code>)</td>
        <td>Texto</td>
        <td>No</td>
        <td>Datos Marítimos; permite cargar contenedores.</td>
      </tr>
      <tr>
        <td>Air Way Bill (AWB) (<code>airWayBillId</code>)</td>
        <td>Texto</td>
        <td>No</td>
        <td>Datos Aéreos.</td>
      </tr>
      <tr>
        <td>Aeropuerto (<code>airportId</code>)</td>
        <td>Selector</td>
        <td>No</td>
        <td>Datos Aéreos.</td>
      </tr>
      <tr>
        <td>Recibido Por (<code>receivedById</code>)</td>
        <td>Selector</td>
        <td>No</td>
        <td>Datos de la sección «Recibido Por».</td>
      </tr>
      <tr>
        <td>Nombre (<code>receivedByName</code>)</td>
        <td>Texto</td>
        <td>No</td>
        <td>Contacto que recibe la mercancía.</td>
      </tr>
      <tr>
        <td>Teléfono (<code>receivedByPhone</code>)</td>
        <td>Texto</td>
        <td>No</td>
        <td>Teléfono del receptor.</td>
      </tr>
      <tr>
        <td>Correo (<code>receivedByEmail</code>)</td>
        <td>Texto</td>
        <td>No</td>
        <td>Correo del receptor.</td>
      </tr>
      <tr>
        <td>No. Contenedor (<code>containerNo</code>)</td>
        <td>Texto</td>
        <td>No</td>
        <td>Se usa en la tabla de productos.</td>
      </tr>
      <tr>
        <td>Partida/Subpartida (<code>partidaSubpartida</code>)</td>
        <td>Texto</td>
        <td>No</td>
        <td>Se usa en la tabla de productos.</td>
      </tr>
      <tr>
        <td>Peso Neto (kg) (<code>netWeight</code>)</td>
        <td>Numérico</td>
        <td>Sí</td>
        <td>Obligatorio y mayor que 0 en cada producto; se totaliza como «Total Peso Neto».</td>
      </tr>
  </tbody>
</table>
</div>


La pestaña **Productos** usa **Agregar Producto** y muestra el mensaje «Seleccione un BL en Datos Generales o agregue un producto para comenzar» cuando está vacía. El arreglo `products` exige al menos una línea.

**Botones:** **Volver** regresa al listado, **Crear**/**Guardar** persiste el formulario, **Vista Previa** muestra el modelo del documento y **Descargar PDF** obtiene el archivo.

![Preliberación fitosanitaria — pestaña Datos Generales del formulario](/img/screenshots/calidad/preliberaciones/fitosanitario-formulario-general.png)

![Preliberación fitosanitaria — pestaña Productos del formulario](/img/screenshots/calidad/preliberaciones/fitosanitario-formulario-productos.png)

*Capturas tomadas del backoffice Agrimpex en la ruta de alta, una por pestaña.*
