// Server lokal sederhana untuk melihat portofolio di laptop (tanpa database, tanpa admin).
// Jalankan: npm start   → buka http://127.0.0.1:8787
import {createServer} from 'node:http';
import {readFile, stat} from 'node:fs/promises';
import path from 'node:path';
const root = path.resolve('public');
const port = Number(process.env.PORT) || 8787;
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.gif':'image/gif','.ico':'image/x-icon','.txt':'text/plain; charset=utf-8','.woff2':'font/woff2'};
createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.endsWith('/')) p += 'index.html';
    const file = path.join(root, p);
    if (!file.startsWith(root)) { res.writeHead(403); return res.end('Forbidden'); }
    const info = await stat(file).catch(() => null);
    if (!info || !info.isFile()) { res.writeHead(302, {Location: '/'}); return res.end(); }
    res.writeHead(200, {'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-cache'});
    res.end(await readFile(file));
  } catch { res.writeHead(500); res.end('Error'); }
}).listen(port, '127.0.0.1', () => console.log(`Portofolio berjalan di http://127.0.0.1:${port}  (Ctrl+C untuk berhenti)`));
