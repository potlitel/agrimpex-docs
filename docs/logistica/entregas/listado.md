---
sidebar_position: 21
source_route: /logistic/delivery-orders/list
source_component: DeliveryOrderListComponent
status: vigente
---

# Listado de entregas

## Propósito

Busca y administra las órdenes de entrega de contenedores.

## Acceso

- **Menú:** Logística → Listado de entregas
- **Ruta directa:** `/logistic/delivery-orders/list`
- **Componente:** `DeliveryOrderListComponent`

## Captura

![listado — captura real](/img/screenshots/logistica/entregas/listado.png)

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
        <td>No Orden</td>
        <td>Número de orden de entrega.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Proveedor</td>
        <td>Proveedor del BL.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Especialista</td>
        <td>Especialista asignado.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Estado</td>
        <td>Estado de la orden.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Productos</td>
        <td>Productos declarados.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Cliente</td>
        <td>Cliente del producto.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Contenedor</td>
        <td>Contenedor asociado.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>No. BL</td>
        <td>Conocimiento de embarque.</td>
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
        <td>Buscar</td>
        <td>Buscar</td>
        <td>Administrador, Especialista, Consultor o Logístico</td>
        <td><code>/logistic/delivery-orders/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador, Especialista, Consultor o Logístico</td>
        <td><code>/logistic/delivery-orders/list</code></td>
      </tr>
      <tr>
        <td>Añadir</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/logistic/delivery-orders/list/add</code></td>
      </tr>
      <tr>
        <td>Eliminar</td>
        <td>Eliminar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/logistic/delivery-orders/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Exportar Excel</td>
        <td>Administrador, Especialista, Consultor o Logístico</td>
        <td><code>/logistic/delivery-orders/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

`/logistic/delivery-orders/list` ofrece un conmutador **Mariel / Santiago** que cambia el repositorio y muestra el logotipo de la terminal. El panel **Filtrar** combina **No Orden**, **Proveedor**, **Especialista**, **Estado** —`En proceso`, `Enviada`, `Tramitada`—, **Productos**, un rango de **Fecha**, **Cliente**, **Contenedor** y **No. BL**. Los rangos parciales se ignoran y los campos vacíos se descartan; hay búsqueda y recarga genéricas y **Generar Excel (.xlsx)**.

![Entregas — panel de filtros](/img/screenshots/logistica/entregas/listado-filtros.png)

*Captura tomada del backoffice Agrimpex: filtros del listado de entregas.*

## Operaciones y estados

La tabla muestra **#**, **No. Orden P.**, **Fecha**, **Proveedor**, **Estado de completación**, **Contenedor**, **No. BL**, **Especialista**, **No. Solicitud**, **Cliente**, **Productos** y **Acciones**. «Estado de completación» resume con distintivos ✅/⏳ si la oferta y el embarque están completos. Las acciones son: ojo para la ficha, **Vista Previa PDF**, edición con lápiz —solo para Administrador, Especialista o Logístico— que abre `/logistic/delivery-orders/edit?id=<id>&port=<terminal>`, y eliminación con el mismo rol. Los estados del trámite son **En proceso**, **Enviada** y **Tramitada**.

![Entregas — acciones de la tabla](/img/screenshots/logistica/entregas/listado-operaciones.png)

*Captura tomada del backoffice Agrimpex: columna Acciones y estado de completación.*

## Formulario (alta y edición)

La edición usa `edit?id=<id>` por parámetro de consulta, con el puerto también en la consulta, y el alta usa `/logistic/delivery-orders/add`. El formulario comparte campo de número de orden con la edición y organiza los datos en las pestañas **Datos de la Oferta** y **Datos del Embarque**; ambas se marcan con punto verde o rojo según estén completas.

![Entregas — acceso al formulario desde el listado](/img/screenshots/logistica/entregas/listado-operaciones.png)

*Captura tomada del backoffice Agrimpex: botón de edición que abre el formulario con `id` por parámetro de consulta.*
