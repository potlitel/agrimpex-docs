---
sidebar_position: 8
source_route: /reports/arrived-enabled
source_component: ExportReportsComponent
status: vigente
---

# Exportación de reportes

## Propósito

Genera y exporta las variantes de reportes de arribos, precios, alertas y tendencias.

## Acceso

- **Menú:** Reportes → Exportación de reportes
- **Ruta directa:** `/reports/arrived-enabled`
- **Componente:** `ExportReportsComponent`

> Todas las variantes comparten `ExportReportsComponent`; no se documentan como páginas independientes.

## Captura

![exportacion — captura real](/img/screenshots/reportes/exportacion.png)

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
        <td>Tipo de Reporte</td>
        <td>Variante de exportación seleccionada.</td>
        <td>Sí</td>
      </tr>
      <tr>
        <td>Desde</td>
        <td>Fecha inicial del período.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Hasta</td>
        <td>Fecha final del período.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Columnas</td>
        <td>Columnas incluidas en la exportación.</td>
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
        <td>Generar</td>
        <td>Generar</td>
        <td>Administrador, Especialista, Calidad, Consultor o Logístico</td>
        <td><code>/reports/arrived-enabled</code></td>
      </tr>
      <tr>
        <td>Exportar Excel</td>
        <td>Exportar Excel</td>
        <td>Administrador, Especialista, Calidad, Consultor o Logístico</td>
        <td><code>/reports/arrived-enabled</code></td>
      </tr>
      <tr>
        <td>Exportar PDF</td>
        <td>Exportar PDF</td>
        <td>Administrador, Especialista, Calidad, Consultor o Logístico</td>
        <td><code>/reports/arrived-enabled</code></td>
      </tr>
      <tr>
        <td>Arribos Habilitados</td>
        <td>Generar</td>
        <td>Administrador, Especialista, Calidad, Consultor o Logístico</td>
        <td><code>/reports/arrived-enabled</code></td>
      </tr>
      <tr>
        <td>Arribos por Clientes</td>
        <td>Generar</td>
        <td>Administrador, Especialista, Calidad, Consultor o Logístico</td>
        <td><code>/reports/arrived-clients</code></td>
      </tr>
      <tr>
        <td>Arribos por Proveedores</td>
        <td>Generar</td>
        <td>Administrador, Especialista, Calidad, Consultor o Logístico</td>
        <td><code>/reports/arrived-suppliers</code></td>
      </tr>
      <tr>
        <td>Arribos por Producto</td>
        <td>Generar</td>
        <td>Administrador, Especialista, Calidad, Consultor o Logístico</td>
        <td><code>/reports/arrived-product</code></td>
      </tr>
      <tr>
        <td>Arribos por Tipo de Contenedor</td>
        <td>Generar</td>
        <td>Administrador, Especialista, Calidad, Consultor o Logístico</td>
        <td><code>/reports/arrived-container-type</code></td>
      </tr>
      <tr>
        <td>Precios por Tipo de Producto</td>
        <td>Generar</td>
        <td>Administrador, Especialista, Calidad, Consultor o Logístico</td>
        <td><code>/reports/price-product-type</code></td>
      </tr>
      <tr>
        <td>Precios por Origen</td>
        <td>Generar</td>
        <td>Administrador, Especialista, Calidad, Consultor o Logístico</td>
        <td><code>/reports/price-origin</code></td>
      </tr>
      <tr>
        <td>Precios por Proveedor</td>
        <td>Generar</td>
        <td>Administrador, Especialista, Calidad, Consultor o Logístico</td>
        <td><code>/reports/price-supplier</code></td>
      </tr>
      <tr>
        <td>Tendencias de Precios</td>
        <td>Generar</td>
        <td>Administrador, Especialista, Calidad, Consultor o Logístico</td>
        <td><code>/reports/price-trends</code></td>
      </tr>
      <tr>
        <td>Exportar a Excel precita</td>
        <td>Generar</td>
        <td>Administrador, Especialista, Calidad, Consultor o Logístico</td>
        <td><code>/reports/precita</code></td>
      </tr>
      <tr>
        <td>Alerta 24h sin identificación</td>
        <td>Generar</td>
        <td>Administrador, Especialista, Calidad, Consultor o Logístico</td>
        <td><code>/reports/alert-24h-no-id</code></td>
      </tr>
      <tr>
        <td>Alerta 24h post arribo</td>
        <td>Generar</td>
        <td>Administrador, Especialista, Calidad, Consultor o Logístico</td>
        <td><code>/reports/alert-24h-post-arrival</code></td>
      </tr>
      <tr>
        <td>Productos más importados</td>
        <td>Generar</td>
        <td>Administrador, Especialista, Calidad, Consultor o Logístico</td>
        <td><code>/reports/trends-top-products</code></td>
      </tr>
      <tr>
        <td>Tendencias por Origen</td>
        <td>Generar</td>
        <td>Administrador, Especialista, Calidad, Consultor o Logístico</td>
        <td><code>/reports/trends-origin</code></td>
      </tr>
      <tr>
        <td>Tendencias por Proveedor</td>
        <td>Generar</td>
        <td>Administrador, Especialista, Calidad, Consultor o Logístico</td>
        <td><code>/reports/trends-supplier</code></td>
      </tr>
  </tbody>
