# Design

## Context

Ver `proposal.md` — Why. La capa conversacional actual vive en
`src/components/DocsAssistant/conversation.mjs` y resuelve intenciones por
coincidencia exacta de tokens, con un caso especial para saludos iniciales.
`DocsAssistant.js` despacha entre respuesta social y búsqueda, y `search.mjs`
devuelve como máximo tres secciones. No existe estado de conversación: cada
mensaje se analiza aislado. Esa combinación explica los falsos positivos de
«Genial, ¿estás listo para ayudarme?» y «Soy nuevo, ¿me das un tour?».

## Goals / Non-Goals

**Goals:**

- Convertir el catálogo de intenciones en datos declarativos y extensibles.
- Resolver mensajes sociales, de control y de alcance antes de buscar.
- Mantener el saludo o lead social en mensajes mixtos.
- Añadir onboarding con un recorrido inicial curado.
- Añadir estado mínimo para seguimientos, repetición, corrección y más resultados.
- Conservar el comportamiento offline, determinista y sin modelos de lenguaje.

**Non-Goals:**

- Añadir un LLM, embeddings o recuperación semántica.
- Persistir conversaciones o enviar datos a servicios externos.
- Cambiar el contenido de `docs/`, las rutas o el empaquetado de Electron.
- Implementar personalidad configurable o soporte multilingüe.

## Decisions

### 1. Catálogo declarativo con modos de coincidencia

Cada intención se declara con un identificador, una categoría, una prioridad y
un objeto `match` con listas opcionales:

```js
{
  id: 'onboarding',
  category: 'onboarding',
  priority: 30,
  match: {
    exact: [['soy', 'nuevo'], ['dame', 'un', 'tour']],
    startsWith: [['por', 'donde', 'empiezo'], ['cual', 'me', 'sugieres']],
    contains: [['un', 'tour'], ['me', 'sigues', 'la', 'idea']],
  },
  responses: [...],
  suggestions: [...],
}
```

El resolver evalúa en orden de prioridad y se detiene en la primera intención
que coincide. Ventaja frente a ampliar la lista de `patterns` exactos: añadir
una variante no requiere tocar la lógica de clasificación. Alternativa
descartada: un clasificador por puntuación de palabras, que sería más difícil
de explicar y de testear con precisión.

### 2. Resolución por capas y lead social

El flujo de análisis queda así:

```text
mensaje
  -> normalizar y tokenizar
  -> separar lead social (saludo, afirmación, cortesía)
  -> resolver intención sobre el resto
      1. control con contexto
      2. onboarding / disponibilidad / meta
      3. cortesía y small talk
      4. fuera de alcance
  -> si no hay intención, buscar la consulta técnica
```

Los leads sociales se conservan para la respuesta cuando aportan calidez
(«¡Hola! 👋»), pero no impiden detectar la intención del resto. Un mensaje mixto
como «Hola, ¿cómo creo un usuario?» mantiene el saludo y busca «cómo creo un
usuario». Un mensaje como «Genial, ¿me entiendes?» se clasifica como
confirmación de comprensión, no como búsqueda.

### 3. Estado conversacional mínimo

El estado vive en un `useRef` de `DocsAssistant` y no se persiste:

```js
{
  lastQuery: '',
  lastResults: [],       // resultados completos de la última consulta
  resultCursor: 0,       // cuántos se han mostrado
  lastIntent: null,
  lastReply: null,
  topicStack: [],        // temas anteriores para «volvamos»
  turn: 0,
}
```

Reglas:

- Una búsqueda técnica nueva guarda la consulta, los resultados y reinicia el cursor.
- «Dame más» y «Otra opción» consumen la lista cacheada, sin volver a buscar.
- «Repítelo» reutiliza `lastReply`.
- «No era eso, me refería a…» extrae la corrección y vuelve a buscar.
- «Volvamos a lo anterior» recupera el tema de `topicStack`.
- Si falta contexto, la intención responde pidiendo una consulta en lugar de buscar palabras sueltas.

Alternativa descartada: guardar el estado en `localStorage`; añade persistencia y
privacidad sin mejorar la experiencia de una sesión.

### 4. Ventana de resultados

`searchSections` seguirá devolviendo la lista ordenada, pero el asistente
mostrará los primeros tres y conservará el resto para los seguimientos. Se
añadirá un límite máximo razonable (por ejemplo, 12 resultados) para acotar
memoria y evitar respuestas interminables. Si no hay más resultados, el
asistente lo dice y sugiere reformular.

### 5. Onboarding curado

El tour no se genera dinámicamente desde el sidebar: se cura una secuencia corta
y estable, alineada con las categorías del manual. La respuesta incluye texto
breve y chips para que el usuario elija el siguiente paso. El orden exacto se
validará contra el manual real durante la implementación, sin cambiar el diseño.

### 6. Metaconocimiento y privacidad

Las respuestas sobre origen, actualización, límites, privacidad y atención
humana se escriben como contenido estático del catálogo. No se inspecciona el
entorno ni se promete acceso al sistema real. La respuesta de privacidad debe
ser explícita: el asistente no envía consultas a internet ni guarda el historial
fuera de la sesión.

### 7. Alcance y falsos positivos

Se mantiene el catálogo de temas externos con frases completas y se revisan los
términos ambiguos. Las consultas del dominio como «estado del contenedor»,
«fecha de hoy» o «Presidente» no deben clasificarse como externas. La detección
de alcance se evalúa después de las intenciones sociales y antes de la búsqueda.

### 8. Variación determinista y tono

Cada intención dispone de varias respuestas. La selección usa una semilla estable
con el turno de conversación para evitar repeticiones monótonas sin introducir
aleatoriedad difícil de testear. El tono se mantiene cordial, breve y orientado a
la acción; las respuestas sociales no muestran tarjetas.

### 9. Pruebas

- Unitarias: `analyzeMessage` para cada intención, leads sociales, mensajes
  mixtos, falsos positivos y estados sin contexto.
- Estado: secuencias «buscar → dame más → otra opción → repítelo → volvamos».
- E2E de navegador: escenarios sociales, onboarding, seguimiento, alcance,
  búsqueda técnica, chips, teclado y consola sin errores.
- Build de producción, `check:docs` y smoke test del build offline.

## Risks / Trade-offs

- [Falsos positivos por `contains` demasiado amplios] → usar frases completas,
  prioridad explícita y pruebas con consultas del dominio.
- [Estado obsoleto entre consultas no relacionadas] → reiniciar el cursor en cada
  búsqueda nueva y limitar `topicStack` a los últimos temas.
- [Onboarding desactualizado] → contenido curado y revisable; las sugerencias
  enlazan a secciones existentes del manual.
- [Respuestas largas o repetitivas] → límite de resultados, respuestas breves y
  variación determinista por turno.
- [Complejidad del resolver] → catálogo declarativo, prioridades explícitas y
  pruebas por intención; el orden se documenta en el propio catálogo.

## Migration Plan

1. Fase 1: catálogo social ampliado, leads sociales, onboarding y
   meta/privacidad, sin estado.
2. Fase 2: estado conversacional, ventana de resultados y seguimientos.
3. Verificar después de cada fase con pruebas unitarias y E2E.
4. Rollback: el estado y el catálogo son aditivos; se puede volver a la capa
   anterior retirando las intenciones nuevas y el estado, sin tocar el índice ni
   la búsqueda.

## Open Questions

- El orden exacto del tour inicial se ajustará al contenido real del manual
  durante la implementación; no cambia el enfoque ni el alcance.
