const http = require('http');
const fs = require('fs');
const path = require('path');

const root = __dirname;
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png' };

http.createServer((request, response) => {
  const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  const relative = pathname === '/' ? 'landing/index.html' : pathname.replace(/^\/+/, '');
  const resolved = path.resolve(root, relative.endsWith('/') ? `${relative}index.html` : relative);
  if (!resolved.startsWith(root)) { response.writeHead(403).end('Forbidden'); return; }
  fs.readFile(resolved, (error, data) => {
    if (error) {
      if (error.code === 'EACCES') { response.writeHead(403).end('Forbidden'); }
      else if (error.code === 'EISDIR') { response.writeHead(400).end('Bad request'); }
      else if (error.code === 'ENOENT') { response.writeHead(404).end('Not found'); }
      else { console.error('Demo server read error:', error.message); response.writeHead(500).end('Internal server error'); }
      return;
    }
    response.writeHead(200, { 'Content-Type': types[path.extname(resolved)] || 'application/octet-stream' });
    response.end(data);
  });
}).listen(4173, '127.0.0.1');
