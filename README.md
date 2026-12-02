# 📚 Agrimpex - Manual de Usuario 🌾

> 🖥️ Sistema de Gestión de Importaciones - Documentación oficial

[![Docusaurus](https://img.shields.io/badge/Docusaurus-3.9.2-blue?style=flat&logo=docusaurus)](https://docusaurus.io)
[![React](https://img.shields.io/badge/React-19.0.0-61DAFB?style=flat&logo=react)](https://react.dev)
[![Node](https://img.shields.io/badge/Node.js-%3E%3D20.0-339933?style=flat&logo=node.js)
[![Licencia](https://img.shields.io/badge/Licencia-Propietaria-orange)](https://eicma.cu)

---

## 📋 Descripción del Proyecto

**Agrimpex** es un sistema integral de gestión de importaciones desarrollado por **[EICMA Soft](https://eicma.cu)** 🇨🇺, diseñado para optimizar y controlar todo el proceso de importación de mercancías.

Este repositorio contiene la **documentación oficial del usuario** 📖, construida con [Docusaurus](https://docusaurus.io), un generador moderno de sitios estáticos basado en React.

### 🛠️ Tecnologías Utilizadas

| Tecnología | Propósito |
|------------|-----------|
| 🦖 Docusaurus 3.9.2 | Framework de documentación |
| ⚛️ React 19.0.0 | UI del sitio |
| 📝 MDX | Markdown + JSX |
| 🎨 TailwindCSS | Estilos (en la app principal) |

### 📱 Aplicación Principal

El sistema Agrimpex (no incluido en este repositorio) está desarrollado con:
- **Frontend**: 🌐 Angular + TailwindCSS
- **Backend**: 🔧 Symfony (API Platform) con JWT
- **Base de datos**: 🗄️ MySQL

---

## 📦 Instalación

```bash
# 📥 Clonar el repositorio
git clone https://github.com/usuario/agrimpex-docs.git
cd agrimpex-docs

# 📚 Instalar dependencias
yarn install
# o si prefieres npm
npm install
```

---

## 🚀 Desarrollo Local

```bash
# 🏃 Iniciar servidor de desarrollo web
npm run start:web
```

Este comando inicia un servidor de desarrollo local y abre automaticamente tu navegador 🌐. La mayoría de los cambios se reflejan en tiempo real sin necesidad de reiniciar el servidor.

> 📝 **Nota:** El servidor estará disponible en `http://localhost:3000`

Para la ventana de escritorio, con el servidor web anterior en ejecución:

```bash
npm run desktop:dev
```

Ver [DESKTOP.md](DESKTOP.md) para generar instaladores y distribuirlos.

---

## 🏗️ Construcción para Producción

```bash
# 📦 Generar contenido estático
yarn build
# o
npm run build
```

Este comando genera contenido estático en el directorio `build` 📁, que puede ser desplegado en cualquier servicio de hosting estático.

### 🔗 Destino del botón «Volver al sistema»

El enlace de la cabecera se configura en el momento de la compilación con `AGRIMPEX_BACKOFFICE_URL`:

```bash
AGRIMPEX_BACKOFFICE_URL=https://backoffice.eicma.cu npm run build
```

Si la variable no está definida o no es una URL `http`/`https` válida, se usa `https://agrimpex.eicma.cu`. El sitio es estático: el valor queda incluido en el bundle, por lo que hay que **volver a compilar** para cambiarlo.

---

## ☁️ Despliegue

### Usando SSH (recomendado 🔐):

```bash
USE_SSH=true yarn deploy
```

### Sin SSH:

```bash
GIT_USER=<Tu_usuario_de_GitHub> yarn deploy
```

Este comando construye el sitio web y lo envía a la rama `gh-pages` 📤, listo para ser alojado en GitHub Pages.

---

## 🖥️ Versión de Escritorio

El manual también se distribuye como aplicación de escritorio (Electron) que
funciona sin conexión y sin servidor externo:

```bash
npm run desktop:pack   # carpeta ejecutable en dist/ (prueba rápida)
npm run desktop:dist   # instaladores de la plataforma actual
```

Instrucciones completas (Windows, Linux, macOS, firma y CI) en
[DESKTOP.md](DESKTOP.md).

### 🔁 Regenerar la app tras cambios en la web

La app **no lee los archivos fuente**: incluye una copia del sitio compilado.
Cada vez que cambien `docs/`, `src/`, `static/`, `sidebars.js` o
`docusaurus.config.js` hay que volver a compilar y empaquetar:

```bash
# 1. Verificar los cambios en el navegador (opcional)
npm run start:web

# 2. Generar el paquete actualizado
npm run desktop:pack   # prueba rápida -> dist/<plataforma>-unpacked/
npm run desktop:dist   # instaladores finales -> dist/
```

> Los scripts `desktop:*` ya ejecutan `docusaurus build` antes de empaquetar.
> Si quieres validar solo el sitio, usa `npm run desktop:build`.

**Antes de distribuir una nueva versión:**

```bash
# Subir la versión para no sobrescribir el instalador anterior
npm version patch --no-git-tag-version

# Si cambió el logo, reemplazar también los iconos
# electron/assets/icon.png (1024x1024) y electron/assets/icon.ico
```

- `build/` y `dist/` son salidas generadas y están en `.gitignore`; no se suben al repositorio.
- Si el paquete sale incompleto o con caché vieja: `npm run clear && rm -rf build dist` y repetir.
- Si la descarga de Electron falla o es lenta: `npm run desktop:pack:local` o `npm run desktop:dist:local`.
- Para Windows/macOS, generar los instaladores en ese sistema o ejecutar el workflow **Desktop** de GitHub Actions (manual o tag `v*`) y descargar los artefactos.
- Verificar el paquete abriéndolo desde `dist/` y comprobando una página, la búsqueda y el botón «Volver al sistema».

---

## 📂 Estructura del Proyecto

```
agrimpex-docs/
├── 📄 docs/                  # 📖 Documentación en Markdown
│   ├── 🔐 auth/              # Documentación de autenticación
│   ├── ⚙️ administracion/    # Módulo de administración
│   ├── 🚚 logistica/         # Módulo de logística
│   ├── 📑 nomenclaturas/     # Catálogos y nomenclaturas
│   └── 🔒 seguridad/         # Documentación de seguridad
├── 🎨 src/                   # Código fuente custom
│   ├── 📊 css/               # Estilos personalizados
│   └── 🧩 components/        # Componentes React
├── 🖼️ static/                # Activos estáticos (imágenes, favicon)
├── 🖥️ electron/              # App de escritorio (main, servidor estático, iconos)
├── ⚙️ scripts/                # Utilidades y scripts
├── 📝 docusaurus.config.js   # Configuración de Docusaurus
└── 📑 sidebars.js            # Configuración de navegación
```

---

## 📖 Contenido de la Documentación

La documentación cubre los siguientes módulos 📚:

1. **📌 Introducción** - ¿Qué es Agrimpex?
2. **🔐 Autenticación** - Sistema de login y seguridad
3. **👥 Administración** - Gestión de usuarios y grupos
4. **🚚 Logística** - Importaciones, contenedores, desaduanaje, entregas
5. **📑 Nomenclaturas** - Catálogos (17 tipos: países, contenedores, monedas, productos...)
6. **🔒 Seguridad** - Trazabilidad y auditoría

---

## 🤖 Asistente de búsqueda del manual

La burbuja **Asistente** (abajo a la derecha) abre un chat que busca por secciones
del manual en lenguaje natural. Funciona con el índice local generado en el
build, sin modelos de lenguaje, backend ni conexión a internet, tanto en el
sitio web como en la app de escritorio.

- Escribe una consulta (por ejemplo, «cómo creo un usuario» o «desaduanaje») y
  pulsa `Enter`.
- Al enviar un mensaje, aparece un indicador animado de escritura mientras el
  asistente prepara la respuesta.
- El asistente muestra hasta tres secciones relevantes; usa **Ver en el manual**
  para abrir la página y el ancla correspondientes.
- Los chips de sugerencias permiten empezar con consultas frecuentes. Si no hay
  resultados, propone alternativas.
- También responde saludos, agradecimientos, despedidas y preguntas sobre su
  funcionamiento. Si combinas un saludo con una consulta («Hola, ¿cómo creo un
  usuario?»), primero te saluda y después busca la parte técnica.
- Si preguntas por algo externo (clima, noticias, hora, recetas, etc.), te indica
  que solo puede consultar el manual y te ofrece alternativas.

### 💬 Conversación y formalidades

La capa conversacional está en
`src/components/DocsAssistant/conversation.mjs`. Reconoce saludos, cómo estás,
identidad, capacidades, agradecimientos, despedidas, disculpas, afirmaciones,
solicitudes de atención humana, quejas y small talk. Los mensajes puramente
sociales no consultan el índice; los mixtos conservan el saludo y buscan la
consulta técnica.

Para añadir una fórmula nueva, agrega un objeto a `CONVERSATION_INTENTS` con sus
patrones normalizados (minúsculas, sin tildes y separados por palabras) y sus
respuestas:

```js
{
  id: 'bienvenida',
  patterns: [['bienvenido'], ['bienvenida']],
  responses: ['¡Bienvenido! ¿Qué necesitas consultar?'],
  suggestions: DEFAULT_SUGGESTIONS,
}
```

Los saludos nuevos se añaden a `CONVERSATION_GREETINGS` con `tokens` y
`display`. Los temas externos se declaran en `OUT_OF_SCOPE_TOPICS` con frases
completas para no bloquear consultas del dominio como «estado del contenedor»:

```js
{
  id: 'weather',
  label: 'el clima',
  phrases: [['estado', 'del', 'tiempo'], ['clima'], ['temperatura']],
}
```

Después vuelve a compilar con `npm run build` (o `npm run desktop:build`) y
verifica la conversación con `npm run start:web`.

### 🔤 Ampliar stopwords y sinónimos

Las stopwords en español y los sinónimos del dominio están en
`src/components/DocsAssistant/normalization.mjs`. Para que una variante nueva
encuentre el mismo contenido, añade una entrada en `SYNONYMS` con la variante
normalizada (minúsculas y sin tildes) como clave y el término canónico como
valor:

```js
export const SYNONYMS = {
  // ...
  container: 'contenedor',
  documento: 'cedula',
  shipment: 'envio',
};
```

El mismo diccionario se aplica al indexar y al consultar. Después del cambio,
vuelve a compilar con `npm run build` (o `npm run desktop:build` para la app de
escritorio) y verifica la búsqueda con `npm run start:web`.

---

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! 🎉 Por favor, lee las [guías de contribución](https://gitlab.eicma.cu/eicma/agrimpex) para más detalles.

---

## 📞 Contacto

| Canal | Enlace |
|-------|--------|
| 🌐 Sitio Web | [https://eicma.cu](https://eicma.cu) |
| 📧 Email | contacto@eicma.cu |

---

## 📅 Información del Proyecto

- **Versión**: 1.0.0
- **Última actualización**: 2026
- **Desarrollador**: EICMA Soft 🇨🇺
- **Licencia**: Propietaria

---

<div align="center">

🇨🇺 *Desarrollado con ❤️ por EICMA Soft*

</div>
