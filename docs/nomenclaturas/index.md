---
sidebar_position: 1
source_route: /management/nomenclatures
source_component: NomenclaturesComponent
status: vigente
---

# Nomencladores

## Propósito

Índice de los nomencladores activos disponibles para la gestión del sistema.

## Acceso

- **Menú:** Nomenclaturas → Nomencladores
- **Ruta directa:** `/management/nomenclatures`
- **Componente:** `NomenclaturesComponent`

## Captura

![index — captura real](/img/screenshots/nomenclaturas/index.png)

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
        <td>Nombre</td>
        <td>Nombre del nomenclador.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Descripción</td>
        <td>Uso del nomenclador.</td>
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
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures</code></td>
      </tr>
      <tr>
        <td>Seleccionar</td>
        <td>Seleccionar</td>
        <td>Administrador o Especialista</td>
        <td><code>/management/nomenclatures</code></td>
      </tr>
  </tbody>
</table>
</div>


## Mapa del módulo

`NomenclaturesComponent` es un contenedor con un único `router-outlet` montado en `/management/nomenclatures`. La entrada está protegida por `AccessGuardCanMatchFn`, que exige el segmento `nomenclatures`: lo tienen **Administrador** y **Especialista**; ningún otro rol puede abrir el módulo. El enrutador reparte los 33 nomencladores en cuatro grupos y, en cada uno, la ruta raíz (`/management/nomenclatures/<segmento>`) declara `{ path: '', redirectTo: 'list', pathMatch: 'full' }`, por lo que abrir la raíz del nomenclador muestra siempre su listado. La raíz del módulo, en cambio, redirige a `province`; ese grupo no está incluido en `NomenclaturesRoutes` y la ruta comodín devuelve a `nomenclatures`, de modo que la dirección base queda en un contenedor vacío: para trabajar hay que entrar en un `/list` concreto o elegir la opción del menú lateral.


<div class="table-wrapper">
<table>
  <caption>Mapa del módulo</caption>
  <thead>
    <tr>
      <th scope="col">Grupo</th>
      <th scope="col">Ruta de entrada</th>
      <th scope="col">Rol y alcance</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Básicos y de estado (12)</td>
        <td><code>/management/nomenclatures/currency/list</code> y análogos</td>
        <td>Consulta: Administrador o Especialista. Escritura: Administrador; Especialista puede actualizar operador, planta y estados del contenedor.</td>
      </tr>
      <tr>
        <td>Logísticos (6)</td>
        <td><code>/management/nomenclatures/port/list</code> y análogos</td>
        <td>Consulta: Administrador o Especialista. Alta, edición y eliminación: Administrador; Especialista solo con permiso de actualización del recurso.</td>
      </tr>
      <tr>
        <td>Comerciales (6)</td>
        <td><code>/management/nomenclatures/contract/list</code> y análogos</td>
        <td>Consulta: Administrador o Especialista. Solo se registra <code>list</code>: no hay alta ni edición.</td>
      </tr>
      <tr>
        <td>De apoyo (9)</td>
        <td><code>/management/nomenclatures/airport/list</code> y análogos</td>
        <td>Consulta: Administrador o Especialista. Escritura: Administrador en los nomencladores con formulario; <code>solicitud-compra</code> es de solo lectura.</td>
      </tr>
  </tbody>
</table>
</div>


Los segmentos de ruta de cada grupo son:

- **Básicos y de estado:** `currency`, `permit-type`, `container-type`, `area`, `cargo`, `country`, `county`, `state`, `containers-state`, `operator`, `loads-type` y `plant`.
- **Logísticos:** `product`, `sap`, `product-origin`, `port`, `shipper` y `airline`.
- **Comerciales:** `contract`, `oferta`, `client`, `supplier`, `management-type` y `product-line`.
- **De apoyo:** `airport`, `ship`, `download-address`, `solicitud-compra`, `manufacturer`, `brand`, `unit-of-measure`, `categoria` y `margen-comercial`.

La edición no sigue una única convención: la mayoría de los formularios abre `/edit?id=<id>` con el identificador en un parámetro de consulta, mientras que fabricante, marca, categoría y margen comercial usan `/edit/<id>` como segmento de ruta. En los siete nomencladores de solo listado no existe ninguna de las dos rutas.

![Nomenclaturas — listado del grupo de básicos](/img/screenshots/nomenclaturas/index-mapa-basicos.png)

*Captura tomada del backoffice Agrimpex: destino `/management/nomenclatures/currency/list` del grupo de nomencladores básicos.*

![Nomenclaturas — listado del grupo logístico](/img/screenshots/nomenclaturas/index-mapa-logisticos.png)

*Captura tomada del backoffice Agrimpex: destino `/management/nomenclatures/port/list` del grupo logístico.*

![Nomenclaturas — listado del grupo comercial](/img/screenshots/nomenclaturas/index-mapa-comerciales.png)

*Captura tomada del backoffice Agrimpex: destino `/management/nomenclatures/contract/list` del grupo comercial.*

![Nomenclaturas — listado del grupo de apoyo](/img/screenshots/nomenclaturas/index-mapa-apoyo.png)

*Captura tomada del backoffice Agrimpex: destino `/management/nomenclatures/airport/list` del grupo de apoyo.*
