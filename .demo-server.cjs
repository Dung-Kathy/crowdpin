const http = require('http');
const fs = require('fs');
const path = require('path');

const root = __dirname;
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml'
};

const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin'
};

http.createServer((request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, securityHeaders).end('Method not allowed');
    return;
  }
  const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  const relative = pathname === '/' ? 'landing/index.html' : pathname.replace(/^\/+/, '');
  const resolved = path.resolve(root, relative.endsWith('/') ? `${relative}index.html` : relative);
  if (!resolved.startsWith(root + path.sep) && resolved !== root) {
    response.writeHead(403, securityHeaders).end('Forbidden');
    return;
  }
  fs.readFile(resolved, (error, data) => {
    if (error) { response.writeHead(404, securityHeaders).end('Not found'); return; }
    const headers = { ...securityHeaders, 'Content-Type': types[path.extname(resolved)] || 'application/octet-stream' };
    response.writeHead(200, headers);
    response.end(data);
  });
}).listen(4173, '127.0.0.1');
