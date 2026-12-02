---
sidebar_position: 4
source_route: /settings/origen-parte
source_component: OrigenParteConfigComponent
status: vigente
---

# Origen de parte

## Propósito

Configura el origen del parte diario utilizado en la reconciliación.

## Acceso

- **Menú:** Configuración → Origen de parte
- **Ruta directa:** `/settings/origen-parte`
- **Componente:** `OrigenParteConfigComponent`

> Subruta exclusiva de administrador según `canMatch`.

## Captura

![origen-parte — captura real](/img/screenshots/configuracion/origen-parte.png)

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
        <td>Fecha</td>
        <td>Fecha del parte.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Archivo</td>
        <td>Archivo de origen.</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Resultado</td>
        <td>Resultado del procesamiento.</td>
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
        <td>Guardar</td>
        <td>Guardar</td>
        <td>Administrador</td>
        <td><code>/settings/origen-parte</code></td>
      </tr>
      <tr>
        <td>Cancelar</td>
        <td>Cancelar</td>
        <td>Administrador</td>
        <td><code>/settings/origen-parte</code></td>
      </tr>
  </tbody>
</table>
</div>


## Secciones de configuración

`/settings/origen-parte` exige `ROLE_ADMIN` mediante `canMatch` y abre `OrigenParteConfigComponent`. La cabecera reúne el interruptor **Módulo habilitado**, **Probar conexión** y **Guardar**. Debajo hay ocho paneles plegables; cada uno se despliega pulsando su título.


<div class="table-wrapper">
<table>
  <caption>Secciones de configuración</caption>
  <thead>
    <tr>
      <th scope="col">Sección</th>
      <th scope="col">Opciones</th>
    </tr>
  </thead>
  <tbody>
      <tr>
        <td>Conexión al buzón</td>
        <td>Protocolo (IMAP o POP3), Servidor IMAP/POP3, Puerto, Seguridad (SSL, TLS o Sin cifrar), Validar certificado TLS, Usuario, Contraseña —dejarla vacía conserva la actual cifrada— y Carpeta.</td>
      </tr>
      <tr>
        <td>Filtrado de mensajes</td>
        <td>El asunto contiene, Remitente, Procesar solo no leídos, Marcar como leído tras procesar y Eliminar mensaje tras procesar.</td>
      </tr>
      <tr>
        <td>Adjuntos y procesamiento</td>
        <td>Tamaño máx. ZIP adjunto (MB), Tamaño máx. descomprimido (MB), Extensiones objetivo —separadas por comas—, Formato del parte (Auto detectar, Inicial o Nuevo) e Importadores objetivo.</td>
      </tr>
      <tr>
        <td>Límites por ejecución</td>
        <td>Máx. partes por ejecución.</td>
      </tr>
      <tr>
        <td>Frecuencia de sondeo</td>
        <td>Estrategia de sondeo (Intervalo fijo, Adaptativa, IDLE (push) o Manual), Intervalo fijo (seg), Intervalo mínimo (seg), Intervalo máximo (seg), Umbral vacíos, Timeout IDLE (seg), Hora inicio laboral, Hora fin laboral, Intervalo fuera de horas (seg) y Tiempo máx. ejecución (seg).</td>
      </tr>
      <tr>
        <td>Notificaciones</td>
        <td>Destinatarios de notificación, Cuándo notificar (Siempre, Solo errores, Solo éxitos o Nunca), Asunto y Cuerpo para éxito y error, con las variables disponibles indicadas en el formulario.</td>
      </tr>
      <tr>
        <td>Logging y persistencia</td>
        <td>Nivel de log (Depuración, Información, Avisos, Errores o Críticos), Archivo de log, Log a consola, Persistencia de ejecuciones (Base de datos o Archivo) y Ruta de persistencia.</td>
      </tr>
      <tr>
        <td>Reintentos y timeouts</td>
        <td>Reintentos, Timeout conexión (seg) y Timeout lectura (seg).</td>
      </tr>
  </tbody>
</table>
</div>


**Probar conexión** verifica servidor, puerto, seguridad y certificado, y muestra «Conexión correcta» o «Error de conexión» con latencia, mensajes coincidentes y posibles causas. **Guardar** persiste la configuración. Ni la prueba ni el guardado garantizan un resultado concreto: dependen del buzón y de la red del entorno.

![Secciones de configuración — backoffice Agrimpex](/img/screenshots/configuracion/origen-parte-secciones.png)

*Captura tomada del backoffice Agrimpex con las ocho secciones plegables.*

![Frecuencia de sondeo — backoffice Agrimpex](/img/screenshots/configuracion/origen-parte-frecuencia.png)

*Captura tomada del backoffice Agrimpex con la sección Frecuencia de sondeo desplegada.*

![Reintentos y timeouts — backoffice Agrimpex](/img/screenshots/configuracion/origen-parte-reintentos.png)

*Captura tomada del backoffice Agrimpex con la sección Reintentos y timeouts desplegada.*
