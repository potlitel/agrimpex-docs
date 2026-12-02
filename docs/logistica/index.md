---
sidebar_position: 1
source_route: /logistic
source_component: LogisticPage
status: vigente
---

# Logística

## Propósito

Panel principal del módulo logístico y acceso a sus procesos; los permisos y preliberaciones se consultan en Calidad.

## Acceso

- **Menú:** Logística → Logística
- **Ruta directa:** `/logistic`
- **Componente:** `LogisticPage`

## Captura

![index — captura real](/img/screenshots/logistica/index.png)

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
        <td>Puerto</td>
        <td>Terminal activa seleccionada.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Contenedor</td>
        <td>Referencia del contenedor.</td>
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
        <td>Ir al dashboard</td>
        <td>Acceder</td>
        <td>Administrador, Especialista, Consultor o Logístico</td>
        <td><code>/logistic/import</code></td>
      </tr>
      <tr>
        <td>Ir a Calidad</td>
        <td>Acceder</td>
        <td>Administrador, Especialista, Consultor o Logístico</td>
        <td><code>/docs/calidad</code></td>
      </tr>
  </tbody>
</table>
</div>


## Mapa del módulo

`LogisticPage` es un contenedor con un único `router-outlet` montado en `/logistic`; protege la entrada con `AccessGuardCanWrite` y reparte la navegación en cuatro grupos. Las rutas vacía y comodín del contenedor raíz redirigen a `/logistic/import`, por lo que al abrir `/logistic` se muestra el panel «Control de Carga». Pueden consultar el módulo los roles Administrador, Especialista, Consultor y Logístico; las rutas `add` y `edit` exigen además permisos de escritura (Administrador, Especialista, Logístico o Calidad).


<div class="table-wrapper">
<table>
  <caption>Mapa del módulo</caption>
  <thead>
    <tr>
      <th scope="col">Grupo</th>
      <th scope="col">Rutas principales</th>
      <th scope="col">Rol</th>
      <th scope="col">Qué contiene</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Importación</td>
        <td><code>/logistic/import</code> y sus hijas <code>tc-mariel</code>, <code>puerto-santiago</code>, <code>no-devueltos</code>, <code>extraidos</code>, <code>recepcion-puerta</code>, <code>logs</code> y <code>stats</code>; <code>/logistic/excludes-containers</code></td>
        <td>Administrador, Especialista, Consultor o Logístico</td>
        <td>Panel de control de carga, carga de ficheros, registro de importaciones, estadísticas y contenedores de otra importadora.</td>
      </tr>
      <tr>
        <td>Control y contenedores</td>
        <td><code>/logistic/imports-control</code>, <code>/logistic/terminal-inventory</code>, <code>/logistic/navigating-containers/list</code>, <code>/logistic/return-cycle</code>, <code>/logistic/shipping-documents/list</code>, <code>/logistic/container-control</code>, <code>/logistic/daily-extractions</code>, <code>/logistic/extracted-containers</code></td>
        <td>Administrador, Especialista, Consultor o Logístico; el explorador de documentos en <code>/logistic/documents/explorer</code> exige Administrador, Especialista, Especialista Principal o Gerente Comex</td>
        <td>Consulta de contenedores por terminal, inventario, tránsito, retorno, documentos de embarque, trazabilidad y extracciones.</td>
      </tr>
      <tr>
        <td>Operaciones CRUD</td>
        <td><code>/logistic/delivery-orders</code>, <code>/logistic/inbond-goods</code>, <code>/logistic/extensions-requests</code>, <code>/logistic/desaduanes</code>, <code>/logistic/specialist-suppliers</code> y <code>/logistic/airs-freights</code>, cada una con <code>list</code>, <code>add</code> y <code>edit</code></td>
        <td>Consulta: Administrador, Especialista, Consultor o Logístico; alta y edición: Administrador, Especialista, Logístico o Calidad</td>
        <td>Seis pares listado/formulario para entregas, inbonds, prórrogas, desaduane, especialistas y fletes aéreos.</td>
      </tr>
      <tr>
        <td>Reportes</td>
        <td><code>/logistic/reports</code></td>
        <td>Administrador, Especialista, Consultor o Logístico</td>
        <td>Generación y exportación de estados de contenedores en Excel y PDF.</td>
      </tr>
  </tbody>
</table>
</div>


Los contenedores del enrutador declaran una ruta vacía con `pathMatch: 'full'` que redirige a `list`: ocurre en `specialist-suppliers`, `airs-freights`, `shipping-documents`, `delivery-orders`, `inbond-goods`, `extensions-requests`, `desaduanes` y `navigating-containers`. Así, `/logistic/shipping-documents` abre `/logistic/shipping-documents/list` y `/logistic/specialist-suppliers` abre su listado. Los grupos `import-permits` y `preliberations` redirigen primero a `cenasa` y `health` y, desde ahí, también a `list`. La edición usa dos convenciones: `edit/:id` por segmento en documentos de embarque, prórrogas, desaduane y permisos, frente a `edit?id=<id>` por parámetro de consulta en entregas, inbonds, especialistas y fletes aéreos.

![Logística — panel de importación del mapa del módulo](/img/screenshots/logistica/index-mapa-importacion.png)

*Captura tomada del backoffice Agrimpex: destino `/logistic/import` del grupo de importación.*

![Logística — inventario en terminal del mapa del módulo](/img/screenshots/logistica/index-mapa-contenedores.png)

*Captura tomada del backoffice Agrimpex: destino `/logistic/terminal-inventory` del grupo de contenedores.*

![Logística — listado operativo del mapa del módulo](/img/screenshots/logistica/index-mapa-crud.png)

*Captura tomada del backoffice Agrimpex: destino `/logistic/delivery-orders/list` del grupo de operaciones CRUD.*

![Logística — generador de reportes del mapa del módulo](/img/screenshots/logistica/index-mapa-reportes.png)

*Captura tomada del backoffice Agrimpex: destino `/logistic/reports` del grupo de reportes.*
