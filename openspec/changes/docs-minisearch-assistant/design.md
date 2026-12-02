# Design

## Context

El sitio es Docusaurus 3.7 (React 19) con 151 documentos y ~880 encabezados H2/H3. `plugins/local-search-index.js` ya recorre `allContent` en build time y publica un índice por página en `setGlobalData`; `CommandPalette` lo consume vía `usePluginData` y `Root.js` monta la paleta global. El contenido usa tablas HTML dentro de MDX, por lo que la extracción de texto debe limpiar markup. La app Electron sirve el mismo `build/` desde un servidor local, sin backend.

## Goals / Non-Goals

**Goals:**

- Reutilizar el pipeline de indexación existente y añadir granularidad por sección sin romper la búsqueda actual.
- Mantener el asistente 100% offline, sin dependencias transitivas ni modelos.
- Integrarse visual y funcionalmente en web y Electron con el mismo bundle.

**Non-Goals:**

- Cambiar el contenido de `docs/` o el empaquetado de Electron.
- Sustituir `CommandPalette`; el asistente es una capa adicional.
- Respuestas generadas, embeddings o recuperación semántica.

## Decisions

### 1. Extender `local-search-index` en lugar de crear otro índice

Se añade un arreglo `sections` al `setGlobalData` existente, manteniendo `entries` para la paleta. Ventaja: una sola pasada de build, una sola fuente de verdad y cero peticiones en runtime. Alternativa descartada: plugin separado que vuelva a leer los archivos.

### 2. Chunking por H2/H3 usando el TOC del documento

Cada documento cargado expone `doc.toc` con `{value, id, level}`. Se recorre el contenido fuente y se corta en cada H2/H3; el `id` del TOC aporta el ancla exacta que genera Docusaurus. La entrada queda como `{id, title, category, heading, text, permalink, anchor, url}`. El texto previo al primer H2 se indexa como entrada de introducción. Si un encabezado no aparece en el TOC, se usa el `permalink` de la página como fallback.

Los trozos que superan ~1.000 caracteres se dividen por párrafos o filas de tabla, con solape de una frase para no perder contexto.

### 3. MiniSearch con normalización y sinónimos deterministas

`MiniSearch` se configura con `fields: ['title', 'heading', 'text']`, `storeFields` para renderizar resultados, `tokenize` propio y `processTerm` para:

- pasar a minúsculas y quitar diacríticos;
- descartar stopwords en español;
- expandir sinónimos del dominio a un término canónico (por ejemplo `container` → `contenedor`, `user` → `usuario`, `documento` → `cédula`).

La expansión se aplica igual al indexar y al consultar, de modo que ambas variantes convergen. La lista de sinónimos vive en un módulo de datos (`synonyms.js`) fácil de ampliar; se mantiene pequeña y curada para evitar falsos positivos. Alternativa descartada: `node-nlp`, que añade peso y entrenamiento sin mejorar este caso.

### 4. UI propia en lugar de `react-chatbot-kit`

La burbuja y el panel se implementan con ~100 líneas de React y CSS propio: burbuja flotante, panel con historial, chips de sugerencias, campo de texto y tarjetas de resultado. Ventajas: sin dependencia extra, control total de accesibilidad y del estilo del manual, y mismo comportamiento en Electron. `react-chatbot-kit` solo aporta la capa visual y añadiría CSS difícil de armonizar.

El índice se construye de forma perezosa (`useEffect` al abrir por primera vez) para no penalizar el SSR ni el primer render.

### 5. Respuestas extractivas con cita

Cada resultado muestra título, encabezado, un extracto de ~160 caracteres alrededor de la coincidencia y un botón «Ver en el manual» que navega al `url` con ancla. No se redacta contenido nuevo: el asistente solo recupera y presenta texto indexado, lo que elimina alucinaciones.

### 6. Sugerencias, fallback y accesibilidad

- Saludo inicial y chips con consultas frecuentes derivadas de las categorías del manual.
- Sin resultados: mensaje «No lo encontré…» + chips alternativos.
- Panel con `role="dialog"`, `aria-modal`, foco al abrir, cierre con Escape, restauración de foco y región `aria-live` para los mensajes.
- Respeto de `prefers-reduced-motion` para las animaciones de apertura.

### 7. Integración

`Root.js` monta `<DocsAssistant />` junto a `<CommandPalette />`. Los estilos se importan desde `Root.js` o se registran en `customCss`, siguiendo el patrón actual. `minisearch` se añade a `dependencies` (≈10 KB, sin dependencias transitivas).

## Risks / Trade-offs

- [Encabezados fuera del TOC] → fallback al `permalink` de la página; el resultado sigue siendo navegable.
- [Ruido de tablas HTML y componentes MDX] → limpieza de etiquetas y normalización de espacios; validar con páginas de «Campos» y «Acciones».
- [Falsos positivos por sinónimos] → lista curada y revisable; el ranking de MiniSearch prioriza título y encabezado.
- [Índice grande en `setGlobalData`] → ~1-2 MB de texto; se construye una sola vez y se puede dividir por categoría si crece.
- [SSR] → inicialización perezosa en cliente; el HTML inicial no incluye el índice en memoria.
- [Dependencia nueva] → `minisearch` es pequeña, mantenida y sin transitivas; se puede retirar junto con el componente si se descarta.

## Migration Plan

1. Añadir `minisearch` y el módulo de normalización/sinónimos.
2. Extender `local-search-index.js` con `sections` sin alterar `entries`.
3. Crear `DocsAssistant` (componente + CSS) y montarlo en `Root.js`.
4. Verificar búsqueda en web y en el build empaquetado de Electron.
5. Rollback: desmontar el componente y retirar la dependencia; la paleta actual sigue funcionando intacta.

## Open Questions

- La lista inicial de sinónimos se ajustará durante la implementación tras probar consultas reales; no cambia el enfoque ni el alcance.
