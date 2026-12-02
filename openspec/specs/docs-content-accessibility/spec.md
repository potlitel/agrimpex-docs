# docs-content-accessibility Specification

## Purpose

Define que el contenido del manual sea estructurable y navegable por tecnologías de asistencia mediante una jerarquía de encabezados secuencial y tablas semánticas.

## Requirements

### Requirement: Estructura de encabezados secuencial

El manual SHALL presentar cada página con un único encabezado de nivel 1 seguido de encabezados secuenciales sin saltos de nivel, de modo que el outline sea navegable por lectores de pantalla.

#### Scenario: Consulta de una página del manual

- **WHEN** un usuario consulta una página del manual con su encabezado principal y sus secciones
- **THEN** la jerarquía de encabezados sigue el orden de niveles sin saltos

#### Scenario: Adición de una subsección

- **WHEN** se añade una subsección a una sección existente
- **THEN** la subsección usa el nivel de encabezado inmediatamente siguiente al de su sección padre

### Requirement: Semántica de tablas de contenido

Las tablas de contenido del manual SHALL usar el elemento `table` con `caption`, celdas de encabezado con `scope` apropiado y SHALL no usarse como sustituto de layout. Las tablas con estructura compleja SHALL dividirse en tablas más pequeñas.

#### Scenario: Documentación de una tabla de referencia

- **WHEN** se documenta una tabla de datos en una página del manual
- **THEN** la tabla incluye caption, encabezados con scope y celdas de datos correctas

#### Scenario: Documentación de una tabla compleja

- **WHEN** una tabla presenta estructura compleja para su lectura
- **THEN** se divide en tablas más pequeñas que facilitan la navegación
