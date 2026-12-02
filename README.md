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

### 💾 Copiar la app en una memoria USB

La app se distribuye como **un solo archivo ejecutable** por sistema operativo. No necesita instalación, Node.js ni conexión a internet.

| Sistema destino | Archivo a llevar | Cómo se ejecuta |
|---|---|---|
| Linux x86_64 | `Agrimpex-Manual-<versión>-x86_64.AppImage` | `chmod +x` y doble clic |
| Windows x64 (portable) | `Agrimpex-Manual-Portable-<versión>-x64.exe` | doble clic |
| Windows x64 (instalable) | `Agrimpex-Manual-Setup-<versión>-x64.exe` | instalador con accesos directos |
| Linux (instalable) | `Agrimpex-Manual-<versión>-amd64.deb` | `sudo apt install ./archivo.deb` |

> Un mismo archivo no funciona en Linux y Windows a la vez: lleva el que corresponda al equipo destino. Los nombres incluyen la versión; si actualizas la app, cambia también el archivo de la memoria.

#### 🐧 Linux (AppImage)

1. Copiar a la memoria USB:

   ```bash
   cp dist/Agrimpex-Manual-1.0.0-x86_64.AppImage /media/$USER/TU_USB/Manual-Agrimpex.AppImage
   ```

   (o arrastrarlo desde el explorador de archivos).

2. En el otro equipo, dar permiso de ejecución (si se perdió al copiar, por ejemplo en FAT32):

   ```bash
   chmod +x Manual-Agrimpex.AppImage
   ```

   También vale: clic derecho → Propiedades → *Permitir ejecutar como programa*.

3. Ejecutar:

   ```bash
   ./Manual-Agrimpex.AppImage
   ```

   o doble clic. Abre la ventana del manual directamente.

4. Si el equipo no tiene FUSE (raro, pero pasa en algunas distros):

   ```bash
   ./Manual-Agrimpex.AppImage --appimage-extract-and-run
   ```

#### 🪟 Windows (portable)

1. Generar el `.exe` en un equipo Windows o desde GitHub Actions:
   - En Windows: `npm run desktop:dist:win`.
   - O en GitHub → **Actions** → workflow **Desktop** → *Run workflow* (o publicar un tag `v*`) → descargar el artefacto `agrimpex-manual-win`.

2. Copiar a la memoria USB:

   ```
   Agrimpex-Manual-Portable-<versión>-x64.exe
   ```

3. En el equipo destino, doble clic. No requiere instalación ni permisos de administrador.

4. Si SmartScreen muestra una advertencia (el binario no está firmado): *Más información* → *Ejecutar de todas formas*.

> El `Setup` instala la app con accesos directos; el `Portable` es el que se lleva en USB. Ambos son para Windows 10/11 x64.

#### 🔄 Actualizar la memoria tras cambios en la web

```bash
# Linux: regenera el AppImage en dist/
npm run desktop:dist:local

# Windows: regenerar en Windows o desde el workflow Desktop de GitHub Actions
npm run desktop:dist:win
```

Después reemplaza el archivo antiguo de la memoria por el nuevo.

### 🧪 Compilar Windows con GitHub Actions

El `.exe` de Windows se puede generar sin tener Windows, usando el workflow **Desktop**:

1. Subir los cambios: `git push origin main`.
2. En GitHub: **Actions → Desktop → Run workflow**.
3. Elegir `windows` en **Plataforma** y ejecutar.
4. Descargar el artefacto **`agrimpex-manual-win`** y descomprimirlo.

Dentro están `Agrimpex-Manual-Setup-<versión>-x64.exe`,
`Agrimpex-Manual-Portable-<versión>-x64.exe` y `SHA256SUMS-win.txt`.

