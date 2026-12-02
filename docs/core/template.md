---
sidebar_position: 8
source_route: /dashboard
source_component: TemplateSidebarComponent
status: vigente
---

# Componentes de plantilla

## Propósito

Referencia técnica de los componentes de plantilla reutilizados en el backoffice.

## Acceso

- **Menú:** Acerca del Sistema → Componentes de plantilla
- **Ruta directa:** `/dashboard`
- **Componente:** `TemplateSidebarComponent`

## Captura

![template — captura real](/img/screenshots/core/template.png)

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
        <td>Componente</td>
        <td>Componente compartido de la plantilla.</td>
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
        <td>Ver ejemplo</td>
        <td>Acceder</td>
        <td>Todo usuario autenticado</td>
        <td><code>/dashboard</code></td>
      </tr>
  </tbody>
</table>
</div>



## Estructura de la plantilla

`TemplateSidebarComponent` y `TemplateTopbarComponent` son las dos carcasas reutilizables de `LayoutPage`. La variante de barra lateral —la activa por defecto— ensambla `app-aside-menu`, `app-breadcrumb`, el `<router-outlet>`, `app-footer`, el buscador de la paleta de comandos, `app-theme-selector`, `app-notification-bell` y `app-user-menu`. La variante de barra superior sustituye el menú lateral por `app-top-menu` y mantiene el resto de componentes. Ninguno de estos componentes constituye una página navegable: aparecen repetidos en cada ruta autenticada.


<div class="table-wrapper">
<table>
  <caption>Estructura de la plantilla</caption>
  <thead>
    <tr>
      <th scope="col">Componente</th>
      <th scope="col">Común a ambas variantes</th>
      <th scope="col">Varía según</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td><code>app-aside-menu</code> / <code>app-top-menu</code></td>
        <td>No: cada plantilla usa uno.</td>
        <td>Roles declarados en <code>NAVIGATION_CONFIG</code> a través de la directiva <code>isGranted</code>.</td>
      </tr>
      <tr>
        <td><code>app-breadcrumb</code></td>
        <td>Sí</td>
        <td>Ruta activa (<code>Inicio › Dashboard</code>, <code>Inicio › Acerca de</code>, etc.).</td>
      </tr>
      <tr>
        <td><code>app-footer</code></td>
        <td>Sí</td>
        <td>Entrada <code>showLinks</code>: las páginas autenticadas muestran los cuatro enlaces legales; la verificación pública los oculta.</td>
      </tr>
      <tr>
        <td><code>app-theme-selector</code></td>
        <td>Sí</td>
        <td>Color y modo (<code>ThemeService</code>): automático, claro u oscuro.</td>
      </tr>
      <tr>
        <td><code>app-notification-bell</code> y <code>app-user-menu</code></td>
        <td>Sí</td>
        <td>Datos de la sesión y rol del usuario.</td>
      </tr>
      <tr>
        <td>Paleta de comandos (<code>Buscar secciones, acciones…</code>)</td>
        <td>Sí</td>
        <td>Atajo <code>Ctrl</code> + <code>K</code> y catálogo de destinos permitidos.</td>
      </tr>
  </tbody>
</table>
</div>


Los componentes comunes no cambian de naturaleza entre módulos; lo que varía es su visibilidad y contenido. La directiva `isGranted` oculta entradas del menú reservadas a `ROLE_ADMIN` —como «Administración» o el acceso a `/verification`—, mientras que el selector de tema modifica colores y modo sin alterar la estructura. El menú lateral adopta además los estados `open`, `condensed` y `closed` según el ancho de la ventana. Por eso `intro`, `core/layout` y esta página comparten `/dashboard`: las tres se apoyan en la misma plantilla y se diferencian por el panel visible y el desplazamiento de la captura, no por ser páginas distintas del backoffice.

![Componentes de plantilla — paneles documentales en `/dashboard`](/img/screenshots/core/template-componentes.png)

*Captura tomada del backoffice Agrimpex: `/dashboard` desplazado hasta «Gestión documental» y «Alertas de contenedores».*
