---
sidebar_position: 1
source_route: /profile
source_component: UserProfilePage
status: vigente
---

# Perfil

## Propósito

Muestra los datos del usuario autenticado y enlaza sus preferencias y clave.

## Acceso

- **Menú:** Perfil → Perfil
- **Ruta directa:** `/profile`
- **Componente:** `UserProfilePage`

## Captura

![index — captura real](/img/screenshots/perfil/index.png)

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
        <td>Nombre del usuario.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Usuario</td>
        <td>Nombre de usuario.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Email</td>
        <td>Correo electrónico.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Rol</td>
        <td>Rol asignado.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Último acceso</td>
        <td>Fecha del último ingreso.</td>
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
        <td>Ir a preferencias</td>
        <td>Acceder</td>
        <td>Todo usuario autenticado</td>
        <td><code>/profile/preferences</code></td>
      </tr>
      <tr>
        <td>Cambiar contraseña</td>
        <td>Acceder</td>
        <td>Todo usuario autenticado</td>
        <td><code>/profile/change-password</code></td>
      </tr>
  </tbody>
</table>
</div>


## Mapa del módulo

`UserProfilePage` es un contenedor con un único `router-outlet`: no tiene formulario ni controles propios. El enrutador de `pages/user-profile/routes.ts` monta tres destinos bajo `/profile`. La ruta vacía y la ruta comodín redirigen a `overview`, por lo que al abrir `/profile` se termina en `/profile/overview`. Ninguna rama declara un guard de rol: las tres están disponibles para cualquier usuario con sesión válida.


<div class="table-wrapper">
<table>
  <caption>Mapa del módulo</caption>
  <thead>
    <tr>
      <th scope="col">Destino</th>
      <th scope="col">Ruta</th>
      <th scope="col">Rol</th>
      <th scope="col">Contenido</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Detalles</td>
        <td><code>/profile</code> → <code>/profile/overview</code></td>
        <td>Todo usuario autenticado</td>
        <td>Identidad del usuario, indicadores personales y widgets comunes o condicionados por rol.</td>
      </tr>
      <tr>
        <td>Preferencias</td>
        <td><code>/profile/preferences</code></td>
        <td>Todo usuario autenticado</td>
        <td>Tres grupos de vistas: visualización, control de importaciones y prioridades aduaneras.</td>
      </tr>
      <tr>
        <td>Cambiar contraseña</td>
        <td><code>/profile/change-password</code></td>
        <td>Todo usuario autenticado</td>
        <td>Formulario de contraseña actual y nueva con panel de fortaleza.</td>
      </tr>
  </tbody>
</table>
</div>


Las migas de pan distinguen cada destino: **Inicio → Perfil → Detalles**, **Perfil → Preferencias** y **Perfil → Cambiar contraseña**. Solo los widgets de la vista de detalles se filtran por rol; las tres rutas se pueden abrir directamente.

![Perfil — vista de detalles a la que redirige `/profile`](/img/screenshots/perfil/index-mapa-detalles.png)

*Captura tomada del backoffice Agrimpex: `/profile` redirige a `/profile/overview`.*

![Perfil — vista de preferencias del mapa del módulo](/img/screenshots/perfil/index-mapa-preferencias.png)

*Captura tomada del backoffice Agrimpex: destino `/profile/preferences`.*

![Perfil — vista de cambio de contraseña del mapa del módulo](/img/screenshots/perfil/index-mapa-cambiar-clave.png)

*Captura tomada del backoffice Agrimpex: destino `/profile/change-password`.*

## Vista de perfil y widgets

La vista `/profile/overview` presenta la identidad del usuario autenticado: nombre y apellidos, correo electrónico, rol, género, DNI, fecha de nacimiento, último acceso, estado de la sesión, idioma y terminal por defecto. También muestra el porcentaje de perfil completado y un enlace **Cambiar foto**. Los valores de la captura pertenecen a la cuenta de administrador con la que se tomó; no son datos fijos del manual.

Además de los datos de identidad, la vista reúne widgets comunes a todos los usuarios autenticados —**Datos personales**, **Roles**, **Hitos recientes**, **Indicadores personales**, **Actividad y trazabilidad**, **Gráfico de contribución**, **Notificaciones**, **Resumen de preferencias**, **Configuración efectiva** y **Documentos y sellos**— y tres widgets adicionales que dependen del rol:


