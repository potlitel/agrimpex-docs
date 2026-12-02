---
sidebar_position: 7
source_route: /dashboard
source_component: LayoutPage
status: vigente
---

# Plantilla de navegación

## Propósito

Describe la plantilla de menú lateral y barra superior del backoffice.

## Acceso

- **Menú:** Acerca del Sistema → Plantilla de navegación
- **Ruta directa:** `/dashboard`
- **Componente:** `LayoutPage`

## Captura

![layout — captura real](/img/screenshots/core/layout.png)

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
        <td>Menú lateral</td>
        <td>Navegación principal por módulos.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Barra superior</td>
        <td>Acciones globales del usuario.</td>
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

`LayoutPage` es el contenedor de las rutas autenticadas. Según `ThemeService.isSidebarTemplate` elige entre la plantilla de barra lateral —la que se observa por defecto— y la de barra superior; en ambos casos el contenido se compone de un `<router-outlet>` precedido por el breadcrumb y seguido por el pie.


<div class="table-wrapper">
<table>
  <caption>Estructura de la plantilla</caption>
  <thead>
    <tr>
      <th scope="col">Zona</th>
      <th scope="col">Elementos observados</th>
      <th scope="col">Función</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Barra superior</td>
        <td>Botón de apertura del menú («Open sidebar»), logotipo y nombre «Agrimpex Web Importaciones», buscador «Buscar secciones, acciones…» con atajo <code>Ctrl</code> + <code>K</code>, selector de tema (color y modo), campana de notificaciones y menú del usuario.</td>
        <td>Accesos globales y cambio de apariencia.</td>
      </tr>
      <tr>
        <td>Menú lateral</td>
        <td><code>app-aside-menu</code>, con «Dashboard» y los grupos «ADMINISTRACIÓN», «Grupo», «Usuario», «Nomencladores», «Importaciones», «Reportes», «Calidad», «Seguridad» y «Configuración».</td>
        <td>Navegación principal por módulos.</td>
      </tr>
      <tr>
        <td>Área de contenido</td>
        <td>Breadcrumb «Inicio › Dashboard» y el componente enrutado, por ejemplo los paneles de <code>/dashboard</code>.</td>
        <td>Muestra la pantalla activa sin recargar la plantilla.</td>
      </tr>
      <tr>
        <td>Menú del usuario</td>
        <td>Nombre, correo y distintivo de rol; «Mi perfil» (<code>Alt</code> + <code>P</code>), «Idioma», «Preferencias» (<code>Alt</code> + <code>S</code>) y «Salir» (<code>Alt</code> + <code>Q</code>).</td>
        <td>Acciones globales de la sesión.</td>
      </tr>
      <tr>
        <td>Pie</td>
        <td>«Acerca de», «Política de privacidad», «Términos de uso» y «Contacto».</td>
        <td>Enlaces informativos.</td>
      </tr>
  </tbody>
</table>
</div>


La visibilidad de las entradas del menú depende del rol: la directiva `isGranted` oculta los destinos declarados con `roles` —por ejemplo «Administración» y «Seguridad» para `ROLE_ADMIN`, y el enlace a `/verification` del menú— sin eliminar la ruta en sí. El ancho de la ventana cambia el estado del menú lateral entre `open`, `condensed` y `closed`, y el selector de tema permite los modos automático, claro y oscuro y varios colores de acento. Estos elementos forman parte de la plantilla común y no son páginas independientes.

![Plantilla de navegación — barra superior y menú lateral en `/dashboard`](/img/screenshots/core/layout-dashboard.png)

*Captura tomada del backoffice Agrimpex: `/dashboard` desplazado hasta el panel de sincronización Recomplus.*
