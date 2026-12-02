# Proposal

## Why

El asistente ya busca por secciones y responde saludos básicos, pero su capa conversacional depende de coincidencias exactas. Mensajes naturales como «Genial, ¿estás listo para ayudarme?» o «Soy nuevo, ¿me das un tour?» caen en la búsqueda y devuelven secciones arbitrarias. Para que el asistente sea realmente premium, debe reconocer un catálogo amplio de intenciones sociales y de control, recordar el contexto inmediato y responder con un tono coherente sin confundir conversación con búsqueda.

## What Changes

- Ampliar la capa conversacional con un catálogo declarativo de intenciones sociales: cortesía, identidad, capacidades, disponibilidad, confirmación de comprensión, onboarding, feedback, empatía, small talk, meta/confianza y privacidad.
- Resolver intenciones por coincidencia exacta, prefijos, frases contenidas y patrones, limpiando leads sociales como «genial», «ok» o «perfecto» para que no oculten la intención principal.
- Añadir onboarding y tour inicial: recomendaciones y chips de consultas para usuarios nuevos, sin ejecutar búsquedas arbitrarias.
- Añadir control conversacional con estado mínimo: recordar la última consulta, los últimos resultados y la intención para responder a «dame más», «repítelo», «no era eso», «otra opción» o «volvamos».
- Mantener y ampliar los límites de alcance: los temas externos explican que solo se consulta el manual y no muestran tarjetas; los falsos positivos del dominio («estado del contenedor», «fecha de hoy», «Presidente») siguen buscando.
- Garantizar que los mensajes puramente sociales no consultan el índice y que los mixtos conservan el saludo o lead y buscan la parte técnica.
- Incorporar pruebas de escenarios conversacionales, de contexto y de no regresión de la búsqueda.

## Capabilities

### New Capabilities

- Ninguna.

### Modified Capabilities

- `docs-assistant`: se amplía el comportamiento conversacional, el onboarding, el metaconocimiento y el control con contexto, manteniendo la búsqueda offline, las citas y la accesibilidad existentes.

## Impact

- `src/components/DocsAssistant/conversation.mjs`: catálogo de intenciones, resolución, respuestas y estado conversacional.
- `src/components/DocsAssistant/DocsAssistant.js`: integración del estado, despacho social/técnico y seguimiento.
- `src/components/DocsAssistant/search.mjs`: ventana de resultados para «dame más» y «otra opción», si aplica.
- `README.md`: documentación del catálogo, el onboarding y cómo ampliar intenciones.
- Pruebas unitarias de conversación y E2E de navegador.
- Sin cambios en el contenido de `docs/`, rutas, capturas ni empaquetado de Electron.

## Out of Scope

- Modelos de lenguaje, embeddings, RAG o respuestas generadas.
- Acceso a internet, al sistema real o a datos del usuario.
- Soporte multilingüe o cambios de personalidad configurables.
- Backend, analítica o persistencia de conversaciones.