</table>
</div>


## Variantes de exportación

Las variantes no son páginas independientes: cada ruta declarada en el enrutador de Reportes carga el mismo `ExportReportsComponent`, que toma la variante del último segmento de la URL. La navegación lateral permite pasar de unas a otras —**Arribos**, **Precios**, **Tendencias** y las alertas— sin cambiar de componente. Todas están disponibles para **Administrador, Especialista, Calidad, Consultor o Logístico** según la ACL del segmento `reports`.


<div class="table-wrapper">
<table>
  <caption>Variantes de exportación</caption>
  <thead>
    <tr>
      <th scope="col">Familia</th>
      <th scope="col">Variantes y rutas</th>
      <th scope="col">Columnas de la tabla</th>
      <th scope="col">Rango de fechas</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Arribos</td>
        <td>Arribos Habilitados (<code>/reports/arrived-enabled</code>), por Clientes (<code>/reports/arrived-clients</code>), por Proveedores (<code>/reports/arrived-suppliers</code>), por Producto (<code>/reports/arrived-product</code>) y por Tipo de Contenedor (<code>/reports/arrived-container-type</code>)</td>
        <td>Dimensión elegida (Fecha de arribo, Cliente, Proveedor, Producto o Tipo de contenedor) y <strong>Cantidad</strong>.</td>
        <td>Obligatorio: <strong>Desde</strong> y <strong>Hasta</strong>; si falta alguna o <code>Desde</code> es posterior a <code>Hasta</code>, el componente muestra un aviso y no genera.</td>
      </tr>
      <tr>
        <td>Precios</td>
        <td>Precios por Tipo de Producto (<code>/reports/price-product-type</code>), por Origen (<code>/reports/price-origin</code>), por Proveedor (<code>/reports/price-supplier</code>) y Tendencias de Precios (<code>/reports/price-trends</code>)</td>
        <td>Dimensión (Tipo de producto, Origen, Proveedor o Período), <strong>Cantidad de ítems</strong>, <strong>Precio promedio</strong> y <strong>Total</strong> (opcional).</td>
        <td>No se exige.</td>
      </tr>
      <tr>
        <td>Precita</td>
        <td>Exportar a Excel precita (<code>/reports/precita</code>)</td>
        <td><strong>Contenedor</strong>, <strong>BL</strong>, <strong>No. Manifiesto</strong> (opcional) y <strong>Días</strong>.</td>
        <td>No se exige.</td>
      </tr>
      <tr>
        <td>Alertas</td>
        <td>Alerta 24h sin identificación (<code>/reports/alert-24h-no-id</code>) y Alerta 24h post arribo (<code>/reports/alert-24h-post-arrival</code>)</td>
        <td><strong>Contenedor</strong>, <strong>BL</strong>, <strong>No. Manifiesto</strong> (opcional) y <strong>Días</strong>; en la alerta post arribo también <strong>Horas</strong>.</td>
        <td>No se exige.</td>
      </tr>
      <tr>
        <td>Tendencias</td>
        <td>Productos más importados (<code>/reports/trends-top-products</code>), Tendencias por Origen (<code>/reports/trends-origin</code>) y Tendencias por Proveedor (<code>/reports/trends-supplier</code>)</td>
        <td><strong>Posición</strong>, dimensión (Producto, Origen o Proveedor) y valor (<strong>Cantidad importada</strong> o <strong>Cantidad</strong>).</td>
        <td>No se exige.</td>
      </tr>
  </tbody>
</table>
</div>


