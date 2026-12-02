---
sidebar_position: 1
source_route: /settings
source_component: ConfigurationManagementPage
status: vigente
---

# Configuración

## Propósito

Área de parámetros generales, preferencias de notificación y tareas de administración.

## Acceso

- **Menú:** Configuración → Configuración
- **Ruta directa:** `/settings`
- **Componente:** `ConfigurationManagementPage`

## Captura

![index — captura real](/img/screenshots/configuracion/index.png)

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
        <td>Configuración General</td>
        <td>Datos globales de la empresa.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Preferencias de notificaciones</td>
        <td>Ajustes del usuario actual.</td>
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
        <td>Ir al formulario</td>
        <td>Acceder</td>
        <td>Todo usuario autenticado</td>
        <td><code>/settings/form</code></td>
      </tr>
      <tr>
        <td>Ir a sincronización</td>
        <td>Acceder</td>
        <td>Administrador</td>
        <td><code>/settings/recomplus-sync</code></td>
      </tr>
      <tr>
        <td>Ir a origen de parte</td>
        <td>Acceder</td>
        <td>Administrador</td>
        <td><code>/settings/origen-parte</code></td>
      </tr>
  </tbody>
</table>
</div>


## Mapa del módulo

Configuración no es una pantalla con controles propios: `/settings` carga `ConfigurationManagementPage`, un contenedor con `router-outlet` que solo delega en sus rutas hijas. El enrutador declara la ruta vacía (`''`, con `pathMatch: 'full'`) y la comodín (`**`) con `redirectTo: 'form'`, por lo que abrir `/settings` —o una subruta no reconocida— muestra `/settings/form`. El segmento `settings` está disponible para todo usuario autenticado; las dos subrutas de administración añaden un guard `canMatch` con `ROLE_ADMIN`.


<div class="table-wrapper">
<table>
  <caption>Mapa del módulo</caption>
  <thead>
    <tr>
      <th scope="col">Destino</th>
      <th scope="col">Ruta</th>
      <th scope="col">Rol requerido</th>
      <th scope="col">Componente</th>
      <th scope="col">Qué muestra</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Formulario general y preferencias</td>
        <td><code>/settings/form</code></td>
        <td>Todo usuario autenticado</td>
        <td><code>ConfigurationFormComponent</code></td>
        <td>Pestañas de parámetros de empresa, secuencias, operaciones, verificación y notificaciones.</td>
      </tr>
      <tr>
        <td>Sincronización Recomplus</td>
        <td><code>/settings/recomplus-sync</code></td>
        <td>Administrador (<code>canMatch</code>)</td>
        <td><code>RecomplusSyncLogListComponent</code></td>
        <td>Historial de sincronización con filtros, columnas y panel de detalle.</td>
      </tr>
      <tr>
        <td>Origen del parte diario</td>
        <td><code>/settings/origen-parte</code></td>
        <td>Administrador (<code>canMatch</code>)</td>
        <td><code>OrigenParteConfigComponent</code></td>
        <td>Ocho secciones plegables para el buzón y el procesamiento del parte.</td>
      </tr>
  </tbody>
</table>
</div>


![Formulario general — backoffice Agrimpex](/img/screenshots/configuracion/index-mapa-formulario.png)

*Captura tomada del backoffice Agrimpex; `/settings` redirige a esta pantalla.*

![Sincronización Recomplus — backoffice Agrimpex](/img/screenshots/configuracion/index-mapa-recomplus.png)

*Captura tomada del backoffice Agrimpex con el historial de sincronización.*

![Origen del parte — backoffice Agrimpex](/img/screenshots/configuracion/index-mapa-origen-parte.png)

*Captura tomada del backoffice Agrimpex con la configuración del origen del parte.*
