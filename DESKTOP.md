# Versión de escritorio (Electron)

La app de escritorio sirve el build estático de Docusaurus desde un servidor local
(`127.0.0.1`) en un puerto libre, por lo que funciona sin conexión y sin depender
de un servidor externo. El enlace «Volver al sistema» se abre en el navegador.

## Requisitos

- Node.js 20 o superior y npm.
- Para generar instaladores de Windows desde Linux se necesita `wine`.
- Los instaladores de macOS solo se pueden generar en macOS (o con CI).

## Desarrollo

```bash
npm ci

# Terminal 1: sitio con recarga en caliente
npm run start:web

# Terminal 2: ventana Electron apuntando al dev server
npm run desktop:dev
```

## Build y empaquetado

```bash
# Solo compila el sitio (genera build/)
npm run desktop:build

# Carpeta ejecutable sin instalador (rápido para probar)
npm run desktop:pack

# Instaladores de la plataforma actual
npm run desktop:dist

# Instaladores por plataforma
npm run desktop:dist:linux
npm run desktop:dist:win
npm run desktop:dist:mac
```

> Si la descarga de Electron desde GitHub es lenta o falla, usa las variantes
> `desktop:pack:local` / `desktop:dist:local`: reutilizan el binario ya instalado
> en `node_modules/electron/dist` en lugar de descargarlo de nuevo.

Los artefactos quedan en `dist/`:

| Plataforma | Archivos |
| --- | --- |
| Linux | `Agrimpex-Manual-<versión>-<arch>.AppImage`, `.deb` |
| Windows | `Agrimpex-Manual-Setup-<versión>-<arch>.exe`, `Agrimpex-Manual-Portable-<versión>-<arch>.exe` |
| macOS | `Agrimpex-Manual-<versión>-<arch>.dmg` |

Para una prueba rápida sin instalador también sirve `dist/linux-unpacked/` (o
`win-unpacked/` / `mac/`): esa carpeta se puede copiar completa a otro equipo de
la misma plataforma y arquitectura.

## Distribución

- **Linux AppImage**: `chmod +x Agrimpex-Manual-*.AppImage` y ejecutar.
- **Linux .deb**: `sudo apt install ./Agrimpex-Manual-*.deb`.
- **Windows**: ejecutar el `Setup` (instala accesos directos) o el `Portable`
  (no requiere instalación). Los binarios no están firmados, así que SmartScreen
  puede mostrar una advertencia: *Más información → Ejecutar de todas formas*.
- **macOS**: abrir el `.dmg` y arrastrar la app a Aplicaciones. Al no estar
  firmada, la primera vez hay que hacer clic derecho → *Abrir* (o
  `xattr -cr /Applications/Agrimpex\ Manual.app`).

## Integración continua

`.github/workflows/desktop.yml` compila los instaladores de Linux, Windows y
macOS en GitHub Actions (manual o al publicar un tag `v*`) y los deja como
artefactos descargables del workflow.

## Estructura

```
electron/
  main.js       # ventana, instancia única, enlaces externos
  server.js     # servidor estático del build (rutas limpias y SPA)
  assets/       # iconos de la app (png/ico)
build/          # salida de Docusaurus (se copia a resources/build)
dist/           # instaladores generados por electron-builder
```
