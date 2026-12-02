# Tasks

## 1. Catálogo declarativo y resolución social

- [ ] 1.1 Refactorizar el catálogo de intenciones a un esquema declarativo con `id`, `category`, `priority`, `match` y `responses`; verificar que las intenciones existentes siguen respondiendo igual con el script Node de conversación
- [ ] 1.2 Añadir modos de coincidencia `exact`, `startsWith`, `contains` y `regex`, y limpieza de leads sociales («genial», «ok», «perfecto»); verificar «Genial, ¿estás listo para ayudarme?» y «Hola, ¿cómo creo un usuario?» sin búsquedas incorrectas
- [ ] 1.3 Incorporar intenciones de cortesía, identidad, capacidades, elogio, queja, empatía, small talk y negación; verificar cada una con un caso Node y comprobar que no muestran tarjetas
- [ ] 1.4 Incorporar intenciones de disponibilidad, confirmación de comprensión, onboarding/tour, metaconocimiento, privacidad y atención humana; verificar «¿Me sigues la idea?», «Soy nuevo, ¿por dónde empiezo?» y «¿Guardas lo que escribo?» sin búsqueda arbitraria
- [ ] 1.5 Documentar el catálogo y un ejemplo de extensión en `README.md`; verificar que el ejemplo coincide con el esquema real del código

## 2. Estado conversacional y control

- [ ] 2.1 Añadir el estado mínimo de conversación (última consulta, resultados, cursor, intención, respuesta y pila de temas) en `DocsAssistant`; verificar que una búsqueda nueva reinicia el cursor y conserva el tema anterior
- [ ] 2.2 Adaptar la búsqueda para conservar una ventana de resultados y mostrar los primeros tres; verificar «Dame más resultados» y «Otra opción» después de una búsqueda
- [ ] 2.3 Implementar corrección, repetición, vuelta al tema anterior y seguimiento con contexto; verificar «No era eso, me refería a contenedores», «Repítelo», «Volvamos a lo anterior» y «¿Me sigues?» después de buscar
- [ ] 2.4 Implementar respuestas de seguimiento sin contexto; verificar que «Dame más resultados» sin búsqueda previa pide una consulta y no busca palabras sueltas
- [ ] 2.5 Documentar el control conversacional y los seguimientos en `README.md`; verificar que las instrucciones coinciden con el comportamiento observable

## 3. Integración, alcance y accesibilidad

- [ ] 3.1 Integrar el nuevo despacho social/técnico en `DocsAssistant`; verificar mensajes mixtos, saludo conservado, respuestas sociales sin tarjetas y búsquedas técnicas con tarjetas
- [ ] 3.2 Revisar y ampliar el catálogo de temas externos y los falsos positivos del dominio; verificar clima, noticias, hora, recetas, cálculos y que «estado del contenedor», «fecha de hoy» y «Presidente» sigan buscando
- [ ] 3.3 Verificar que el indicador de escritura, el foco, `aria-live`, Escape y `prefers-reduced-motion` siguen funcionando con las respuestas sociales y de contexto
- [ ] 3.4 Actualizar la sección de alcance y privacidad en `README.md`; verificar que las respuestas documentadas coinciden con el catálogo

## 4. Verificación integral

- [ ] 4.1 Ejecutar el script Node de conversación y estado con todos los escenarios sociales, mixtos, de contexto y de alcance; verificar que no hay regresiones
- [ ] 4.2 Ejecutar el E2E de navegador con Chromium sobre el build de producción; verificar escenarios sociales, onboarding, seguimientos, fuera de alcance, búsqueda técnica, chips, teclado y consola sin errores
- [ ] 4.3 Ejecutar `npm run build`, `npm run check:docs` y el smoke test del build offline; verificar que el sitio y la app Electron siguen funcionando
- [ ] 4.4 Revisar el diff final para confirmar que solo se tocaron los archivos del asistente y su documentación, sin cambios en contenido, rutas, capturas ni empaquetado

## Workflow follow-up

- Archive the change after the project's review requirements are satisfied.