<div class="table-wrapper">
<table>
  <caption>Vista de perfil y widgets</caption>
  <thead>
    <tr>
      <th scope="col">Widget</th>
      <th scope="col">Roles que lo ven</th>
      <th scope="col">Información que muestra</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Especialización</td>
        <td><code>ROLE_ESPECIALISTA</code>, <code>ROLE_ESPECIALISTA_PRINCIPAL</code></td>
        <td>Área, cargo, contenedores asignados y gestiones de proveedores; sin datos indica «No hay datos de especialización registrados.»</td>
      </tr>
      <tr>
        <td>Permisos y pre-liberaciones</td>
        <td><code>ROLE_CALIDAD</code></td>
        <td>Permisos y pre-liberaciones; sin datos indica «No hay permisos ni pre-liberaciones registrados.»</td>
      </tr>
      <tr>
        <td>Embudo de contenedores</td>
        <td><code>ROLE_LOGISTICO</code></td>
        <td>Total de contenedores y etapas como «BL endosado» u «Otra importadora»; sin datos indica «No hay contenedores en ningún estado.»</td>
      </tr>
  </tbody>
</table>
</div>


La comprobación `isProfileWidgetVisible` omite por completo los widgets no autorizados: no los oculta con CSS. Por eso en la captura de esta sección, tomada con un usuario `ROLE_ADMIN`, no aparecen los tres widgets de la tabla. Los seis widgets comunes se detallan a continuación; varios pueden mostrar «Cargando…» mientras se consultan sus datos.

### Indicadores personales

Con el subtítulo «Actividad operativa acumulada», este widget presenta seis tarjetas con el valor del usuario autenticado, la «Media del equipo» y una pequeña línea de tendencia de los últimos siete días:


<div class="table-wrapper">
<table>
  <caption>Indicadores personales</caption>
  <thead>
    <tr>
      <th scope="col">Tarjeta</th>
      <th scope="col">Qué contabiliza</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Contenedores gestionados</td>
        <td>Contenedores asignados al usuario, tanto de Mariel como de SCU.</td>
      </tr>
      <tr>
        <td>BL tramitados</td>
        <td>Conocimientos de embarque registrados para el usuario.</td>
      </tr>
      <tr>
        <td>Desaduanes activos</td>
        <td>Solicitudes de desaduanamiento a su nombre.</td>
      </tr>
      <tr>
        <td>Órdenes de entrega</td>
        <td>Órdenes de Mariel y SCU asociadas al usuario.</td>
      </tr>
      <tr>
        <td>Permisos procesados</td>
        <td>Permisos CENASA y fitosanitarios.</td>
      </tr>
      <tr>
        <td>Pre-liberaciones</td>
        <td>Pre-liberaciones de salud y veterinaria.</td>
      </tr>
  </tbody>
</table>
</div>


Los datos proceden de la consulta `GetProfileMyMetrics`, filtrada por el identificador del usuario y con `since` igual a la fecha de hoy menos seis días, es decir, una ventana de siete días. Si no hay registros aparece «Sin actividad en el periodo»; durante la carga se muestran tarjetas animadas y, si falla la consulta, un mensaje de error.

### Actividad y trazabilidad

Con la descripción «Registro de acciones y trazabilidad del usuario.», muestra la lista **Acciones recientes** construida con las últimas 50 trazas ordenadas por fecha descendente. Cada entrada indica módulo, funcionalidad y acción —como creación, consulta, actualización o eliminación—, además de la entidad y su identificador, el usuario y su rol, y la fecha y hora. El botón **Ver detalle** abre el comparador de diferencias de la traza.

La lista admite búsqueda por texto, módulo o identificador, y dos desplegables: **Filtrar por módulo** y **Filtrar por tipo de acción**, ambos con la opción **Todas**. La paginación muestra «Anterior», «Página X de Y», «Siguiente» y el rango «desde–hasta de total». Sin registros indica «No hay registros de auditoría para este usuario.»; si los filtros no encuentran coincidencias, «No hay acciones que coincidan con los filtros.».

### Gráfico de contribución

