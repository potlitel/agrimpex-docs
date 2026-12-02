# Proposal

## Why

El contenido del manual Docusaurus se ha enriquecido en los últimos changes con procesos aditivos de cobertura documental, pero ese contenido aún no ha pasado por las guías modernas de la web. Las páginas pueden presentar tablas de datos sin semántica accesible ni adaptación responsiva, tipografía con tamaños fijos o `line-height` incorrecto, y estructuras de encabezados que rompen el outline para tecnologías asistivas y en pantallas reducidas. La landing de presentación queda fuera de este cambio.

## What Changes

- Se introducen tres capabilities nuevas para el contenido documental:
  - `docs-content-accessibility`: estructura del contenido (headings, landmarks, listas y tablas semánticas) conforme a las guías de accesibilidad web.
  - `docs-content-responsiveness`: adaptación del contenido (especialmente tablas de datos) a la capacidad de renderizado del dispositivo y al contenedor.
  - `docs-content-typography`: legibilidad tipográfica (unidades relativas, interlineado, anchos de línea, wrapping, tipografía fluida y reflow).
- Cada capability define requisitos con escenarios verificables para que el contenido del manual sea perceivable, operable y comprensible con tecnologías asistivas y en contextos de factor de forma reducido.

## Capabilities

### New Capabilities

- `docs-content-accessibility`: comportamiento de contenido documental accesible (estructura de encabezados, semántica de tablas, landmarks y orden de lectura).
- `docs-content-responsiveness`: comportamiento de contenido documental adaptable (tablas responsivas, reflow sin scroll horizontal, tolerancia a escala de texto).
- `docs-content-typography`: comportamiento de contenido documental con tipografía legible (unidades relativas, interlineado, anchos de línea, wrapping balanceado y tipografía fluida).

### Modified Capabilities

- Ninguna: los módulos `*-reference` describen cobertura documental y no cambian.

## Impact

- Archivos de contenido bajo `docs/` (`.md` y `.mdx`): alineación de headings, tablas, textos largos y estructura de secciones.
- `src/css/custom.css`: tokens de tipografía solo si la guía lo requiere (no es el foco; la capa visual ya la cubrió `premium-manual-ui-ux`).
- Fuera de alcance: la landing de presentación (`src/pages/index.js`), el chrome del manual ya gestionado por `premium-manual-ui-ux`, rutas, capturas y `package.json`.
