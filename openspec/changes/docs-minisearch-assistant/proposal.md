# Proposal

## Why

El manual ya cuenta con una búsqueda global por página (`local-search-index` + `CommandPalette`), pero no ofrece una experiencia conversacional que ayude a un usuario novato a encontrar el procedimiento correcto sin conocer la terminología exacta del sistema. Se quiere un asistente ligero, 100% offline y sin modelos de lenguaje, que busque por secciones y responda con los fragmentos más relevantes del manual, citando siempre la página de origen.

## What Changes

- El índice de búsqueda pasa de granularidad por página a granularidad por sección (H2/H3), conservando título, categoría, encabezado, texto y `permalink` de cada trozo.
- Se incorpora `MiniSearch` para indexar esos trozos en memoria al cargar la app, con búsqueda full-text, prefijos y tolerancia a errores tipográficos.
- Se añade una burbuja de chat flotante que:
  - saluda y muestra sugerencias de consultas frecuentes («crear usuario», «registrar contenedor», «desaduanaje», etc.);
  - busca y muestra los 2-3 fragmentos más relevantes con un botón «Ver en el manual»;
  - responde con un mensaje de fallback y sugerencias cuando no encuentra resultados.
- Se aplica una capa barata de «NLP» determinista: normalización (tildes, mayúsculas, signos), stopwords en español y un diccionario de sinónimos del dominio (`contenedor` ↔ `container`, `usuario` ↔ `user`, `cédula` ↔ `documento`, etc.).
- El asistente funciona igual en el sitio Docusaurus y en la app Electron ya empaquetada, sin red ni servicios externos.

## Capabilities

### New Capabilities

- `docs-assistant`: comportamiento del asistente de búsqueda conversacional del manual (indexación por secciones, recuperación offline, respuestas con citas, sugerencias y fallback).

### Modified Capabilities

- Ninguna: las capabilities `*-reference` y `docs-content-*` describen cobertura y calidad del contenido, no el comportamiento del asistente.

## Impact

- `plugins/local-search-index.js`: extracción de secciones H2/H3 y metadata por trozo.
- Nuevo componente de asistente (`src/components/DocsAssistant/`), estilos y montaje en `src/theme/Root.js`.
- `package.json` / `package-lock.json`: dependencia `minisearch` (≈10 KB, sin dependencias transitivas).
- Reutilización opcional del `CommandPalette` existente; no se elimina ni se reemplaza la búsqueda actual.
- Sin cambios en el contenido de `docs/`, rutas, capturas ni configuración de despliegue.

## Out of Scope

- Modelos de lenguaje, embeddings, RAG o respuestas generadas.
- Backend, base de datos vectorial o servicios en la nube.
- Entrenamiento o fine-tuning.
- Cambios en el contenido documental o en el empaquetado de Electron.