Es una tarjeta independiente con el subtítulo «Volumen de acciones por día del año seleccionado.», alimentada por la consulta paginada de trazas del usuario. Presenta una cuadrícula de celdas por día y mes, un selector de **Año** y una leyenda que va de «Menos actividad» a «Más actividad». Debajo se indica el total con el formato «N acciones en AAAA». Al pulsar un día se abre **Actividad del `{{date}}`**, donde `{{date}}` es la fecha elegida, con un resumen del total de acciones y módulos, cuatro tarjetas —**Creaciones**, **Consultas**, **Actualizaciones** y **Eliminaciones**— con su porcentaje, un radar de **Distribución de acciones** y la lista de contribuciones de ese día con sus propios filtros y los controles **Mostrar más actividades** y **Mostrar menos actividades**.

Sin datos informa «Sin actividad en este año.»; mientras carga indica «Cargando actividad…» y si falla, «No se pudo cargar el gráfico de actividad.». El detalle de un día sin registros muestra «Sin actividad» y «No hubo actividad registrada el `{{date}}`».

![Perfil — indicadores personales, trazabilidad y gráfico de contribución](/img/screenshots/perfil/index-widgets-indicadores.png)

*Captura tomada del backoffice Agrimpex con indicadores, actividad y gráfico de calor.*

### Notificaciones

Con la descripción «Avisos recientes y resumen de preferencias.», muestra primero el número de mensajes **Sin leer** —limitado a «99+»— y el enlace **Ir a editar notificaciones**, que abre `/settings/form?tab=notifications`. La sección **Últimas notificaciones** lista hasta cinco avisos ordenados por severidad: crítica, advertencia, información y éxito; cada uno muestra título, mensaje y fecha. Si no hay avisos sin leer aparece «No tienes notificaciones sin leer.».

La sección **Resumen de preferencias** resume los tipos configurados en tres contadores: **Activas**, **Desactivadas** y **Obligatorias**. En la sesión capturada el resumen es 0 activas, 10 desactivadas y 1 obligatoria; esos valores dependen de la configuración de la cuenta.

### Configuración efectiva

Bajo la descripción «Idioma, tema y vistas vigentes en el perfil.», presenta cada ajuste con su enlace **Ir a editar perfil**:


<div class="table-wrapper">
<table>
  <caption>Configuración efectiva</caption>
  <thead>
    <tr>
      <th scope="col">Ajuste</th>
      <th scope="col">Valor mostrado</th>
      <th scope="col">Destino del enlace</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Idioma</td>
        <td>Código de idioma del usuario, por ejemplo <code>ES</code>.</td>
        <td><code>/management/user/edit/?returnUrl=/profile</code></td>
      </tr>
      <tr>
        <td>Tema</td>
        <td><strong>Claro</strong>, <strong>Oscuro</strong> o <strong>Automático</strong>.</td>
        <td><code>/settings/form?tab=general</code></td>
      </tr>
      <tr>
        <td>Vistas de control de importaciones</td>
        <td><strong>Detallada</strong> o <strong>Compacta</strong>, según el valor guardado.</td>
        <td><code>/profile/preferences</code></td>
      </tr>
      <tr>
        <td>Terminal por defecto</td>
        <td>Vista vigente del inventario de terminal.</td>
        <td><code>/management/user/edit/?returnUrl=/profile</code></td>
      </tr>
      <tr>
        <td>Modo demo de notificaciones</td>
        <td><strong>Activado</strong> o <strong>Desactivado</strong>, según el entorno.</td>
        <td><code>/settings/form?tab=notifications</code></td>
      </tr>
  </tbody>
</table>
</div>


### Documentos y sellos

Con la descripción «Documentos emitidos y sellos de verificación activos.», ofrece el enlace **Ir a editar parámetros** hacia `/settings/form?tab=verification`. El bloque **Documentos emitidos** muestra los totales de **Desaduanes**, **Prórrogas**, **CENASA**, **Salud** y **Órdenes de entrega**; en la sesión capturada son 44, 3, 31, 0 y 8 respectivamente. Si todas las cuentas están a cero, indica «No hay documentos emitidos.».

El bloque **Sellos de verificación** enumera los sellos de desaduanes, prórrogas, CENASA, fitosanitario, INHEM, salud, veterinaria y pre-liberación fitosanitaria. Cada uno se marca como **Activo** o **No activo**; el sello maestro debe estar habilitado para que los individuales aparezcan activos. En la captura todos los sellos figuran como **Activo**, incluidas las dos entradas de **Fitosanitario** —permisos y pre-liberación—.

![Perfil — notificaciones, configuración efectiva y documentos del perfil](/img/screenshots/perfil/index-widgets-resumen.png)

*Captura tomada del backoffice Agrimpex con los tres widgets inferiores.*
