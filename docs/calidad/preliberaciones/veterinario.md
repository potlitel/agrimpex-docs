---
sidebar_position: 6
source_route: /calidad/preliberations/veterinary/list
source_component: VeterinaryPreliberationListComponent
status: vigente
---

# Preliberación veterinaria

## Propósito

Gestiona preliberación veterinaria del módulo Calidad.

## Acceso

- **Menú:** Calidad → Preliberación veterinaria
- **Ruta directa:** `/calidad/preliberations/veterinary/list`
- **Componente:** `VeterinaryPreliberationListComponent`

> Pantalla alcanzable también desde `/logistic/preliberations/veterinary/list`; el documento canónico vive en Calidad.

## Captura

![veterinario — captura real](/img/screenshots/calidad/preliberaciones/veterinario.png)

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
        <td><code>/calidad/preliberations/veterinary/add</code></td>
      </tr>
      <tr>
        <td>Editar</td>
        <td>Editar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/calidad/preliberations/veterinary/edit/:id</code></td>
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

El listado de preliberaciones veterinarias ofrece el panel lateral **Filtrar**, píldoras de estado y selector de año. Los filtros se combinan y se aplican de forma reactiva.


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
        <td>Buque/Vuelo (<code>shipName</code>)</td>
        <td>Campo de texto</td>
        <td>Texto libre</td>
        <td>Busca por motonave, buque o vuelo.</td>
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
        <td>Todos, En proceso, Enviada, Pendiente, Aprobado, Rechazado</td>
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


![Preliberación veterinaria — panel de filtros del listado](/img/screenshots/calidad/preliberaciones/veterinario-filtros.png)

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
        <td><code>/calidad/preliberations/veterinary/add</code></td>
      </tr>
      <tr>
        <td>Edición</td>
        <td>Icono lápiz de la fila</td>
        <td>Administrador, Especialista o Logístico</td>
        <td><code>/calidad/preliberations/veterinary/edit/:id</code></td>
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
        <td>Genera el modelo PDF de la preliberación veterinaria.</td>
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


La ruta alternativa `/logistic/preliberations/veterinary/...` carga el mismo componente; el documento canónico permanece en Calidad.

![Preliberación veterinaria — fila del listado con las acciones disponibles](/img/screenshots/calidad/preliberaciones/veterinario-operaciones.png)

*Captura tomada del backoffice Agrimpex con la columna de acciones a la vista.*

## Formulario (alta y edición)

Las rutas `/calidad/preliberations/veterinary/add` y `/calidad/preliberations/veterinary/edit/:id` comparten el formulario, distribuido en tres pestañas (Datos Generales, Productos y Cliente) con la terminal Mariel o Santiago en la cabecera.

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
        <td>Tipo de servicio (<code>serviceType</code>)</td>
        <td>Selector</td>
        <td>Sí</td>
        <td>Define el tipo de preliberación.</td>
      </tr>
      <tr>
        <td>Fecha (<code>requestDate</code>)</td>
        <td>Fecha</td>
        <td>Sí</td>
        <td>Campo obligatorio.</td>
      </tr>
      <tr>
        <td>Motonave (Buque) (<code>shipId</code>)</td>
        <td>Selector</td>
        <td>Sí</td>
        <td>Embarcación del trámite.</td>
      </tr>
      <tr>
        <td>País de Procedencia (<code>countryId</code>)</td>
        <td>Selector</td>
        <td>Sí</td>
        <td>País de origen declarado.</td>
      </tr>
      <tr>
        <td>BL (<code>manifestNo</code>)</td>
        <td>Selector de BL</td>
        <td>Sí</td>
        <td>«Debe seleccionar un BL»; de él dependen contenedores y clientes.</td>
      </tr>
      <tr>
        <td>Consignado por (<code>consignedBy</code>)</td>
        <td>Texto</td>
        <td>No</td>
        <td>Placeholder: «Escriba el consignatario».</td>
      </tr>
      <tr>
        <td>Portado por (<code>carriedBy</code>)</td>
        <td>Texto</td>
        <td>No</td>
        <td>Placeholder: «Escriba el porteador».</td>
      </tr>
      <tr>
        <td>No. Permiso (<code>permitNo</code>)</td>
        <td>Texto</td>
        <td>No</td>
        <td>Número asignado a la preliberación.</td>
      </tr>
      <tr>
        <td>Solicita (<code>solicitanteId</code>)</td>
        <td>Selector</td>
        <td>No</td>
        <td>Solicitante del trámite.</td>
      </tr>
      <tr>
        <td>Estado (<code>status</code>)</td>
        <td>Selector</td>
        <td>No</td>
        <td>Estado de la preliberación.</td>
      </tr>
      <tr>
        <td>Contenedores del BL (<code>containerIds</code>)</td>
        <td>Selección múltiple</td>
        <td>Sí</td>
        <td>«Debe seleccionar al menos un contenedor»; se cargan al elegir el BL.</td>
      </tr>
      <tr>
        <td>Permiso de Importación (<code>importPermitNo</code>)</td>
        <td>Texto</td>
        <td>No</td>
        <td>Se muestra junto a su vigencia y productos autorizados.</td>
      </tr>
  </tbody>
</table>
</div>


También se registran los **Certificados Veterinarios** y **Certificados de Calidad** (al menos uno de cada tipo), mediante **Adicionar Certificado Veterinario** y **Adicionar Certificado de Calidad**.

### Pestaña Productos

Tabla #2 de productos con **Adicionar Producto**: Producto, UM, Unidades, Peso (KG), Proveedor, Productor / No. Establecimiento, Condado y Estado. Las cantidades y el peso neto deben ser mayores que 0.

### Pestaña Cliente

Los clientes y sus direcciones de descarga se cargan desde el BL. Incluye la Tabla #1 de **Formas de gestión** (**Adicionar Forma de Gestión**, con nombre del negocio, entidad o responsable comercial) y la Tabla #2 de **Licencias** (**Adicionar Licencia**, con Vencimiento Licencia, Dirección descarga, Actividad y Teléfono). Es obligatorio seleccionar al menos un cliente (`clientId`).

**Botones:** **Regresar** vuelve al listado, **Preview** / **Vista Previa del Documento** muestra el modelo, **Descargar PDF** obtiene el archivo y **Guardar** persiste el formulario (en edición, **Actualizar**).

![Preliberación veterinaria — pestaña Datos Generales del formulario](/img/screenshots/calidad/preliberaciones/veterinario-formulario-general.png)

![Preliberación veterinaria — pestaña Productos del formulario](/img/screenshots/calidad/preliberaciones/veterinario-formulario-productos.png)

![Preliberación veterinaria — pestaña Cliente del formulario](/img/screenshots/calidad/preliberaciones/veterinario-formulario-cliente.png)

*Capturas tomadas del backoffice Agrimpex en la ruta de alta, una por pestaña.*
