// The production output uses GitHub Pages' repository prefix. Serve exactly
// that layout on loopback without copying files or linking to the source tree.
import { createServer } from 'node:http';
import { readFileSync, createReadStream, statSync } from 'node:fs';
import { extname, resolve, sep } from 'node:path';

const root = resolve('out');
const sitemap = readFileSync(resolve(root, 'sitemap.xml'), 'utf8');
const prefix = new URL(sitemap.match(/<loc>([^<]+)<\/loc>/)[1]).pathname;
const port = Number(process.env.PORT || 4173);
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.pdf': 'application/pdf',
  '.xml': 'application/xml',
  '.json': 'application/json',
};
const server = createServer((req, res) => {
  if (!['GET', 'HEAD'].includes(req.method)) {
    res.writeHead(405).end();
    return;
  }
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    res.writeHead(400).end();
    return;
  }
  if (prefix !== '/' && (pathname === '/' || pathname === prefix.slice(0, -1))) {
    res.writeHead(302, { Location: prefix }).end();
    return;
  }
  if (pathname.includes('\0')) {
    res.writeHead(400).end();
    return;
  }
  const relative = pathname.slice(prefix.length);
  let file = resolve(root, relative, pathname.endsWith('/') ? 'index.html' : '');
  let status = 200;
  if (
    !pathname.startsWith(prefix) ||
    !file.startsWith(root + sep) ||
    !statSync(file, { throwIfNoEntry: false })?.isFile()
  ) {
    status = 404;
    file = resolve(root, '404.html');
  }
  res.writeHead(status, {
    'Content-Type': mime[extname(file)] || 'application/octet-stream',
    'Cache-Control': 'no-cache',
    'X-Content-Type-Options': 'nosniff',
  });
  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  createReadStream(file)
    .on('error', () => res.destroy())
    .pipe(res);
});
server.listen(port, '127.0.0.1', () =>
  console.log('Preview running at http://127.0.0.1:' + port + prefix),
);
