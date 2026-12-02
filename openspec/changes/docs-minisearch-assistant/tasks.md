# Tasks

## 1. Dependencia y normalización

- [x] 1.1 Añadir `minisearch` a `dependencies` e instalar; verificar con `npm ls minisearch` que no arrastra dependencias transitivas
- [x] 1.2 Crear el módulo de normalización con stopwords en español y sinónimos del dominio; verificar con un script `node` que «cédula»/«cedula» y «contenedor»/«container» convergen al mismo término

## 2. Índice por secciones

- [x] 2.1 Extraer una función pura de troceado (H2/H3 + intro) que use `doc.toc` para las anclas y limpie tablas/markup a texto plano; verificar con un fixture de página que genera una entrada por sección con `url` correcta
- [x] 2.2 Publicar `sections` en `setGlobalData` manteniendo `entries` intacto; verificar que la paleta actual sigue mostrando resultados tras el build

## 3. Asistente y UI

- [x] 3.1 Crear el componente `DocsAssistant` (burbuja, panel, historial, chips de sugerencias, tarjetas de resultado y botón «Ver en el manual»); verificar que abre, busca y navega en `npm run start:web`
- [x] 3.2 Añadir estilos del asistente alineados con el manual y montarlo en `Root.js`; verificar que no interfiere con `CommandPalette` ni con el layout móvil

## 4. Accesibilidad, sugerencias y fallback

- [x] 4.1 Implementar apertura/cierre por teclado, `role="dialog"`, foco inicial, restauración de foco y `aria-live`; verificar con teclado (Tab, Enter, Escape)
- [x] 4.2 Implementar saludo, sugerencias iniciales y mensaje de fallback con alternativas; verificar una consulta sin resultados y una consulta con sinónimo
- [x] 4.3 Respetar `prefers-reduced-motion` en las animaciones del panel; verificar con la preferencia activada

## 5. Integración y verificación

- [x] 5.1 Ejecutar `npm run build` y `npm run check:docs`; verificar que el sitio compila sin errores y la cobertura documental no cambia
- [x] 5.2 Empaquetar con `npm run desktop:pack:local` y probar el asistente en la app Electron sin conexión; verificar que busca y navega igual que en web
- [x] 5.3 Documentar el uso del asistente y cómo ampliar sinónimos en `DESKTOP.md` o `README.md`; verificar que las instrucciones coinciden con los comandos reales

## Workflow follow-up

- Archive the change after the project's review requirements are satisfied.
