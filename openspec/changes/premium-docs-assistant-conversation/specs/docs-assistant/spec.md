# Spec Delta

## ADDED Requirements

### Requirement: Precedencia entre conversación y búsqueda

El asistente SHALL resolver las intenciones sociales, de control y de alcance antes de consultar el índice. Los mensajes puramente sociales no SHALL ejecutar búsquedas; los mensajes mixtos SHALL conservar el saludo o lead social y buscar solo la parte técnica.

#### Scenario: Mensaje puramente social

- **WHEN** el usuario escribe «Gracias»
- **THEN** el asistente responde con cortesía y no muestra tarjetas de resultados

#### Scenario: Mensaje mixto

- **WHEN** el usuario escribe «Hola, ¿cómo creo un usuario?»
- **THEN** el asistente conserva el saludo y busca la parte técnica en el manual

#### Scenario: Lead social delante de una intención

- **WHEN** el usuario escribe «Genial, ¿estás listo para ayudarme?»
- **THEN** el asistente reconoce la intención de disponibilidad sin ejecutar una búsqueda

#### Scenario: Pregunta externa

- **WHEN** el usuario escribe «¿Va a llover hoy?»
- **THEN** el asistente explica que el clima está fuera del manual y no muestra tarjetas

### Requirement: Intenciones sociales y de relación

El asistente SHALL reconocer y responder mensajes de cortesía y relación social —saludos, despedidas, agradecimientos, disculpas, afirmaciones, negaciones, elogios, quejas, empatía, identidad, capacidades y small talk— sin ejecutar una búsqueda en el manual.

#### Scenario: Saludo y despedida

- **WHEN** el usuario escribe «Hola» o «Adiós»
- **THEN** el asistente responde con el saludo o la despedida correspondiente y no muestra tarjetas

#### Scenario: Agradecimiento y disculpa

- **WHEN** el usuario escribe «Gracias» o «Perdón»
- **THEN** el asistente responde con cortesía y no ejecuta una búsqueda

#### Scenario: Identidad y capacidades

- **WHEN** el usuario pregunta «¿Quién eres?» o «¿Qué puedes hacer?»
- **THEN** el asistente explica su naturaleza local y su alcance de búsqueda sin mostrar tarjetas

#### Scenario: Elogio, queja y small talk

- **WHEN** el usuario escribe «Excelente», «No sirves» o «Cuéntame un chiste»
- **THEN** el asistente responde de forma coherente con el tono del mensaje y no busca en el manual

#### Scenario: Negación cortés

- **WHEN** el usuario escribe «No, gracias» o «Para nada»
- **THEN** el asistente reconoce la negación sin tratarla como una consulta técnica

### Requirement: Disponibilidad y confirmación de comprensión

El asistente SHALL reconocer preguntas sobre su disponibilidad, atención o comprensión —«¿estás ahí?», «¿estás listo?», «¿me sigues?», «¿me entiendes?»— y SHALL responder de forma afirmativa y cordial, sin buscar en el manual.

#### Scenario: Disponibilidad

- **WHEN** el usuario escribe «¿Estás listo para ayudarme?»
- **THEN** el asistente confirma que está disponible y no muestra tarjetas

#### Scenario: Confirmación de comprensión

- **WHEN** el usuario escribe «¿Me sigues la idea?» o «¿Me entiendes?»
- **THEN** el asistente confirma que comprende y no ejecuta una búsqueda

#### Scenario: Lead social en la confirmación

- **WHEN** el usuario escribe «Genial, ¿me entiendes?»
- **THEN** el asistente reconoce la confirmación aunque empiece con una afirmación social

### Requirement: Onboarding y tour inicial

El asistente SHALL reconocer cuando el usuario se declara nuevo o pide orientación —«soy nuevo», «¿por dónde empiezo?», «dame un tour», «¿qué me recomiendas?»— y SHALL proponer un recorrido inicial con consultas o secciones sugeridas, sin ejecutar una búsqueda arbitraria.

#### Scenario: Usuario nuevo

- **WHEN** el usuario escribe «Soy nuevo, ¿por dónde empiezo?»
- **THEN** el asistente propone un recorrido inicial y no muestra resultados arbitrarios

#### Scenario: Tour guiado

- **WHEN** el usuario escribe «Dame un tour» o «Guíame por el manual»
- **THEN** el asistente presenta una secuencia breve de temas recomendados con sugerencias para continuar

