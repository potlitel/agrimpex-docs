# Proposal

## Why

El asistente conversacional ya funciona y tiene una identidad visual cuidada, pero su apertura y cierre se sienten bruscos: el panel solo tiene una entrada corta y, al cerrar, desaparece de golpe porque se desmonta de inmediato. Ese detalle rompe la sensación premium del resto del manual y hace que la burbuja parezca desconectada del panel.

## What Changes

- Añadir una animación de apertura coordinada entre la burbuja y el panel: el panel emerge desde la esquina de la burbuja con escala, desplazamiento, desenfoque y una curva con ligero rebote.
- Añadir una animación de cierre real antes de desmontar el panel: se encoge y se desvanece hacia la burbuja, con una salida más rápida que la entrada.
- Animar la burbuja como disparador: pulso al abrir, giro/cruce del icono entre «Asistente» y «Cerrar», y realce de foco.
- Escalonar la aparición del contenido interno (cabecera, mensajes y formulario) para que la apertura se perciba fluida y no como un bloque.
- Introducir un estado de cierre en React que mantiene el panel montado durante la animación, lo marca como inerte y no interactuable, y lo desmonta al terminar.
- Respetar `prefers-reduced-motion`: sin escala ni rebote, cierre inmediato o desvanecimiento mínimo, sin retrasar la devolución del foco.
- Mantener el comportamiento existente: foco, Escape, cierre por clic fuera, `aria-modal`, desplazamiento interno de mensajes y funcionamiento offline en web y Electron.

## Capabilities

### New Capabilities

- Ninguna.

### Modified Capabilities

- `docs-assistant`: se añade el requisito de animación de apertura y cierre del panel, con degradación accesible y sin cambios en la búsqueda ni en la conversación.

## Impact

- `src/components/DocsAssistant/DocsAssistant.js`: estado de cierre, temporización, `inert`/`aria-hidden` durante la salida y montaje controlado del panel.
- `src/css/docs-assistant.css`: keyframes, transiciones, origen de transformación, pulso de la burbuja y variantes para tema claro/oscuro y movimiento reducido.
- `README.md`: descripción breve de la animación y de la preferencia de movimiento reducido.
- Pruebas manuales/E2E de apertura, cierre, alternancia rápida, teclado y `prefers-reduced-motion`.
- Sin cambios en `docs/`, rutas, índice de búsqueda, empaquetado de Electron ni dependencias nuevas.
