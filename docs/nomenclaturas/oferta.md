---
sidebar_position: 17
source_route: /management/nomenclatures/oferta/list
source_component: OfertaListComponent
status: vigente
---

# Oferta

## Propósito

Gestiona el nomenclador oferta del sistema.

## Acceso

- **Menú:** Nomenclaturas → Oferta
- **Ruta directa:** `/management/nomenclatures/oferta/list`
- **Componente:** `OfertaListComponent`

> El frontend expone únicamente el listado de este nomenclador.

## Captura

![oferta — captura real](/img/screenshots/nomenclaturas/oferta.png)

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
        <td>Nombre</td>
        <td>Nombre del elemento de oferta.</td>
        <td>Sí</td>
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
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/oferta/list</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures/oferta/list</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El panel **Filtrar** ofrece siete criterios: **No. Oferta**, **No. Compra**, **Proveedor**, **Estado**, **Clasificación de Compra**, **Comercial** y **Combinada En**. **Estado** es un selector con Registrado, Pendiente de Revision, Aprobado, En Proceso y Reofertado. El panel se abre con el botón **Filtrar** y se cierra con **Limpiar**; no hay botón **Aplicar**, porque los cambios se reflejan al escribir. Junto al panel están la búsqueda genérica **Buscar**, el botón **Recargar** y, cuando el componente lo declara, la exportación **Generar Excel (.xlsx)** y el indicador de sincronización con Recomplus.

![Oferta — panel de filtros](/img/screenshots/nomenclaturas/oferta-filtros.png)

*Captura tomada del backoffice Agrimpex: panel **Filtrar** abierto en `/management/nomenclatures/oferta/list`.*

## Operaciones y estados

**Columnas visibles:** **No. Oferta**, **Estado**, **Proveedor**, **Moneda**, **Fecha de Oferta**, **Creado por**, **Sync** y **Acciones**.

La única acción por fila es el ojo, que despliega el detalle en una hoja lateral con **Cerrar**; también están el indicador de sincronización y **Generar Excel (.xlsx)**. El enrutador no registra formularios: `/oferta/list` es el único destino posible.


<div class="table-wrapper">
<table>
  <caption>Operaciones y estados</caption>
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
        <td>Consultar detalle</td>
        <td>Ver (ojo)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/oferta/list</code></td>
      </tr>
      <tr>
        <td>Exportar</td>
        <td>Generar Excel (.xlsx)</td>
        <td>Administrador o Especialista (botón sin control de rol)</td>
        <td><code>/management/nomenclatures/oferta/list</code></td>
      </tr>
  </tbody>
</table>
</div>




![Oferta — tabla y acciones del listado](/img/screenshots/nomenclaturas/oferta-operaciones.png)

*Captura tomada del backoffice Agrimpex: listado `/management/nomenclatures/oferta/list` con sus columnas y acciones.*

## Excepciones del nomenclador

No hay rutas `add` ni `edit` ni componente de formulario para ofertas. La edición y el alta no están disponibles en el frontend; solo se pueden filtrar, consultar y exportar las ofertas existentes.

![Oferta — listado sin operaciones de escritura](/img/screenshots/nomenclaturas/oferta-operaciones.png)

*Captura tomada del backoffice Agrimpex: `/management/nomenclatures/oferta/list`, único estado disponible en el frontend.*
