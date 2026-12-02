---
sidebar_position: 7
source_route: /reports/customs-priorities
source_component: CustomsPrioritiesReportComponent
status: vigente
---

# Prioridades aduaneras

## Propósito

Lista cargas en trámite de aduana con cálculo de estadía.

## Acceso

- **Menú:** Reportes → Prioridades aduaneras
- **Ruta directa:** `/reports/customs-priorities`
- **Componente:** `CustomsPrioritiesReportComponent`

> Ruta restringida por `canMatch` a Administrador, Especialista, Logístico y Consultor.

## Captura

![prioridades-aduaneras — captura real](/img/screenshots/reportes/prioridades-aduaneras.png)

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
        <td>Identificador del contenedor.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Estado</td>
        <td>Estado aduanero.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Días</td>
        <td>Días en trámite.</td>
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
        <td>Administrador, Especialista, Logístico o Consultor</td>
        <td><code>/reports/customs-priorities</code></td>
      </tr>
      <tr>
        <td>Exportar Excel</td>
        <td>Exportar Excel</td>
        <td>Administrador, Especialista, Logístico o Consultor</td>
        <td><code>/reports/customs-priorities</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

`CustomsPrioritiesReportComponent` muestra el panel de filtros siempre visible encima de la tabla. Los cambios de los selectores se aplican al momento; el campo de texto requiere **Buscar** o la tecla Intro, y **Limpiar** restablece los criterios.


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
        <td>Buscar</td>
        <td>Campo de texto</td>
        <td>Contenedor o número de BL/AWB/Factura (placeholder «Contenedor o BL/AWB/Factura»).</td>
        <td>Localiza cargas por identificador; se aplica con <strong>Buscar</strong> o Intro.</td>
      </tr>
      <tr>
        <td>Tipo de carga</td>
        <td>Selector</td>
        <td><strong>Todos</strong>, <strong>Contenedor</strong>, <strong>Mercancía INBOND</strong> o <strong>Carga aérea</strong>.</td>
        <td>Restringe el listado al tipo de documento elegido.</td>
      </tr>
      <tr>
        <td>Especialista, Cliente, Proveedor, Naviera</td>
        <td>Selectores buscables (<code>ng-select</code>), con opción de vaciar</td>
        <td>Catálogos del entorno; placeholder de selección genérico.</td>
        <td>Limitan las cargas al especialista, cliente, proveedor u operador naviero seleccionado.</td>
      </tr>
      <tr>
        <td>Días desde / Días hasta</td>
        <td>Campos numéricos (<code>min="0"</code>)</td>
        <td>Enteros no negativos.</td>
        <td>Acotan el rango de días en trámite de aduana.</td>
      </tr>
  </tbody>
</table>
</div>


La tabla completa incluye **Contenedor**, **BL / AWB / Factura**, **Días**, **No. Manifiesto**, **Tipo**, **Naviera**, **Especialista**, **Cliente**, **Proveedor**, **Producto**, **No. de Desaduane**, **Fecha de entrega a la aduana**, **Estadía** y **Acción**; en pantallas estrechas se reduce a contenedor, documento, días, cliente, estadía y acción. La **Estadía** se calcula como `Días − parámetro «Cantidad días de entrega de la mercancía»`, con valor 0 para el parámetro cuando falta o no es numérico: verde si es negativa, amarilla si es 0 y roja si es positiva. El pie permite elegir registros por página; la paginación no cuenta como filtro.

El acceso está restringido por un guard `canMatch` a **Administrador, Especialista, Logístico y Consultor**. Calidad, que sí figura en la ACL general del módulo Reportes, no puede abrir esta ruta.

![Prioridades aduaneras — panel de filtros en el backoffice Agrimpex](/img/screenshots/reportes/prioridades-aduaneras-filtros.png)

*Captura tomada del backoffice Agrimpex con el panel de filtros visible.*

## Operaciones y estados

Las acciones de consulta y exportación están disponibles para los cuatro roles autorizados por el guard en `/reports/customs-priorities`.


<div class="table-wrapper">
<table>
  <caption>Operaciones y estados</caption>
  <thead>
    <tr>
      <th scope="col">Operación</th>
      <th scope="col">Control</th>
      <th scope="col">Condición y efecto</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Recargar</td>
        <td>Botón <strong>Recargar</strong></td>
        <td>Vuelve a consultar el listado con los filtros vigentes; se deshabilita durante la carga.</td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Botón <strong>Exportar</strong> y apartado <strong>Exportar prioridades de aduana</strong></td>
        <td>Se habilita con filas. El apartado desplegable permite elegir campos y la exportación genera el archivo con la selección; si no hay campos marcados se muestra un aviso.</td>
      </tr>
      <tr>
        <td>Buscar / Limpiar</td>
        <td>Botones del panel</td>
        <td>Aplican o restablecen los criterios de filtro.</td>
      </tr>
      <tr>
        <td>Ver detalle</td>
        <td>Icono de ojo de la columna <strong>Acción</strong></td>
        <td>Abre la hoja <strong>Detalle de la carga</strong> con identificación, tiempos y aduana, e información comercial; se cierra con <strong>Volver al listado</strong>.</td>
      </tr>
      <tr>
        <td>Ir al documento / desaduane</td>
        <td>Enlaces de <strong>BL / AWB / Factura</strong> y <strong>No. de Desaduane</strong></td>
        <td>Abren la edición de la entidad correspondiente cuando el registro dispone de identificador.</td>
      </tr>
  </tbody>
</table>
</div>


Si no hay cargas, el componente muestra **No existen cargas en trámite de aduana**; si los filtros no coinciden, **No existen cargas que coincidan con los criterios seleccionados**. Los días y la estadía de cada fila dependen del entorno y no se presentan como garantizados.

![Prioridades aduaneras — columna de acciones en el backoffice Agrimpex](/img/screenshots/reportes/prioridades-aduaneras-operaciones.png)

*Captura tomada del backoffice Agrimpex con la columna «Acción» y la estadía visibles.*
