# Spec Delta

## ADDED Requirements

### Requirement: Animación de apertura y cierre del panel

El panel del asistente SHALL animarse al abrirse desde la burbuja y al cerrarse hacia ella. La animación SHALL usar solo transformaciones y opacidad, SHALL respetar `prefers-reduced-motion` y no SHALL retrasar la disponibilidad del contenido ni la devolución del foco.

#### Scenario: Apertura animada desde la burbuja

- **WHEN** el usuario activa la burbuja del asistente
- **THEN** el panel aparece con una transición de escala, desplazamiento y opacidad cuyo origen visual es la esquina de la burbuja
- **AND** el contenido queda disponible para interactuar en cuanto termina la transición, sin desplazar el resto de la página

#### Scenario: Cierre animado antes de desmontar

- **WHEN** el usuario cierra el asistente con la burbuja, el botón de cerrar, Escape o un clic fuera del panel
- **THEN** el panel reproduce una animación de salida hacia la burbuja antes de retirarse del documento
- **AND** durante la salida el panel no recibe foco ni interacción y el foco vuelve al elemento que abrió el asistente

#### Scenario: Reapertura durante el cierre

- **WHEN** el usuario vuelve a abrir el asistente mientras la animación de cierre está en curso
- **THEN** el panel se muestra de nuevo sin duplicarse, sin quedar atrapado en estado inerte y con su contenido operativo

#### Scenario: Movimiento reducido

- **WHEN** el sistema operativo indica `prefers-reduced-motion: reduce`
- **THEN** el panel se abre y se cierra sin escala ni rebote, con una transición mínima o inmediata
- **AND** el foco, el cierre por Escape y el resto de la interacción funcionan igual que sin movimiento reducido

#### Scenario: Animación sin bloquear la página

- **WHEN** el panel se está abriendo o cerrando
- **THEN** el resto del manual sigue siendo desplazable y el cierre por clic fuera continúa funcionando
