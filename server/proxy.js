/* CekDulu server mode (opsional): proxy kecil untuk CoinGecko/GeckoTerminal
   dengan API key dari .env. Mode keyless di browser tetap menjadi default.
   Key hanya dibaca di server dan tidak pernah dikirim ke klien. */
'use strict';
// .env dibaca dengan fitur bawaan Node (≥20.12) — tanpa dependensi.
for (const f of ['.env', '../.env']) { try { process.loadEnvFile(require('path').join(__dirname, f)); break; } catch { /* lanjut */ } }
const http = require('http');
const { URL } = require('url');

const PORT = process.env.PORT || 3000;
const KEY = process.env.COINGECKO_API_KEY || '';
// pro  = paket berbayar/Analyst  → pro-api.coingecko.com + x-cg-pro-api-key
// demo = paket Demo gratis        → api.coingecko.com     + x-cg-demo-api-key
const KEY_TYPE = (process.env.CG_KEY_TYPE || 'pro').toLowerCase() === 'demo' ? 'demo' : 'pro';
const CG_BASE = KEY && KEY_TYPE === 'pro' ? 'https://pro-api.coingecko.com' : 'https://api.coingecko.com';
const KEY_HEADER = KEY_TYPE === 'pro' ? 'x-cg-pro-api-key' : 'x-cg-demo-api-key';

/* Petakan permintaan klien ke URL upstream.
   - api.coingecko.com/api/v3/...    → CG_BASE/api/v3/...            (ber-key)
   - api.geckoterminal.com/api/v2/X  → CG_BASE/api/v3/onchain/X      (ber-key)
     Tanpa key, GeckoTerminal publik dipakai langsung (keyless, ~30/menit). */
function upstream(host, path) {
  if (host === 'api.coingecko.com') {
    if (!path.startsWith('/api/v3/')) return null;
    return { url: CG_BASE + path, keyed: !!KEY };
  }
  if (host === 'api.geckoterminal.com') {
    if (!path.startsWith('/api/v2/')) return null;
    if (!KEY) return { url: 'https://api.geckoterminal.com' + path, keyed: false };
    return { url: CG_BASE + '/api/v3/onchain/' + path.slice('/api/v2/'.length), keyed: true };
  }
  return null;
}

const server = http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
  try {
    const u = new URL(req.url, 'http://localhost');
    const target = upstream(u.searchParams.get('host'), u.searchParams.get('path') || '');
    if (u.pathname !== '/proxy' || !target) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: 'usage: /proxy?host=api.coingecko.com&path=/api/v3/...' }));
    }
    const headers = { Accept: 'application/json' };
    if (target.keyed) headers[KEY_HEADER] = KEY;
    const r = await fetch(target.url, { headers });
    const body = await r.text();
    res.writeHead(r.status, { 'Content-Type': r.headers.get('content-type') || 'application/json' });
    res.end(body);
  } catch (e) {
    res.writeHead(502, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'upstream error' }));
  }
});

server.listen(PORT, () => console.log(`CekDulu proxy berjalan di http://localhost:${PORT} (key: ${KEY ? KEY_TYPE : 'tidak ada — mode keyless'})`));
