// Static preview server for NusaStat v3: node serve.ts [--port 8091] serves app/ at the root.
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = fileURLToPath(new URL('.', import.meta.url));
const pi = process.argv.indexOf('--port');
const port = pi >= 0 ? Number(process.argv[pi + 1]) : 8091;
const types = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.json':'application/json', '.jpg':'image/jpeg', '.png':'image/png', '.svg':'image/svg+xml' };
createServer((req, res) => {
  const rel = ((req.url || '/').split('?')[0].split('#')[0] === '/') ? 'index.html' : (req.url || '').split('?')[0].replace(/^\/+/, '');
  const file = join(here, 'app', rel);
  if (!existsSync(file) || !statSync(file).isFile()) { res.writeHead(404); res.end('not found'); return; }
  res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' });
  res.end(readFileSync(file));
}).listen(port, () => console.log(`NusaStat v3 preview at http://localhost:${port}`));
