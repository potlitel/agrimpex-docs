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

## Integración continua (GitHub Actions)

Workflow: [`.github/workflows/desktop.yml`](.github/workflows/desktop.yml)

Compila el sitio y genera los instaladores de Linux, Windows y macOS en runners
de GitHub, sin depender del equipo local ni de tener Wine/macOS instalado.

### Disparadores

| Evento | Qué hace |
| --- | --- |
| Manual (`workflow_dispatch`) | Compila la plataforma elegida: `all`, `linux`, `windows` o `macos`. |
| Push de un tag `v*` | Compila las tres plataformas y publica un **GitHub Release** con los instaladores y sus checksums. |

> El workflow solo construye lo que está **commiteado y pusheado**. Los cambios
> en el working tree no viajan a Actions hasta que hagas commit y push.

### Entrada manual

| Input | Valores | Default |
| --- | --- | --- |
| `platform` | `all`, `linux`, `windows`, `macos` | `all` |

### Jobs

1. **`setup`** (Ubuntu): construye la matriz JSON de plataformas según `platform`.
2. **`build`** (matriz): un job por plataforma, en paralelo (`fail-fast: false`).
3. **`release`** (solo tags `v*`): descarga los artefactos y crea el Release.

### Pasos del job de build

| Paso | Detalle |
| --- | --- |
| `actions/checkout@v4` | Código del commit o tag. |
| `actions/setup-node@v4` | Node 20 con caché de npm. |
| `actions/cache@v4` | Cachea `.cache/electron` y `.cache/electron-builder` por SO y lockfile. |
| `npm ci --ignore-scripts` | Instala dependencias sin scripts nativos (no se usan en el build). |
| `npm run desktop:build` | Compila Docusaurus con `--max-old-space-size=4096`. |
| `electron-builder --<target>` | Genera los instaladores con `--publish never`. |
| `node scripts/checksums.mjs` | Escribe `SHA256SUMS-<target>.txt` en `dist/`. |
| `actions/upload-artifact@v4` | Publica `agrimpex-manual-<target>` con retención de 14 días. |

### Artefactos por plataforma

| Target | Runner | Contenido del artefacto |
| --- | --- | --- |
| `linux` | `ubuntu-latest` | `.AppImage`, `.deb`, `SHA256SUMS-linux.txt` |
| `win` | `windows-latest` | `Setup.exe`, `Portable.exe`, `SHA256SUMS-win.txt` |
| `mac` | `macos-latest` | `.dmg` para x64 y arm64, `SHA256SUMS-mac.txt` |

Los nombres de los instaladores incluyen la versión de `package.json`
(por ejemplo `Agrimpex-Manual-Portable-1.0.0-x64.exe`).

### Verificar los checksums

Linux:

```bash
sha256sum -c SHA256SUMS-linux.txt
```

Windows (PowerShell):

```powershell
Get-FileHash .\Agrimpex-Manual-Portable-1.0.0-x64.exe -Algorithm SHA256
```

macOS:

```bash
shasum -a 256 -c SHA256SUMS-mac.txt
```

### Ejecutar el workflow

Desde GitHub:

1. Ir a **Actions → Desktop**.
2. Pulsar **Run workflow**.
3. Elegir la rama y la plataforma.
4. Esperar a que termine y descargar el artefacto desde la sección **Artifacts**.

Con `gh` (si está instalado y autenticado):

```bash
gh workflow run desktop.yml -f platform=windows
gh run list --workflow=desktop.yml
gh run watch
gh run download <run-id> -n agrimpex-manual-win
```

### Publicar una versión

```bash
# Crea commit + tag anotado con la nueva versión
npm version patch -m "chore(release): v%s"
git push origin main --follow-tags
```

El push del tag `v*` dispara la compilación de las tres plataformas y crea el
Release con los instaladores y los `SHA256SUMS-*.txt`. Mantén la versión del tag
igual a la de `package.json` para que los nombres de los archivos coincidan.

> `npm version` exige el árbol de trabajo limpio. El Release solo se publica si
> las tres plataformas terminan correctamente; si una falla, reejecuta ese job y
> vuelve a lanzar el workflow.

### Verificar el `.exe` de Windows

1. Descargar y descomprimir `agrimpex-manual-win`.
2. Copiar `Agrimpex-Manual-Portable-<versión>-x64.exe` a una memoria USB.
3. Ejecutarlo en Windows 10/11 x64 **sin Node.js instalado**.
4. Comprobar: apertura de la ventana, sidebar, imágenes, búsqueda (`Ctrl+K`),
   botón «Volver al sistema» y funcionamiento sin conexión.
5. Si SmartScreen advierte que no está firmado: *Más información → Ejecutar de
   todas formas*.

### Tiempos, caché y minutos

- Primera ejecución: **10-20 min** (descarga Electron y herramientas de NSIS).
- Con caché: **5-10 min**.
- macOS suele ser el job más lento.
- En repos públicos los minutos son gratuitos; en privados consumen cuota
  (Windows y macOS multiplican el costo).

### Permisos y secretos

- Usa el `GITHUB_TOKEN` automático; no hacen falta secretos adicionales.
- Permiso global `contents: read`; solo el job `release` pide `contents: write`.
- Los binarios no están firmados: SmartScreen (Windows) y Gatekeeper (macOS)
  mostrarán advertencias.

### Problemas comunes

| Síntoma | Causa probable | Solución |
| --- | --- | --- |
| No aparece el workflow | No está pusheado a `main` | `git push origin main` |
| `npm ci` falla | Lockfile desincronizado | `npm install --package-lock-only` y commit |
| Falla la descarga de Electron | Red del runner | Reejecutar el job; la caché ayuda en intentos posteriores |
| `if-no-files-found` | No se generó el instalador | Revisar el log de `electron-builder` |
| Release no se crea | El push no fue de un tag `v*` | Crear y pushear el tag |
| macOS falla y Windows no | Jobs independientes | `fail-fast: false` deja terminar los demás |

### Alternativa local

```bash
npm run desktop:dist:win   # requiere Windows o Wine
npm run desktop:dist:mac   # requiere macOS
```

Para Windows y macOS se recomienda el workflow; para Linux sirve
`npm run desktop:dist:local`.

## Estructura

```
electron/
  main.js       # ventana, instancia única, enlaces externos
  server.js     # servidor estático del build (rutas limpias y SPA)
  assets/       # iconos de la app (png/ico)
build/          # salida de Docusaurus (se copia a resources/build)
dist/           # instaladores generados por electron-builder
```