#### Scenario: Recomendación de inicio

- **WHEN** el usuario escribe «¿Cuál me sugieres para comenzar?» o «¿Qué me recomiendas?»
- **THEN** el asistente recomienda puntos de partida adecuados para un usuario nuevo

### Requirement: Metaconocimiento, confianza y privacidad

El asistente SHALL responder preguntas sobre el origen de su información, su actualización, sus límites, su privacidad y la posibilidad de escalar a una persona, sin afirmar que tiene acceso a internet, al sistema real o a datos del usuario.

#### Scenario: Origen de la información

- **WHEN** el usuario pregunta «¿De dónde sacas la información?»
- **THEN** el asistente explica que consulta el contenido indexado del manual

#### Scenario: Actualización del manual

- **WHEN** el usuario pregunta «¿Estás actualizado?»
- **THEN** el asistente aclara que depende de la versión del manual incluida en el build

#### Scenario: Privacidad

- **WHEN** el usuario pregunta «¿Guardas lo que escribo?» o «¿Envías mis datos?»
- **THEN** el asistente explica que no envía consultas a servicios externos ni persiste la conversación

#### Scenario: Acceso al sistema real

- **WHEN** el usuario pregunta «¿Puedes ver el sistema real?»
- **THEN** el asistente aclara que solo consulta el manual y no opera el sistema

#### Scenario: Atención humana

- **WHEN** el usuario pide hablar con una persona o con soporte
- **THEN** el asistente explica que no puede transferir la conversación y orienta sobre el manual o el soporte de Agrimpex

### Requirement: Control conversacional con contexto

El asistente SHALL recordar la última consulta, los últimos resultados y la intención inmediata para resolver seguimientos como repetir, reformular, corregir, pedir más resultados o volver al tema anterior, sin reiniciar la conversación.

#### Scenario: Más resultados

- **WHEN** el usuario pide «Dame más resultados» después de una búsqueda
- **THEN** el asistente muestra resultados adicionales de la misma consulta si existen

#### Scenario: Corrección de la consulta

- **WHEN** el usuario escribe «No era eso, me refería a contenedores»
- **THEN** el asistente usa la corrección para refinar la búsqueda anterior

#### Scenario: Repetición

- **WHEN** el usuario escribe «Repítelo» después de una respuesta
- **THEN** el asistente repite la última respuesta sin realizar una búsqueda nueva

#### Scenario: Otra opción

- **WHEN** el usuario escribe «Otra opción» o «Muéstrame otra» después de una búsqueda
- **THEN** el asistente presenta otro resultado de la misma consulta si existe

#### Scenario: Volver al tema anterior

- **WHEN** el usuario escribe «Volvamos a lo anterior» después de cambiar de tema
- **THEN** el asistente recupera la consulta o el tema inmediatamente anterior

#### Scenario: Seguimiento con contexto

- **WHEN** el usuario pregunta «¿Me sigues?» después de una búsqueda
- **THEN** el asistente confirma que sigue la conversación y menciona el tema consultado

#### Scenario: Seguimiento sin contexto

- **WHEN** el usuario pide «Dame más resultados» sin una búsqueda previa
- **THEN** el asistente solicita una consulta en lugar de buscar palabras sueltas

### Requirement: Límites de alcance y temas externos

El asistente SHALL detectar preguntas sobre temas ajenos al manual —clima, noticias, hora, deportes, cocina, salud, traducciones, cálculos y similares— y SHALL explicar que solo puede consultar el manual, sin mostrar tarjetas de resultados.

#### Scenario: Clima

- **WHEN** el usuario pregunta «¿Cómo está el tiempo?»
- **THEN** el asistente explica que el clima está fuera de su alcance y no muestra tarjetas

#### Scenario: Noticias y actualidad

- **WHEN** el usuario pregunta «¿Quién es el presidente?»
- **THEN** el asistente explica que no consulta noticias y no muestra tarjetas

#### Scenario: Saludo con tema externo

- **WHEN** el usuario escribe «Hola, ¿cómo está el clima?»
- **THEN** el asistente conserva el saludo, aclara el alcance y no muestra tarjetas

#### Scenario: Falsos positivos del dominio

- **WHEN** el usuario busca «estado del contenedor», «fecha de hoy» o «Presidente»
- **THEN** el asistente los trata como consultas del manual y no como temas externos
