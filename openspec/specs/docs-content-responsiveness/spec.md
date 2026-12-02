# docs-content-responsiveness Specification

## Purpose

Define que el contenido del manual adapta sus tablas de datos y su reflow al espacio disponible y a la escala de texto del usuario.

## Requirements

### Requirement: Tablas de contenido responsivas

El manual SHALL proporcionar tablas de contenido que mantengan la relación entre celdas de datos y su encabezado cuando el espacio disponible sea insuficiente, adaptándose mediante contenedor o medios.

#### Scenario: Tabla en contenedor angosto

- **WHEN** una tabla de contenido se muestra en un contenedor más estrecho que su contenido
- **THEN** la tabla se adapta manteniendo legible el contenido

#### Scenario: Tabla en contenedor amplio

- **WHEN** una tabla de contenido se muestra en un contenedor amplio
- **THEN** la tabla preserva el contexto de sus cabeceras durante la lectura

### Requirement: Reflow del contenido sin scroll horizontal

El contenido del manual SHALL reflow sin generar scroll horizontal a anchos de 320 CSS px y SHALL mantener contenido accesible con aumentos de tamaño de texto.

#### Scenario: Ancho reducido del viewport

- **WHEN** el viewport tiene un ancho de 320 CSS px
- **THEN** el contenido del manual se reorganiza sin scroll horizontal

#### Scenario: Aumento de tamaño de texto

- **WHEN** el usuario aumenta el tamaño de texto del sistema
- **THEN** el contenido del manual conserva su contenido sin pérdida de información
