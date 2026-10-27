import { APP_BASE_HREF } from '@angular/common';
import { CommonEngine } from '@angular/ssr';
import express from 'express';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import bootstrap from './src/main.server';
import { LEGACY_REDIRECTS } from './src/app/seo/redirects';
import { RESPONSE } from './src/app/seo/response.token';

// Public address of the site. Rendering uses this instead of the request's Host header,
// so a forged Host header can't make the server render or fetch from another origin.
const SITE_ORIGIN = process.env['SITE_ORIGIN'] || 'https://iotek.com.tr';
const SITE_HOST = new URL(SITE_ORIGIN).host;

// Build output with a content hash in the file name (main-ABCD1234.js) never changes, so it can be cached forever
const HASHED_FILE = /-[A-Z0-9]{8}\.(js|css)$/;

// The Express app is exported so that it can be used by serverless Functions.
export function app(): express.Express {
  const server = express();
  const serverDistFolder = dirname(fileURLToPath(import.meta.url));
  const browserDistFolder = resolve(serverDistFolder, '../browser');
  const indexHtml = join(serverDistFolder, 'index.server.html');

  const commonEngine = new CommonEngine();

  server.set('view engine', 'html');
  server.set('views', browserDistFolder);
  server.disable('x-powered-by');

  server.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  // One 301 per request to the final URL: www → bare domain, no trailing slash, old URLs → new pages
  server.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') return next();
    const query = req.originalUrl.slice(req.path.length);
    let path = req.path.replace(/\/{2,}/g, '/');
    if (path.length > 1 && path.endsWith('/')) path = path.replace(/\/+$/, '');
    const target = LEGACY_REDIRECTS[path.slice(1)];
    if (target) path = '/' + target;

    const wrongHost = req.hostname === `www.${SITE_HOST}`;
    if (!wrongHost && path === req.path) return next();
    res.redirect(301, (wrongHost ? SITE_ORIGIN : '') + path + query);
  });

  // Serve static files from /browser; a missing file is a plain 404 instead of a rendered page
  server.get('*.*', express.static(browserDistFolder, {
    index: false,
    setHeaders: (res, filePath) => {
      res.setHeader('Cache-Control', HASHED_FILE.test(filePath)
        ? 'public, max-age=31536000, immutable'
        : 'public, max-age=86400'); // images, PDFs, robots.txt, sitemap.xml: picked up within a day after a change
    }
  }), (req, res) => {
    res.status(404).type('text/plain').send('Not found');
  });

  // All regular routes use the Angular engine
  server.get('*', (req, res, next) => {
    const { originalUrl, baseUrl } = req;

    commonEngine
      .render({
        bootstrap,
        documentFilePath: indexHtml,
        url: `${SITE_ORIGIN}${originalUrl}`,
        publicPath: browserDistFolder,
        providers: [
          { provide: APP_BASE_HREF, useValue: baseUrl },
          { provide: RESPONSE, useValue: res }
        ],
      })
      .then((html) => res.send(html))
      .catch((err) => next(err));
  });

  return server;
}

function run(): void {
  const port = process.env['PORT'] || 4000;

  // Start up the Node server
  const server = app();
  server.listen(port, () => {
    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

run();
