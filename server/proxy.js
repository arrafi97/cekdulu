/* CekDulu server mode (opsional): proxy kecil untuk CoinGecko/GeckoTerminal
   dengan API key dari .env. Jalur produksi — mode keyless di browser tetap
   menjadi default. Tidak ada key yang pernah dikirim ke klien. */
'use strict';
require('dotenv').config();
const http = require('http');
const { URL } = require('url');

const PORT = process.env.PORT || 3000;
const KEY = process.env.COINGECKO_API_KEY || '';

const UPSTREAM = {
  'api.coingecko.com': 'https://api.coingecko.com',
  'api.geckoterminal.com': 'https://api.geckoterminal.com',
};

const server = http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
  try {
    const u = new URL(req.url, 'http://localhost');
    const host = u.searchParams.get('host');
    const path = u.searchParams.get('path');
    if (!UPSTREAM[host] || !path || !path.startsWith('/')) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: 'usage: /proxy?host=api.coingecko.com&path=/api/v3/...' }));
    }
    const target = UPSTREAM[host] + path;
    const headers = { Accept: 'application/json' };
    if (host === 'api.coingecko.com' && KEY) headers['x-cg-api-key'] = KEY;
    const r = await fetch(target, { headers });
    const body = await r.text();
    res.writeHead(r.status, { 'Content-Type': r.headers.get('content-type') || 'application/json' });
    res.end(body);
  } catch (e) {
    res.writeHead(502, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: String(e.message || e) }));
  }
});

server.listen(PORT, () => console.log(`CekDulu proxy berjalan di http://localhost:${PORT}`));
