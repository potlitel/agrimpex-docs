# docs-content-typography Specification

## Purpose

Define que el contenido del manual usa tipografía legible, con unidades relativas, interlineado adecuado, anchos de línea controlados y tipografía fluida.

## Requirements

### Requirement: Tipografía legible

El contenido del manual SHALL usar interlineado relativo adecuado, tamaños de fuente en unidades relativas y anchos de línea controlados para su legibilidad.

#### Scenario: Lectura de un párrafo

- **WHEN** un usuario lee un párrafo del manual
- **THEN** el texto respeta interlineado relativo y anchos de línea adecuados

#### Scenario: Aumento de tamaño de fuente

- **WHEN** el usuario aumenta el tamaño de fuente del sistema
- **THEN** el contenido del manual conserva la legibilidad sin pérdida de contenido

### Requirement: Tipografía fluida

El manual SHALL usar tamaños de fuente fluidos mediante rangos escalables cuando corresponda, evitando valores fijos que impidan el reflow.

#### Scenario: Adaptación a la pantalla

- **WHEN** el viewport cambia de ancho
- **THEN** los tamaños de fuente del contenido se ajustan dentro de un rango legible