El botón **Generar** consulta los contenedores y calcula la variante activa; una vez generada aparece **Cancelar** y se habilita **Exportar Excel**, que abre el diálogo **Exportar Reporte**. En ese diálogo se eligen las columnas: los campos marcados como obligatorios (`*`) no se pueden desmarcar y se requieren al menos dos. El formato producido por el componente es Excel (XLSX), con las columnas seleccionadas y un nombre base derivado de la variante; la tabla de acciones publicada registra además **Exportar PDF**, pero en la pantalla vigente el único botón de exportación del componente es **Exportar Excel**. No se garantiza un archivo ni un contenido concreto: las filas y los totales dependen de los datos del entorno.

![Exportación — rango de fechas de arribo en el backoffice Agrimpex](/img/screenshots/reportes/exportacion-rango-fechas.png)

*Captura tomada del backoffice Agrimpex con el panel **Rango de fechas de arribo** de una variante de arribos.*

![Exportación — variantes compartidas en el backoffice Agrimpex](/img/screenshots/reportes/exportacion-variantes.png)

*Captura tomada del backoffice Agrimpex con la variante de arribos habilitados cargada en `ExportReportsComponent`.*

### Arribos Habilitados

Ruta `/reports/arrived-enabled`. Familia **Arribos**: contenedores arribados en el período con estado habilitado. Columnas: **Fecha de arribo** y **Cantidad**, ambas obligatorias en el diálogo de exportación. Exige **Desde** y **Hasta**; si falta alguna fecha o `Desde` es mayor que `Hasta`, se muestra un aviso. El botón **Generar** consulta los datos y, con resultados, se habilita **Exportar Excel**.

![Arribos Habilitados — backoffice Agrimpex](/img/screenshots/reportes/exportacion-variante-arribos-habilitados.png)

*Captura tomada del backoffice Agrimpex con la variante «Arribos Habilitados».*

### Arribos por Clientes

