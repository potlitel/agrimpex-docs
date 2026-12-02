'use strict';

/**
 * Servidor HTTP estático mínimo para el build de Docusaurus.
 * Se usa tanto en desarrollo como en la app empaquetada para que las rutas
 * absolutas del sitio (`/assets/...`, `/docs/...`) funcionen sin depender de
 * un servidor externo ni de un puerto fijo.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.eot': 'application/vnd.ms-fontobject',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.pdf': 'application/pdf',
};

function parsePathname(requestUrl) {
  try {
    return decodeURIComponent(new URL(requestUrl || '/', 'http://127.0.0.1').pathname);
  } catch {
    return '/';
  }
}

function isInside(root, candidate) {
  const relative = path.relative(root, candidate);
  return relative === '' || (!relative.startsWith('..') && !path.isAbsolute(relative));
}

/**
 * Resuelve una ruta del sitio a un archivo real del build.
 * Soporta rutas limpias (`/docs/intro`), con barra final (`/docs/intro/`)
 * y archivos con extensión (`/assets/css/main.css`).
 */
function resolveRequestPath(buildDir, requestUrl) {
  const root = path.resolve(buildDir);
  const pathname = parsePathname(requestUrl);
  const relative = pathname.replace(/^[/\\]+/, '');

  const candidates =
    relative === ''
      ? ['index.html']
      : [relative, `${relative}.html`, path.posix.join(relative, 'index.html')];

  for (const candidate of candidates) {
    const resolved = path.resolve(root, candidate);
    if (!isInside(root, resolved)) continue;
    try {
      if (fs.statSync(resolved).isFile()) return resolved;
    } catch {
      // Siguiente candidato.
    }
  }

  return null;
}

function sendFile(res, filePath, statusCode, isHeadRequest) {
  fs.readFile(filePath, (error, data) => {
    if (error) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Internal server error');
      return;
    }

    const extension = path.extname(filePath).toLowerCase();
    const immutable = filePath.includes(`${path.sep}assets${path.sep}`);
    const headers = {
      'Content-Type': MIME_TYPES[extension] || 'application/octet-stream',
      'Cache-Control': immutable
        ? 'public, max-age=31536000, immutable'
        : 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    };

    res.writeHead(statusCode, headers);
    res.end(isHeadRequest ? undefined : data);
  });
}

function createStaticServer(buildDir) {
  const root = path.resolve(buildDir);

  return http.createServer((req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { Allow: 'GET, HEAD' });
      res.end();
      return;
    }

    const isHeadRequest = req.method === 'HEAD';
    const pathname = parsePathname(req.url);
    const filePath = resolveRequestPath(root, req.url);

    if (filePath) {
      sendFile(res, filePath, 200, isHeadRequest);
      return;
    }

    const isAsset = path.posix.extname(pathname) !== '';
    const fallback = path.join(root, isAsset ? '404.html' : 'index.html');

    if (fs.existsSync(fallback)) {
      sendFile(res, fallback, isAsset ? 404 : 200, isHeadRequest);
      return;
    }

    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
  });
}

/** Escucha en `port` (0 = puerto libre asignado por el sistema). */
function listen(server, port = 0, host = '127.0.0.1') {
  return new Promise((resolve, reject) => {
    const onError = (error) => {
      server.removeListener('listening', onListening);
      reject(error);
    };
    const onListening = () => {
      server.removeListener('error', onError);
      resolve(server.address().port);
    };

    server.once('error', onError);
    server.once('listening', onListening);
    server.listen(port, host);
  });
}

module.exports = {
  createStaticServer,
  listen,
  resolveRequestPath,
  parsePathname,
  MIME_TYPES,
};