Detalles completos del workflow (matriz, caché, checksums, releases y solución
de problemas) en [DESKTOP.md](DESKTOP.md#integración-continua-github-actions).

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

- El panel se abre y se cierra con una animación que nace y regresa a la
  burbuja. Si el sistema tiene activada la preferencia de **movimiento
  reducido**, la transición se reduce al mínimo y la interacción no cambia.
- Escribe una consulta (por ejemplo, «cómo creo un usuario» o «desaduanaje») y
  pulsa `Enter`.
- Al enviar un mensaje, aparece un indicador animado de escritura mientras el
  asistente prepara la respuesta.
- El asistente muestra hasta tres secciones relevantes; usa **Ver en el manual**
  para abrir la página y el ancla correspondientes. Si hay más coincidencias,
  ofrece el chip **Dame más resultados**.
- Los chips de sugerencias permiten empezar con consultas frecuentes. Si no hay
  resultados, propone alternativas.
- También responde saludos, agradecimientos, despedidas, disculpas, elogios,
  quejas, empatía, identidad y preguntas sobre su funcionamiento. Si combinas un
  saludo o un lead social con una consulta («Hola, ¿cómo creo un usuario?»),
  primero te saluda y después busca la parte técnica.
- Si eres nuevo, escribe «Soy nuevo, ¿por dónde empiezo?» o «Dame un tour» y
  propone un recorrido inicial con consultas sugeridas, sin lanzar búsquedas
  arbitrarias.
- Si preguntas por algo externo (clima, noticias, hora, recetas, etc.), te indica
  que solo puede consultar el manual y te ofrece alternativas.

### 🧭 Control conversacional

El asistente recuerda la última consulta durante la sesión (sin persistirla) y
entiende seguimientos:

- **Dame más resultados** y **Otra opción** muestran resultados adicionales de la
  misma consulta, sin repetir la búsqueda.
- **Repítelo** repite la última respuesta.
- **No entendí** o **Reformúlalo** pide precisar qué parte no quedó clara y
  ofrece reformular la búsqueda.
- **No era eso, me refería a contenedores** usa la corrección como nueva
  búsqueda.
- **Volvamos a lo anterior** recupera el tema anterior.
- **¿Me sigues?** confirma la conversación y menciona el tema consultado.
- Si pides un seguimiento sin una búsqueda previa, el asistente pide una consulta
  en lugar de buscar palabras sueltas.

El estado mínimo (`lastQuery`, `lastResults`, `resultCursor`, `lastReply` y
`topicStack`) vive en memoria en `DocsAssistant`; se reinicia al recargar la
página y nunca se envía ni se guarda fuera de la sesión.

### 💬 Catálogo de intenciones

La capa conversacional está en
`src/components/DocsAssistant/conversation.mjs`. El catálogo es declarativo:
cada intención declara `id`, `category`, `priority`, un objeto `match` y sus
`responses`. El resolver evalúa de mayor a menor prioridad y se detiene en la
primera coincidencia.

```js
{
  id: 'bienvenida',
  category: 'courtesy',
  priority: 55,
  match: {
    exact: [['bienvenido'], ['bienvenida']],
    startsWith: [['bienvenido', 'al', 'manual']],
    contains: [['te', 'damos', 'la', 'bienvenida']],
    regex: [/^bienvenid[oa]\b/],
  },
  responses: ['¡Bienvenido! ¿Qué necesitas consultar?'],
  suggestions: DEFAULT_SUGGESTIONS,
}
```

- `match.exact` exige que el mensaje completo coincida.
- `match.startsWith` y `match.contains` comparan secuencias de palabras.
- `match.regex` se evalúa contra el texto normalizado (minúsculas y sin tildes).
- Los leads sociales («genial», «ok», «perfecto»…) se retiran del inicio para no
  ocultar la intención o la consulta que viene detrás.
- Las categorías disponibles son `control`, `onboarding`, `availability`,
  `comprehension`, `meta`, `courtesy`, `praise`, `complaint`, `empathy`,
  `identity`, `capabilities`, `smalltalk` y `scope`.

Para añadir una fórmula nueva basta con agregar un objeto a
`CONVERSATION_INTENTS`; no hay que tocar el resolver. Los saludos nuevos se
añaden a `CONVERSATION_GREETINGS` con `tokens` y `display`. Los temas externos se
declaran en `OUT_OF_SCOPE_TOPICS` con frases completas para no bloquear consultas
del dominio como «estado del contenedor», «fecha de hoy» o «Presidente»:

```js
{
  id: 'weather',
  label: 'el clima',
  phrases: [['estado', 'del', 'tiempo'], ['clima'], ['temperatura']],
}
```

Después vuelve a compilar con `npm run build` (o `npm run desktop:build`) y
verifica la conversación con `npm run start:web`. También puedes ejecutar
`node scripts/check-assistant-conversation.mjs` para validar clasificación,
alcance y estado sin abrir el navegador.

### 🔒 Alcance y privacidad

- El asistente solo consulta el contenido del manual incluido en el build. No
  accede a internet, al sistema real de Agrimpex ni a datos del usuario.
- Las preguntas sobre clima, noticias, hora, deportes, recetas, salud,
  traducciones o cálculos explican que están fuera de alcance y no muestran
  tarjetas. Las consultas del dominio como «estado del contenedor», «fecha de
  hoy» o «Presidente» siguen buscando en el manual.
- Las respuestas sobre origen, actualización, privacidad y atención humana son
  contenido estático del catálogo. La privacidad es explícita: las consultas no
  se envían a servicios externos y la conversación no se guarda fuera de la
  sesión.
- El estado conversacional vive en memoria y se reinicia al recargar la página;
  no se escribe en `localStorage` ni en un backend.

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
