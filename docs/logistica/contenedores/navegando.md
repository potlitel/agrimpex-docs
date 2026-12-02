---
sidebar_position: 13
source_route: /logistic/navigating-containers/list
source_component: ContainerListComponent
status: vigente
---

# Contenedores en tránsito

## Propósito

Lista los contenedores en tránsito y permite gestionar sus documentos de embarque.

## Acceso

- **Menú:** Logística → Contenedores en tránsito
- **Ruta directa:** `/logistic/navigating-containers/list`
- **Componente:** `ContainerListComponent`

## Captura

![navegando — captura real](/img/screenshots/logistica/contenedores/navegando.png)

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
        <td>Contenedor</td>
        <td>Identificador del contenedor.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>No. BL</td>
        <td>Número de conocimiento de embarque.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Estado</td>
        <td>Estado de tránsito.</td>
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
        <td><code>/logistic/navigating-containers/list</code></td>
      </tr>
      <tr>
        <td>Añadir documento de embarque</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/logistic/navigating-containers/add-shipping-documents</code></td>
      </tr>
      <tr>
        <td>Editar documento de embarque</td>
        <td>Editar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/logistic/navigating-containers/edit-shipping-documents</code></td>
      </tr>
  </tbody>
</table>
</div>


## Control y trazabilidad

`/logistic/navigating-containers/list` restringe la consulta a los BL con estado `sailing`: los repositorios de Mariel y Santiago fijan ese valor en los filtros por defecto y lo mantienen al paginar. El conmutador de terminal cambia la fuente de datos sin alterar la ruta. El panel **Filtrar** ofrece **# Contenedor**, **No. BL**, **Especialista** y **Proveedor**, con búsqueda y recarga genéricas y exportación a Excel.

La tabla muestra **# Contenedor**, **No. BL**, **Especialista**, **Proveedor**, **Clientes** y **Productos** —con el recuento total de la lista de productos— y **Acciones**. El número de BL y el lápiz abren `/logistic/shipping-documents/edit/:blId?fromNavigating=true&container=…&blNumber=…`; el menú de puntos ofrece **Adicionar BL**, que lleva a `/logistic/navigating-containers/add-shipping-documents?container=…&blNumber=…&fromNavigating=true`, **Modificar BL**, **TC Mariel (General)** y **Panel de Auditoría**. La barra de herramientas permite **Documentos Embarque** para llegar al formulario compartido en modo alta. Las acciones de escritura se muestran solo para Administrador, Especialista o Logístico; la consulta está disponible para los roles habituales del módulo.

![Contenedores en tránsito — panel de filtros](/img/screenshots/logistica/contenedores/navegando-filtros.png)

*Captura tomada del backoffice Agrimpex: filtros de cargas en tránsito.*

![Contenedores en tránsito — acciones de la tabla](/img/screenshots/logistica/contenedores/navegando-operaciones.png)

*Captura tomada del backoffice Agrimpex: columna Acciones y enlaces al documento de embarque.*
