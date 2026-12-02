# Design

## Context

El sitio es un manual Docusaurus 3.7 (React 19, preset classic) con contenido en español bajo `docs/` y una capa visual ya elevada por el change `premium-manual-ui-ux` (tokens `--ifm-*`, custom.css, chrome, palette). Los últimos changes de documentación (`enrich-*-docs`) aplicaron enriquecimientos aditivos sin tocar lo publicado. El contenido actual no ha sido audado contra las guías modernas de la web (`modern-web-guidance`): tablas, tipografía y estructura de headings.

## Goals / Non-Goals

**Goals:**

- Que el contenido del manual sea perceivable, operable y comprensible mediante tecnologías de asistencia y en factor de forma reducido.
- Aplicar patrones modernos (semántica, responsividad, tipografía) sin alterar rutas, capturas ni dependencias.

**Non-Goals:**

- Landing de presentación (`src/pages/index.js`).
- Chrome del manual (ya cubierto por `premium-manual-ui-ux`).
- Migración de rutas, front matter o capturas.

## Decisions

### 1. Tres capabilities nuevas en lugar de modificar las `*-reference`

Las capabilities existentes describen cobertura documental aditiva y no cambian. Se crean capacidades de contenido (`docs-content-accessibility`, `docs-content-responsiveness`, `docs-content-typography`) para no mezclar invariantes de cobertura con requisitos de calidad moderna del contenido.

### 2. Contenido como fuente de verdad; estilos solo cuando el patrón lo requiere

Los requisitos se cumplen en el contenido (headings, tablas, texto) y, cuando el patrón moderno lo exige (tablas, anchos de línea), se refuerzan con tokens/estilos existentes (`src/css/custom.css`, `--ifm-*`) sin introducir dependencias.

### 3. Tablas: semántica en contenido y adaptación vía contenedor

Las tablas de contenido SHALL incluir caption y `scope` en el markup; como Docusaurus genera tablas desde markdown con limitaciones de atributos, se preverá MDX para tablas nuevas o se usará markup HTML dentro de MDX cuando la semántica lo exija. La adaptación responsiva inicia con contenedor con scroll (`overflow: auto`) y sticky headers; el layout apilado con labels inyectados queda como fase posterior por su necesidad de JS.

### 4. Tipografía fluida con unidades relativas

Interlineado unitless, tamaños en `rem`, cuerpo con ancho máximo (~60ch), `text-wrap: balance/pretty`, fluido con `clamp()`, y reflow sin scroll horizontal.

## Risks / Trade-offs

- [Tablas markdown sin caption/scope nativos] → usar MDX donde aplique y auditar tablas existentes.
- [Sticky headers + contenedor] → validar en navegadores objetivo.
- [Cambio de headings en contenido existente] → auditar primero y aplicar de forma consistente.

## Migration Plan

1. Auditar contenido existente (headings, tablas, textos largos).
2. Alinear contenido y, donde aplique, usar MDX/CSS.
3. Verificar build y `npm run check:docs`.
4. Validar en claro/oscuro y factor de forma reducido.

## Open Questions

- ¿Existe política de soporte de navegadores documentada para características como container queries, `text-wrap` o `clamp()`?
