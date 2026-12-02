---
sidebar_position: 24
source_route: /logistic/inbond-goods/add
source_component: InbondFormComponent
status: vigente
---

# Formulario de inbonds

## Propósito

Crea o edita una solicitud inbond con el mismo formulario.

## Acceso

- **Menú:** Logística → Formulario de inbonds
- **Ruta directa:** `/logistic/inbond-goods/add`
- **Componente:** `InbondFormComponent`

## Captura

![formulario — captura real](/img/screenshots/logistica/inbonds/formulario.png)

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
        <td>No. solicitud</td>
        <td>Dato del formulario.</td>
        <td>Sí</td>
      </tr>
      <tr>
        <td>Proveedor</td>
        <td>Dato del formulario.</td>
        <td>Sí</td>
      </tr>
      <tr>
        <td>Fecha Solicitud</td>
        <td>Dato del formulario.</td>
        <td>Sí</td>
      </tr>
      <tr>
        <td>Estado</td>
        <td>Dato del formulario.</td>
        <td>Sí</td>
      </tr>
      <tr>
        <td>Observaciones</td>
        <td>Dato del formulario.</td>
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
        <td>Crear</td>
        <td>Añadir</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/logistic/inbond-goods/add</code></td>
      </tr>
      <tr>
        <td>Editar</td>
        <td>Editar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>/logistic/inbond-goods/edit</code></td>
      </tr>
      <tr>
        <td>Guardar</td>
        <td>Guardar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>Formulario actual</code></td>
      </tr>
      <tr>
        <td>Cancelar</td>
        <td>Cancelar</td>
        <td>Administrador, Especialista, Logístico o Calidad</td>
        <td><code>Listado del módulo</code></td>
      </tr>
  </tbody>
</table>
</div>


## Filtros del listado

El formulario de mercancía INBOND carece de panel **Filtrar**: se accede desde `/logistic/inbond-goods/list` mediante **Añadir** o el lápiz de una fila con `edit?id=<id>`. Los selectores de **Proveedor**, **Cliente** y **Solicitud de desaduane** funcionan como búsquedas de apoyo y auto-completan el contrato CVI, el contrato CVN, el número de solicitud y la fecha de desaduane. Al guardar o regresar se vuelve al listado.

![Inbonds — datos generales del formulario](/img/screenshots/logistica/inbonds/formulario-formulario-general.png)

*Captura tomada del backoffice Agrimpex: campos generales y selectores dependientes.*

## Operaciones y estados

El estado es obligatorio y se elige entre **Aduana**, **Trámites** y **PIE**. En alta, los campos «Solicitud de desaduane» y «Fecha Desaduane» aparecen deshabilitados y vacíos; en edición son opcionales y la fecha se completa automáticamente al elegir la solicitud. Si no hay contrato para el proveedor o el cliente se muestra una advertencia. **Regresar** pide confirmación si hay cambios sin guardar y **Guardar** muestra «Operación completada con éxito»; la ficha también permite eliminar el registro desde el listado.

![Inbonds — detalle de productos](/img/screenshots/logistica/inbonds/formulario-formulario-productos.png)

*Captura tomada del backoffice Agrimpex: productos, pesos y totales del formulario.*

## Formulario (alta y edición)

**No. Factura** es obligatorio, admite hasta 50 caracteres y sugiere `Ej: 0023`; la fecha factura es opcional. Proveedor, estado y especialista son obligatorios. «Datos de desaduane»本届 solo se completan en edición. «Detalle de Productos» permite elegir varios productos y exige peso bruto, peso neto, cantidad, unidad de medida y precio en cada fila, con la validación «Peso Bruto no puede ser menor que Peso Neto»; el importe se calcula y el pie muestra los totales. Quitar una fila con datos pide confirmación.

![Inbonds — alta y edición compartidas](/img/screenshots/logistica/inbonds/formulario-formulario-general.png)

*Captura tomada del backoffice Agrimpex: formulario compartido por `/add` y `/edit?id=<id>`.*
