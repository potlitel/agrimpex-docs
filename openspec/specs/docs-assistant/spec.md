# docs-assistant Specification

## Purpose

Define el comportamiento de un asistente de búsqueda conversacional que permite encontrar secciones del manual en lenguaje natural, de forma offline y sin modelos de lenguaje.

## Requirements

### Requirement: Índice por secciones

El asistente SHALL indexar el contenido del manual con granularidad de sección (encabezados H2/H3), conservando por cada entrada el título de la página, la categoría, el encabezado de la sección, el texto plano y el `permalink`.

#### Scenario: Página con varias secciones

- **WHEN** una página del manual contiene un encabezado H1 y varias secciones H2/H3
- **THEN** el índice contiene una entrada por cada sección, con el encabezado y el `permalink` de su página

#### Scenario: Contenido previo al primer H2

- **WHEN** una página tiene texto introductorio antes de su primer encabezado H2
- **THEN** ese contenido se indexa como una entrada propia asociada a la página

#### Scenario: Tablas de contenido

- **WHEN** una sección contiene una tabla de campos o acciones
- **THEN** el texto de sus celdas forma parte del texto indexado de esa sección

### Requirement: Búsqueda full-text offline

El asistente SHALL resolver las consultas contra un índice en memoria, sin realizar peticiones de red, y SHALL devolver como máximo los tres fragmentos con mayor relevancia.

#### Scenario: Consulta con resultados

- **WHEN** el usuario escribe una consulta que coincide con una o más secciones del manual
- **THEN** el asistente muestra hasta tres fragmentos ordenados por relevancia

#### Scenario: Funcionamiento sin conexión

- **WHEN** el equipo no tiene conexión a internet
- **THEN** el asistente sigue buscando y respondiendo con el contenido indexado

### Requirement: Normalización y sinónimos del dominio

El asistente SHALL normalizar las consultas y el contenido (tildes, mayúsculas y signos), ignorar stopwords en español y expandir sinónimos del dominio antes de comparar, de modo que variantes equivalentes produzcan los mismos resultados.

#### Scenario: Consulta sin tildes

- **WHEN** el usuario busca «cedula» y el manual usa «cédula»
- **THEN** la búsqueda encuentra las secciones que contienen «cédula»

#### Scenario: Sinónimo del dominio

- **WHEN** el usuario busca «contenedor» y una sección usa «container»
- **THEN** la búsqueda incluye esa sección entre los resultados

#### Scenario: Pregunta con stopwords

- **WHEN** el usuario escribe «cómo creo un usuario»
- **THEN** la búsqueda prioriza las secciones sobre creación de usuarios e ignora «cómo» y «un»

### Requirement: Respuesta con cita al manual

El asistente SHALL presentar cada resultado con el título de la página, el encabezado de la sección, un extracto del texto y un enlace «Ver en el manual» que navegue al `permalink` correspondiente.

#### Scenario: Selección de un resultado

- **WHEN** el usuario pulsa «Ver en el manual» en un resultado
- **THEN** el sitio navega a la página y sección del manual asociadas a ese resultado

#### Scenario: Respuesta sin contenido inventado

- **WHEN** el asistente responde a una consulta
- **THEN** el texto mostrado proviene del contenido indexado del manual y no se generan respuestas ajenas a él

### Requirement: Sugerencias y fallback

El asistente SHALL saludar al abrirse, SHALL ofrecer consultas sugeridas y, cuando no encuentre coincidencias, SHALL responder que no encontró el tema y proponer consultas alternativas.

#### Scenario: Apertura del asistente

- **WHEN** el usuario abre la burbuja de chat por primera vez
- **THEN** el asistente muestra un saludo y una lista de consultas sugeridas

#### Scenario: Consulta sin resultados

- **WHEN** el usuario escribe una consulta que no coincide con ninguna sección
- **THEN** el asistente indica que no lo encontró y muestra sugerencias para reformular la búsqueda

### Requirement: Operación accesible por teclado

La burbuja del asistente SHALL poder abrirse, usarse y cerrarse con teclado, SHALL exponer semántica de diálogo y SHALL devolver el foco al elemento que la abrió al cerrarse.

#### Scenario: Apertura y cierre con teclado

- **WHEN** el usuario activa el asistente con el teclado y posteriormente lo cierra con Escape
- **THEN** el foco vuelve al elemento desde el que se abrió el asistente

### Requirement: Portabilidad web y escritorio

El asistente SHALL funcionar con el mismo comportamiento en el sitio Docusaurus y en la aplicación Electron, sin requerir servicios externos ni configuración adicional.

#### Scenario: Uso desde la app de escritorio

- **WHEN** el usuario abre el manual empaquetado con Electron y utiliza el asistente
- **THEN** la búsqueda y las respuestas funcionan igual que en el sitio web, sin conexión a internet
