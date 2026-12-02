# Tasks

## 1. Auditoría del contenido actual

- [x] 1.1 Auditar en `docs/` la estructura de headings, tablas, textos largos y recursos visuales, y registrar los hallazgos en el change
- [x] 1.2 Verificar con `npm run check:docs` que la auditoría no altera cobertura documental

## 2. Contenido accesible (`docs-content-accessibility`)

- [x] 2.1 Alinear el contenido del manual con un único encabezado de nivel 1 y encabezados secuenciales sin saltos, y verificar el resultado en una página de muestra
- [x] 2.2 Aplicar semántica a las tablas de contenido (caption, `th` con `scope`) mediante MDX o markup semántico, y dividir las tablas complejas, verificando con el spec

## 3. Contenido responsivo (`docs-content-responsiveness`)

- [x] 3.1 Añadir contenedor de scroll y cabeceras sticky a las tablas de contenido, y verificar su comportamiento en contenedor estrecho
- [x] 3.2 Verificar que el contenido reflow sin scroll horizontal a 320 CSS px y con aumento de tamaño de texto

## 4. Contenido tipográfico (`docs-content-typography`)

- [x] 4.1 Aplicar tipografía legible (interlineado relativo, tamaños en `rem`, anchos de línea controlados) y fluida (`clamp`) en el contenido, y verificar con capturas
- [x] 4.2 Verificar contraste y legibilidad en modo claro y oscuro

## 5. Verificación de integración

- [x] 5.1 Ejecutar `npm run build` y `npm run check:docs`, y confirmar que no cambiaron rutas, capturas ni `package.json`

## Workflow follow-up

- Archive the change after the project's review requirements are satisfied.
