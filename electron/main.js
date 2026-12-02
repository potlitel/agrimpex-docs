'use strict';

const { app, BrowserWindow, dialog, shell } = require('electron');
const fs = require('fs');
const path = require('path');

const { createStaticServer, listen } = require('./server');

const APP_NAME = 'Manual Agrimpex';
const APP_ID = 'cu.eicma.agrimpex.manual';
const DEV_URL = process.env.AGRIMPEX_DEV_URL || 'http://localhost:3000';
const IS_DEV = process.argv.includes('--dev') || Boolean(process.env.AGRIMPEX_DEV_URL);
const REQUESTED_PORT = Number.parseInt(process.env.AGRIMPEX_PORT || '0', 10);

const BUILD_DIR = app.isPackaged
  ? path.join(process.resourcesPath, 'build')
  : path.join(__dirname, '..', 'build');

let staticServer = null;
let appUrl = null;

app.setName(APP_NAME);
if (process.platform === 'win32') {
  app.setAppUserModelId(APP_ID);
}

function openExternal(url) {
  try {
    const { protocol } = new URL(url);
    if (['http:', 'https:', 'mailto:'].includes(protocol)) {
      shell.openExternal(url);
    }
  } catch {
    // URL inválida: se ignora.
  }
}

async function ensureServer() {
  if (appUrl) return appUrl;

  const indexPath = path.join(BUILD_DIR, 'index.html');
  if (!fs.existsSync(indexPath)) {
    throw new Error(
      `No se encontró el sitio compilado en:\n${BUILD_DIR}\n\n` +
        'Ejecuta "npm run desktop:build" antes de empaquetar o iniciar la app.',
    );
  }

  staticServer = createStaticServer(BUILD_DIR);
  const port = await listen(
    staticServer,
    Number.isFinite(REQUESTED_PORT) ? REQUESTED_PORT : 0,
  );
  appUrl = `http://127.0.0.1:${port}`;
  return appUrl;
}

async function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 960,
    minHeight: 600,
    show: false,
    backgroundColor: '#ffffff',
    title: `${APP_NAME} - Manual de Usuario`,
    icon: path.join(__dirname, 'assets', 'icon.png'),
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false,
    },
  });

  win.once('ready-to-show', () => win.show());

  win.webContents.setWindowOpenHandler(({ url }) => {
    openExternal(url);
    return { action: 'deny' };
  });

  win.webContents.on('will-navigate', (event, url) => {
    if (appUrl && !url.startsWith(appUrl) && /^https?:/i.test(url)) {
      event.preventDefault();
      openExternal(url);
    }
  });

  try {
    const targetUrl = IS_DEV ? DEV_URL : await ensureServer();
    await win.loadURL(targetUrl);
  } catch (error) {
    dialog.showErrorBox(
      'No se pudo iniciar el manual',
      error && error.message ? error.message : String(error),
    );
    app.quit();
  }

  return win;
}

const hasSingleInstanceLock = app.requestSingleInstanceLock();

if (!hasSingleInstanceLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    const [win] = BrowserWindow.getAllWindows();
    if (!win) return;
    if (win.isMinimized()) win.restore();
    win.focus();
  });

  app.whenReady().then(async () => {
    await createWindow();

    app.on('activate', async () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        await createWindow();
      }
    });
  });
}

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('will-quit', () => {
  if (staticServer) {
    staticServer.close();
    staticServer = null;
  }
});
