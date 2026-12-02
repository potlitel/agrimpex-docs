---
sidebar_position: 1
source_route: /dashboard
source_component: DashboardPage
status: vigente
---

# Introducción

## Propósito

Presentación general del manual y del ciclo operativo cubierto por el backoffice.

## Acceso

- **Menú:** Acerca del Sistema → Introducción
- **Ruta directa:** `/dashboard`
- **Componente:** `DashboardPage`

## Captura

![intro — captura real](/img/screenshots/intro.png)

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
        <td>Módulos</td>
        <td>Nueve áreas funcionales del manual.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Pantallas</td>
        <td>Listados, formularios y dashboards documentados.</td>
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
        <td>Comenzar</td>
        <td>Acceder</td>
        <td>Todo usuario autenticado</td>
        <td><code>/docs/autenticacion/index</code></td>
      </tr>
  </tbody>
</table>
</div>



## Mapa del manual

El manual documenta 113 pantallas del backoffice Agrimpex repartidas en diez categorías del menú lateral. Nueve son áreas funcionales del ciclo operativo —Autenticación (4 pantallas), Administración (6), Logística (33), Nomenclaturas (34), Seguridad (5), Reportes (8), Calidad (7), Configuración (4) y Perfil (3)— y la décima, Acerca del Sistema (9), reúne las páginas transversales a las que pertenece esta introducción.

El recorrido de lectura sugerido comienza en el acceso y avanza hacia los módulos operativos, dejando las referencias transversales para el final:


<div class="table-wrapper">
<table>
  <caption>Mapa del manual</caption>
  <thead>
    <tr>
      <th scope="col">Orden</th>
      <th scope="col">Área</th>
      <th scope="col">Aportación al recorrido</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>1</td>
        <td>Autenticación</td>
        <td>Inicio de sesión, recuperación de clave y nueva contraseña; puerta de entrada al sistema.</td>
      </tr>
      <tr>
        <td>2</td>
        <td>Perfil</td>
        <td>Resultado de la sesión: indicadores, preferencias de visualización y cambio de clave.</td>
      </tr>
      <tr>
        <td>3</td>
        <td>Administración</td>
        <td>Usuarios, grupos y asistente IA; base de identidades y permisos.</td>
      </tr>
      <tr>
        <td>4</td>
        <td>Nomenclaturas</td>
        <td>Catálogos de apoyo (moneda, cliente, producto, puertos, aerolíneas y otros) que alimentan los formularios operativos.</td>
      </tr>
      <tr>
        <td>5</td>
        <td>Logística</td>
        <td>Importación, inventario de contenedores, entregas, inbonds, desaduanes y reportes operativos.</td>
      </tr>
      <tr>
        <td>6</td>
        <td>Calidad</td>
        <td>Permisos de importación y preliberaciones CENASA, fitosanitario e INHEM.</td>
      </tr>
      <tr>
        <td>7</td>
        <td>Seguridad</td>
        <td>Trazabilidad, verificación de documentos y notificaciones.</td>
      </tr>
      <tr>
        <td>8</td>
        <td>Reportes</td>
        <td>Consultas por fecha, estado y especialista, monitorización y exportaciones.</td>
      </tr>
      <tr>
        <td>9</td>
        <td>Configuración</td>
        <td>Parámetros generales, secuencias, preferencias de notificación y sincronización Recomplus.</td>
      </tr>
  </tbody>
</table>
</div>


Después de ese recorrido, Acerca del Sistema cierra el manual con la plantilla de navegación, los componentes compartidos, las páginas informativas del pie, los estados de error y la verificación pública. `intro`, `core/layout` y `core/template` comparten la ruta `/dashboard`: las capturas de esta sección se distinguen por desplazamiento vertical y muestran distintos paneles del mismo escritorio.

![Introducción — indicadores de inventario en el mapa del manual](/img/screenshots/intro-mapa-modulos.png)

*Captura tomada del backoffice Agrimpex: `/dashboard`, indicadores de inventario en terminal.*

![Introducción — paneles documentales en el mapa del manual](/img/screenshots/intro-mapa-recorrido.png)

*Captura tomada del backoffice Agrimpex: `/dashboard`, salud documental y gestión documental.*
