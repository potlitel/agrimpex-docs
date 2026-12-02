---
sidebar_position: 3
source_route: /settings/recomplus-sync
source_component: RecomplusSyncLogListComponent
status: vigente
---

# Sincronización Recomplus

## Propósito

Consulta el historial de sincronización con Recomplus.

## Acceso

- **Menú:** Configuración → Sincronización Recomplus
- **Ruta directa:** `/settings/recomplus-sync`
- **Componente:** `RecomplusSyncLogListComponent`

> Subruta exclusiva de administrador según `canMatch`.

## Captura

![recomplus-sync — captura real](/img/screenshots/configuracion/recomplus-sync.png)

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
        <td>Recurso</td>
        <td>Nomenclador sincronizado.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Fase</td>
        <td>Fase del proceso.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Última sincronización</td>
        <td>Fecha del último intento.</td>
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
        <td>Administrador</td>
        <td><code>/settings/recomplus-sync</code></td>
      </tr>
      <tr>
        <td>Recargar</td>
        <td>Recargar</td>
        <td>Administrador</td>
        <td><code>/settings/recomplus-sync</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

La ruta `/settings/recomplus-sync` exige `ROLE_ADMIN` mediante `canMatch`. El botón **Filtrar** abre el panel con tres criterios:


<div class="table-wrapper">
<table>
  <caption>Filtros del listado</caption>
  <thead>
    <tr>
      <th scope="col">Filtro</th>
      <th scope="col">Control</th>
      <th scope="col">Efecto</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Recurso</td>
        <td>Campo de texto</td>
        <td>Localiza el nomenclador sincronizado por su nombre.</td>
      </tr>
      <tr>
        <td>Estado</td>
        <td>Lista desplegable</td>
        <td>Reduce el historial al estado de sincronización seleccionado.</td>
      </tr>
      <tr>
        <td>Disparado por</td>
        <td>Campo de texto</td>
        <td>Busca el usuario que originó la ejecución.</td>
      </tr>
  </tbody>
</table>
</div>


**Limpiar** retira los criterios activos y **Close** cierra el panel; **Recargar** vuelve a consultar el historial. Los recursos, estados y recuentos mostrados dependen de los datos del entorno.

![Panel de filtros — backoffice Agrimpex](/img/screenshots/configuracion/recomplus-sync-filtros.png)

*Captura tomada del backoffice Agrimpex con el panel de filtros abierto.*

## Operaciones y estados

El historial de `RecomplusSyncLogListComponent` muestra las columnas **Recurso**, **Estado** (insignia con el resultado), **Fecha**, **Disparado por**, **Total**, **Fallidos** y **Acciones**. El buscador general de la tabla filtra filas, **Recargar** vuelve a consultar el historial y el selector de tamaño de página decide cuántas filas se muestran.

En **Acciones**, el botón de ojo abre un panel lateral de detalle con **Información General** (recurso, estado, inicio, fin, disparado por y creado), **Resultados** (creados, actualizados, total, fallidos y duración) y, cuando existen, **Errores** y **Mensaje Fatal**. **Cerrar** cierra el panel. No se prometen estados ni recuentos concretos: dependen de cada ejecución.

![Historial de sincronización — backoffice Agrimpex](/img/screenshots/configuracion/recomplus-sync-operaciones.png)

*Captura tomada del backoffice Agrimpex con el historial de sincronización.*
