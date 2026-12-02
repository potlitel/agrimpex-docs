---
sidebar_position: 5
source_route: /calidad/preliberations/health/list
source_component: HealthPreliberationListComponent
status: vigente
---

# Preliberación de salud

## Propósito

Gestiona preliberación de salud del módulo Calidad.

## Acceso

- **Menú:** Calidad → Preliberación de salud
- **Ruta directa:** `/calidad/preliberations/health/list`
- **Componente:** `HealthPreliberationListComponent`

> Pantalla alcanzable también desde `/logistic/preliberations/health/list`; el documento canónico vive en Calidad.

## Captura

![salud — captura real](/img/screenshots/calidad/preliberaciones/salud.png)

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
        <td><code>/calidad/preliberations/health/add</code></td>
      </tr>
      <tr>
        <td>Editar</td>
        <td>Editar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/calidad/preliberations/health/edit/:id</code></td>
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

El listado de preliberaciones de salud reúne el panel lateral **Filtrar**, las píldoras de estado y el selector de año. Los criterios se combinan entre sí y se aplican de forma reactiva.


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
        <td>Localiza la preliberación por número de permiso.</td>
      </tr>
      <tr>
        <td>Moto/Nave (<code>shipName</code>)</td>
        <td>Campo de texto</td>
        <td>Texto libre</td>
        <td>Busca por el nombre de la moto o nave.</td>
      </tr>
      <tr>
        <td>BL (<code>blNo</code>)</td>
        <td>Campo de texto</td>
        <td>Texto libre</td>
        <td>Filtra por número de conocimiento de embarque.</td>
      </tr>
      <tr>
        <td>Estado (<code>status</code>)</td>
        <td>Píldoras y selector del panel</td>
        <td>Todos, En proceso, Enviada, Aprobada, Rechazada</td>
        <td>Muestra solo las preliberaciones en el estado indicado.</td>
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


![Preliberación de salud — panel de filtros del listado](/img/screenshots/calidad/preliberaciones/salud-filtros.png)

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
        <td><code>/calidad/preliberations/health/add</code></td>
      </tr>
      <tr>
        <td>Edición</td>
        <td>Icono lápiz de la fila</td>
        <td>Administrador, Especialista o Logístico</td>
        <td><code>/calidad/preliberations/health/edit/:id</code></td>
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
      <tr>
        <td>Exportación</td>
        <td><strong>Generar Excel (.xlsx)</strong></td>
        <td>Roles con acceso de consulta al módulo</td>
        <td>Abre un diálogo de selección de campos.</td>
      </tr>
  </tbody>
</table>
</div>


La ruta alternativa `/logistic/preliberations/health/...` carga el mismo componente; el documento canónico permanece en Calidad.

![Preliberación de salud — fila del listado con las acciones disponibles](/img/screenshots/calidad/preliberaciones/salud-operaciones.png)

*Captura tomada del backoffice Agrimpex con la columna de acciones a la vista.*

## Formulario (alta y edición)

Las rutas `/calidad/preliberations/health/add` y `/calidad/preliberations/health/edit/:id` comparten el formulario. La cabecera muestra la terminal correspondiente (Mariel o Santiago) y el formulario se reparte en dos pestañas.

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
        <td>Fecha Solicitud (<code>requestDate</code>)</td>
        <td>Fecha</td>
        <td>Sí</td>
        <td>Campo obligatorio.</td>
      </tr>
      <tr>
        <td>Moto/Nave (<code>shipId</code>)</td>
        <td>Selector</td>
        <td>Sí</td>
        <td>Se elige la moto o nave del trámite.</td>
      </tr>
      <tr>
        <td>Fecha de Salida (<code>departureDate</code>)</td>
        <td>Fecha</td>
        <td>No</td>
        <td>No puede ser posterior a la fecha de llegada.</td>
      </tr>
      <tr>
        <td>Fecha de Arribo (<code>arrivalDate</code>)</td>
        <td>Fecha</td>
        <td>No</td>
        <td>«La fecha de llegada no puede ser anterior a la fecha de salida».</td>
      </tr>
      <tr>
        <td>Proveedor (<code>supplierId</code>)</td>
        <td>Selector</td>
        <td>No</td>
        <td>Proveedor de la mercancía.</td>
      </tr>
      <tr>
        <td>Estado (<code>status</code>)</td>
        <td>Selector</td>
        <td>No</td>
        <td>En proceso, Enviada, Aprobada o Rechazada.</td>
      </tr>
      <tr>
        <td>BL (<code>manifestNo</code>)</td>
        <td>Selector de BL</td>
        <td>Sí</td>
        <td>«Debe seleccionar un BL»; de él se derivan manifiesto, contenedores y cliente.</td>
      </tr>
      <tr>
        <td>Registro Sanitario (<code>sanitaryRegistryId</code>)</td>
        <td>Selector</td>
        <td>No</td>
        <td>Registro sanitario declarado.</td>
      </tr>
      <tr>
        <td>Clientes (<code>clientIds</code>)</td>
        <td>Selección múltiple</td>
        <td>No</td>
        <td>Clientes asociados al BL.</td>
      </tr>
  </tbody>
</table>
</div>


Dentro de esta pestaña se organizan además las secciones **Productos** (con **Adicionar Producto**; columnas Producto, Marca, Bultos, Peso Neto, País y Acción), **Certificados** y **Cliente**, este último cargado automáticamente desde el BL (Nombre, Contacto, Teléfono, Dirección, Lugar de Destino, Actividad) y la pestaña **Clientes** de precalificación, que avisa «No hay cliente seleccionado en Datos Generales» cuando no hay uno asignado.

### Pestaña Direcciones de Descarga

Requiere al menos una dirección (**Agregar Dirección**) con Licencia y su Vencimiento, Dirección descarga, Contacto Nombre, Contacto CI y Contacto Teléfono. La licencia seleccionada debe estar vigente («La licencia seleccionada no está vigente»).

**Validaciones adicionales:** debe seleccionarse al menos un contenedor («Debe seleccionar al menos un contenedor»), al menos un producto y al menos una dirección de descarga.

**Botones:** **Regresar** vuelve al listado, **Preview** / **Vista Previa del Documento** muestra el modelo, **Descargar PDF** obtiene el archivo y **Guardar** persiste el formulario (en edición, **Actualizar**).

![Preliberación de salud — pestaña Datos Generales del formulario](/img/screenshots/calidad/preliberaciones/salud-formulario-general.png)

![Preliberación de salud — pestaña Direcciones de Descarga del formulario](/img/screenshots/calidad/preliberaciones/salud-formulario-direcciones.png)

*Capturas tomadas del backoffice Agrimpex en la ruta de alta, una por pestaña.*
