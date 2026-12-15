import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';

const files = [
  ['/', './brief-screen.html', 'text/html'],
  ['/brief-screen.css', './brief-screen.css', 'text/css'],
  ['/brief-screen.mjs', './brief-screen.mjs', 'text/javascript'],
  ['/catalogue-model.mjs', '../brief/catalogue-example.mjs', 'text/javascript'],
];
const routes = new Map(files.map(([route, relative, type]) =>
  [route, { body: readFileSync(new URL(relative, import.meta.url)), type }]));
const host = '127.0.0.1';
const port = 4173;
const server = createServer((request, response) => {
  // ASVS 2.2.1: exact route allowlist; never resolve a request path on disk.
  if (request.headers.host !== host + ':' + port) {
    response.writeHead(400).end();
    return;
  }
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  const route = routes.get(request.url);
  if (!route) { response.writeHead(404).end(); return; }
  response.writeHead(200, {
    'Content-Type': route.type + '; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
    'Cache-Control': 'no-store',
  });
  response.end(request.method === 'HEAD' ? undefined : route.body);
});
server.listen(port, host, () => console.log('Brief demo: http://' + host + ':' + port));