Ruta `/reports/arrived-clients`. Agrupa los arribados por cliente exclusivo del producto. Columnas: **Cliente** y **Cantidad**. Requiere el rango **Desde**/**Hasta** y comparte el panel de fechas, el botón **Generar** y el diálogo de columnas con las demás variantes de arribos.

![Arribos por Clientes — backoffice Agrimpex](/img/screenshots/reportes/exportacion-variante-arribos-clientes.png)

*Captura tomada del backoffice Agrimpex con la variante «Arribos por Clientes».*

### Arribos por Proveedores

Ruta `/reports/arrived-suppliers`. Agrupa los arribados por proveedor del BL. Columnas: **Proveedor** y **Cantidad**, con rango de fechas obligatorio y el mismo flujo de generación y exportación.

![Arribos por Proveedores — backoffice Agrimpex](/img/screenshots/reportes/exportacion-variante-arribos-proveedores.png)

*Captura tomada del backoffice Agrimpex con la variante «Arribos por Proveedores».*

### Arribos por Producto

Ruta `/reports/arrived-product`. Agrupa los arribados por producto. Columnas: **Producto** y **Cantidad**; exige **Desde** y **Hasta** antes de generar.

![Arribos por Producto — backoffice Agrimpex](/img/screenshots/reportes/exportacion-variante-arribos-producto.png)

*Captura tomada del backoffice Agrimpex con la variante «Arribos por Producto».*

### Arribos por Tipo de Contenedor

Ruta `/reports/arrived-container-type`. Agrupa los arribados por tipo de contenedor. Columnas: **Tipo de contenedor** y **Cantidad**, con rango de fechas obligatorio.

![Arribos por Tipo de Contenedor — backoffice Agrimpex](/img/screenshots/reportes/exportacion-variante-arribos-tipo-contenedor.png)

*Captura tomada del backoffice Agrimpex con la variante «Arribos por Tipo de Contenedor».*

### Precios por Tipo de Producto

Ruta `/reports/price-product-type`. Familia **Precios**: precios agrupados por tipo de producto. Columnas: **Tipo de producto**, **Cantidad de ítems**, **Precio promedio** y **Total** (opcional). No pide rango de fechas; **Generar** procesa directamente los datos disponibles.

![Precios por Tipo de Producto — backoffice Agrimpex](/img/screenshots/reportes/exportacion-variante-precios-tipo-producto.png)

*Captura tomada del backoffice Agrimpex con la variante «Precios por Tipo de Producto».*

### Precios por Origen

Ruta `/reports/price-origin`. Agrupa los precios por origen del BL. Columnas: **Origen**, **Cantidad de ítems**, **Precio promedio** y **Total** (opcional), sin rango de fechas.

![Precios por Origen — backoffice Agrimpex](/img/screenshots/reportes/exportacion-variante-precios-origen.png)

*Captura tomada del backoffice Agrimpex con la variante «Precios por Origen».*

### Precios por Proveedor

Ruta `/reports/price-supplier`. Agrupa los precios por proveedor del BL. Columnas: **Proveedor**, **Cantidad de ítems**, **Precio promedio** y **Total** (opcional), sin rango de fechas.

![Precios por Proveedor — backoffice Agrimpex](/img/screenshots/reportes/exportacion-variante-precios-proveedor.png)

*Captura tomada del backoffice Agrimpex con la variante «Precios por Proveedor».*

### Tendencias de Precios

Ruta `/reports/price-trends`. Serie temporal del precio promedio según fecha de arribo. Columnas: **Período**, **Cantidad de ítems**, **Precio promedio** y **Total** (opcional). No exige fechas: la agrupación por período ya viene definida en la configuración de la variante.

![Tendencias de Precios — backoffice Agrimpex](/img/screenshots/reportes/exportacion-variante-precios-tendencias.png)

*Captura tomada del backoffice Agrimpex con la variante «Tendencias de Precios».*

### Exportar a Excel precita

Ruta `/reports/precita`. Familia **Precita**: contenedores en estado Precita o Transferencia. Columnas: **Contenedor**, **BL**, **No. Manifiesto** (opcional) y **Días**. No pide rango de fechas y usa el mismo diálogo de exportación por columnas.

![Exportar a Excel precita — backoffice Agrimpex](/img/screenshots/reportes/exportacion-variante-precita.png)

*Captura tomada del backoffice Agrimpex con la variante «Exportar a Excel precita».*

### Alerta 24h sin identificación

Ruta `/reports/alert-24h-no-id`. Familia **Alertas**: contenedores con un día o más sin identificación aduanal. Columnas: **Contenedor**, **BL**, **No. Manifiesto** (opcional) y **Días sin identificación**. Sin rango de fechas.

![Alerta 24h sin identificación — backoffice Agrimpex](/img/screenshots/reportes/exportacion-variante-alerta-24h-no-id.png)

*Captura tomada del backoffice Agrimpex con la variante «Alerta 24h sin identificación».*

### Alerta 24h post arribo

Ruta `/reports/alert-24h-post-arrival`. Contenedores con 24 horas o más desde su arribo. Columnas: **Contenedor**, **BL**, **No. Manifiesto** (opcional), **Días** y **Horas**; es la única variante de alerta que añade la columna de horas.

![Alerta 24h post arribo — backoffice Agrimpex](/img/screenshots/reportes/exportacion-variante-alerta-24h-post-arribo.png)

*Captura tomada del backoffice Agrimpex con la variante «Alerta 24h post arribo».*

### Productos más importados

Ruta `/reports/trends-top-products`. Familia **Tendencias**: ranking descendente de productos por cantidad importada. Columnas: **Posición**, **Producto** y **Cantidad importada**. Sin rango de fechas.

![Productos más importados — backoffice Agrimpex](/img/screenshots/reportes/exportacion-variante-tendencias-top-productos.png)

*Captura tomada del backoffice Agrimpex con la variante «Productos más importados».*

### Tendencias por Origen

Ruta `/reports/trends-origin`. Ranking descendente de orígenes por cantidad de contenedores. Columnas: **Posición**, **Origen** y **Cantidad**.

![Tendencias por Origen — backoffice Agrimpex](/img/screenshots/reportes/exportacion-variante-tendencias-origen.png)

*Captura tomada del backoffice Agrimpex con la variante «Tendencias por Origen».*

### Tendencias por Proveedor

Ruta `/reports/trends-supplier`. Ranking descendente de proveedores por cantidad de contenedores. Columnas: **Posición**, **Proveedor** y **Cantidad**. Cierra el conjunto de variantes que comparten `ExportReportsComponent`.

![Tendencias por Proveedor — backoffice Agrimpex](/img/screenshots/reportes/exportacion-variante-tendencias-proveedor.png)

*Captura tomada del backoffice Agrimpex con la variante «Tendencias por Proveedor».*
