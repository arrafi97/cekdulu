/* CekDulu — cek dulu sebelum beli.
   Data: CoinGecko API + GeckoTerminal (keyless, tanpa API key di klien).
   Semua hasil adalah sinyal risiko, bukan saran keuangan. */
'use strict';

/* ---------- i18n ---------- */
const I18N = {
  id: {
    brandSub: 'cek dulu sebelum beli', navCheck: 'Cek Token', navWallet: 'Cek Dompet',
    navWatch: 'Daftar Pantau', navLearn: 'Belajar',
    heroTitle: 'Cek dulu sebelum beli.',
    heroSub: 'Tempel alamat token Solana, atau cari berdasarkan nama. CekDulu memberi verdict Hijau / Kuning / Merah dengan alasan yang bisa dipahami pemula — harga tampil dalam Rupiah.',
    inputLabel: 'Alamat token atau nama token',
    inputPh: 'Tempel alamat token, atau ketik nama (mis. bonk)',
    checkBtn: 'Cek Token', tryLabel: 'Coba contoh:', copy: 'Salin',
    addWatch: '＋ Tambah ke Daftar Pantau', shareWa: 'Bagikan ke WA', copyLink: 'Salin Link',
    buyJup: 'Beli lewat Jupiter ↗',
    priceTitle: 'Harga dalam Rupiah',
    calcLabel: 'Kalau aku punya Rp100.000, dapat berapa token?',
    walletTitle: 'Cek isi dompet (hanya baca)',
    walletSub: 'Tempel alamat dompet Solana. CekDulu menampilkan token SPL di dompet itu dan memberi verdict untuk masing-masing — tanpa menghubungkan dompet, tanpa tanda tangan, tanpa biaya.',
    walletLabel: 'Alamat dompet Solana', walletPh: 'Tempel alamat dompet Solana',
    walletBtn: 'Cek Dompet',
    watchTitle: 'Daftar Pantau',
    watchSub: 'Token yang kamu pantau disimpan di perangkat ini saja (localStorage). Setiap kali dibuka, CekDulu mengecek ulang dan memberi tahu kalau ada yang berubah.',
    watchEmpty: 'Belum ada token di Daftar Pantau. Cek sebuah token lalu tekan “Tambah ke Daftar Pantau”.',
    learnTitle: 'Mode Pemula — Belajar dulu, 5 menit',
    learnSub: 'Lima istilah yang paling sering muncul di verdict. Kalau kamu paham lima ini, kamu sudah lebih siap dari kebanyakan pembeli koin viral.',
    disclaimerTitle: 'Penting:',
    disclaimer: 'CekDulu memberi sinyal risiko, bukan saran keuangan. Verdict dihitung dari data onchain yang tersedia saat dicek dan bisa berubah kapan saja. Selalu lakukan riset sendiri sebelum membeli apa pun.',
    footerNote: 'Dibangun untuk Long Tail – CoinGecko API Hackathon on Solana, Consumer Apps track.',
    verdictGreen: 'HIJAU', verdictYellow: 'KUNING', verdictRed: 'MERAH',
    why: 'Kenapa ini penting?',
    noData: 'data tidak tersedia',
    checking: 'Mengecek token…', searching: 'Mencari token…',
    queueWait: 'Antrean API CoinGecko (batas keyless ~5 panggilan/menit) — mohon tunggu sebentar…',
    errNotFound: 'Alamat ini tidak ditemukan sebagai token Solana yang diperdagangkan. Mungkin itu alamat dompet (pakai “Cek Dompet” di bawah), token yang belum punya pool, atau alamatnya salah salin.',
    errNetwork: 'Gagal mengambil data. Periksa koneksi internetmu, lalu coba lagi.',
    errRate: 'Batas panggilan API tercapai. Tunggu sekitar 1 menit lalu coba lagi.',
    addedWatch: 'Ditambahkan ke Daftar Pantau.',
    alreadyWatch: 'Token ini sudah ada di Daftar Pantau.',
    removedWatch: 'Dihapus dari Daftar Pantau.',
    linkCopied: 'Link disalin.',
    addrCopied: 'Alamat disalin.',
    walletChecking: 'Membaca isi dompet… (hanya baca, tanpa tanda tangan)',
    walletEmpty: 'Dompet ini tidak menyimpan token apa pun selain SOL (atau belum pernah dipakai).',
    walletErr: 'RPC Solana publik gratis menolak permintaan ini (sering terjadi untuk dompet yang isinya sangat banyak, atau saat server sibuk). Coba lagi sebentar lagi, atau cek token satu per satu di atas.',
    changed: '⚠ Berubah sejak terakhir dicek: ',
    unchanged: 'Tidak ada perubahan sejak terakhir dicek.',
    chartNote: 'Grafik 7 hari terakhir (harga penutupan harian, pool terbesar).',
    chartNoData: 'Grafik harga 7 hari tidak tersedia untuk token ini.',
    priceNoData: 'Harga tidak tersedia.',
    holders: 'holder', poolAge: 'umur pool', liquidity: 'likuiditas',
    summaryGreen: 'Tidak ada sinyal bahaya dari data yang tersedia. Tetap lakukan riset sendiri — hijau bukan berarti aman 100%.',
    summaryYellow: 'Ada beberapa hal yang perlu diperhatikan sebelum membeli. Baca alasannya di bawah.',
    summaryRed: 'Banyak sinyal bahaya. Sebaiknya jangan beli sebelum memahami risikonya.',
    summaryNoData: 'Catatan: sebagian data tidak tersedia, jadi verdict ini belum lengkap.',
    lastChecked: 'Terakhir dicek',
    errTypoChars: 'Sepertinya ada salah ketik di alamat: alamat Solana tidak pernah memakai huruf/angka {c}. Salin ulang alamatnya langsung dari sumbernya.',
    errTypoLen: 'Alamat ini {n} karakter, padahal alamat Solana panjangnya 32–44 karakter. Mungkin terpotong waktu disalin — salin ulang dari sumbernya.',
    errEmpty: 'Tempel dulu alamat token, atau ketik namanya (mis. bonk).',
    errNotFoundName: 'Tidak ada token Solana bernama “{q}”. Coba ejaan lain, atau tempel alamat tokennya.',
    rateRetry: 'Server data lagi sibuk (batas gratis tercapai). Mencoba lagi otomatis dalam {s} detik…',
    rateShort: 'sibuk',
    retry: 'Coba lagi',
    pickPrompt: 'Ada beberapa token dengan nama mirip. Pilih yang benar — hati-hati, penipu sering membuat token tiruan dengan nama sama.',
    pickTitle: 'Pilih token yang kamu maksud',
    pickWarn: 'Token yang terdaftar di CoinGecko tampil paling atas. Hati-hati dengan token “tidak terdaftar” yang namanya sama — itu sering token tiruan. Cocokkan alamatnya dengan sumber resmi.',
    noDataNote: 'CekDulu tidak menebak data yang kosong.',
    healthScore: 'Skor kesehatan',
    cgListed: 'Terdaftar di CoinGecko', cgNotListed: 'Tidak terdaftar di CoinGecko',
    rateApprox: 'kurs Rupiah perkiraan',
    chgMintOn: 'mint authority AKTIF lagi', chgMintOff: 'mint authority dicabut',
    chgLiq: 'likuiditas turun {n}%', chgVerdict: 'verdict berubah {a} → {b}',
    removeWatch: 'Hapus dari Daftar Pantau',
    walletNeed: 'Tempel dulu alamat dompet Solana.',
    walletBadAddr: 'Itu bukan alamat dompet Solana yang valid. Salin ulang dari aplikasi dompetmu (mis. Phantom → Salin alamat).',
    walletFound: '{n} token ditemukan di dompet ini. Mengecek satu per satu…',
    walletFirst: '(Yang dicek: {n} pertama.)',
    walletReds: '{r} dari {n} token yang dicek berisiko MERAH.',
    walletNoReds: 'Tidak ada token MERAH dari {n} token yang berhasil dicek.',
    detail: 'Lihat detail',
    howTitle: 'Cara pakai (30 detik)',
    how1: 'Salin alamat token dari grup WA/Telegram, atau ketik namanya (mis. “bonk”).',
    how2: 'Tempel di kotak atas, lalu tekan Cek Token.',
    how3: 'Baca warnanya dan alasannya. Ketuk “Kenapa ini penting?” untuk penjelasan sederhana.',
    legendGreen: 'tidak ada sinyal bahaya', legendYellow: 'ada yang perlu diwaspadai', legendRed: 'banyak sinyal bahaya',
    whatAddr: 'Apa itu alamat token?', whatAddrText: 'Setiap token di Solana punya “alamat” unik — deretan 32–44 huruf dan angka, mis. JUPyiwr…. Nama token bisa ditiru siapa saja, tapi alamat tidak. Karena itu, cek alamatnya, bukan cuma namanya.',
    verdictNote: 'Sinyal risiko, bukan saran keuangan.',
    privacyNote: 'Tidak perlu login, tidak perlu hubungkan dompet. Gratis.',
  },
  en: {
    brandSub: 'check before you buy', navCheck: 'Check Token', navWallet: 'Check Wallet',
    navWatch: 'Watchlist', navLearn: 'Learn',
    heroTitle: 'Check before you buy.',
    heroSub: 'Paste a Solana token address, or search by name. CekDulu gives a Green / Yellow / Red verdict with reasons a beginner can understand — prices shown in Rupiah.',
    inputLabel: 'Token address or token name',
    inputPh: 'Paste a token address, or type a name (e.g. bonk)',
    checkBtn: 'Check Token', tryLabel: 'Try an example:', copy: 'Copy',
    addWatch: '＋ Add to Watchlist', shareWa: 'Share to WhatsApp', copyLink: 'Copy Link',
    buyJup: 'Buy via Jupiter ↗',
    priceTitle: 'Price in Rupiah',
    calcLabel: 'If I have Rp100,000, how many tokens do I get?',
    walletTitle: 'Check a wallet (read-only)',
    walletSub: 'Paste a Solana wallet address. CekDulu lists the SPL tokens in that wallet and gives each one a verdict — no wallet connection, no signing, no cost.',
    walletLabel: 'Solana wallet address', walletPh: 'Paste a Solana wallet address',
    walletBtn: 'Check Wallet',
    watchTitle: 'Watchlist',
    watchSub: 'Tokens you watch are stored only on this device (localStorage). Every time you open the app, CekDulu re-checks them and tells you if anything changed.',
    watchEmpty: 'No tokens in your Watchlist yet. Check a token, then press “Add to Watchlist”.',
    learnTitle: 'Beginner Mode — Learn first, 5 minutes',
    learnSub: 'The five terms that appear most in verdicts. Understand these five and you are already better prepared than most viral-coin buyers.',
    disclaimerTitle: 'Important:',
    disclaimer: 'CekDulu gives risk signals, not financial advice. Verdicts are computed from the onchain data available at check time and can change at any moment. Always do your own research before buying anything.',
    footerNote: 'Built for the Long Tail – CoinGecko API Hackathon on Solana, Consumer Apps track.',
    verdictGreen: 'GREEN', verdictYellow: 'YELLOW', verdictRed: 'RED',
    why: 'Why does this matter?',
    noData: 'data unavailable',
    checking: 'Checking token…', searching: 'Searching token…',
    queueWait: 'CoinGecko API queue (keyless limit ~5 calls/min) — please wait a moment…',
    errNotFound: 'This address is not a traded Solana token. It may be a wallet address (use “Check Wallet” below), a token without a pool yet, or a mis-copied address.',
    errNetwork: 'Could not fetch data. Check your connection and try again.',
    errRate: 'API rate limit reached. Wait about 1 minute and try again.',
    addedWatch: 'Added to Watchlist.',
    alreadyWatch: 'This token is already in your Watchlist.',
    removedWatch: 'Removed from Watchlist.',
    linkCopied: 'Link copied.',
    addrCopied: 'Address copied.',
    walletChecking: 'Reading wallet… (read-only, no signing)',
    walletEmpty: 'This wallet holds no tokens other than SOL (or has never been used).',
    walletErr: 'The free public Solana RPC refused this request (common for wallets holding very many tokens, or when the server is busy). Try again shortly, or check tokens one by one above.',
    changed: '⚠ Changed since last check: ',
    unchanged: 'No change since last check.',
    chartNote: 'Last 7 days (daily closing price, largest pool).',
    chartNoData: '7-day price chart is unavailable for this token.',
    priceNoData: 'Price unavailable.',
    holders: 'holders', poolAge: 'pool age', liquidity: 'liquidity',
    summaryGreen: 'No danger signals in the available data. Still do your own research — green does not mean 100% safe.',
    summaryYellow: 'There are a few things to watch before buying. Read the reasons below.',
    summaryRed: 'Many danger signals. Better not to buy before you understand the risks.',
    summaryNoData: 'Note: some data is unavailable, so this verdict is incomplete.',
    lastChecked: 'Last checked',
    errTypoChars: 'Looks like a typo in the address: Solana addresses never use {c}. Copy the address again straight from the source.',
    errTypoLen: 'This address has {n} characters, but Solana addresses are 32–44 characters long. It may have been cut off when copied — copy it again.',
    errEmpty: 'Paste a token address first, or type its name (e.g. bonk).',
    errNotFoundName: 'No Solana token called “{q}”. Try another spelling, or paste the token address.',
    rateRetry: 'The data server is busy (free limit reached). Retrying automatically in {s} s…',
    rateShort: 'busy',
    retry: 'Try again',
    pickPrompt: 'Several tokens share a similar name. Pick the right one — scammers often launch copycat tokens with the same name.',
    pickTitle: 'Pick the token you mean',
    pickWarn: 'Tokens listed on CoinGecko come first. Be careful with “not listed” tokens using the same name — they are often copycats. Match the address against an official source.',
    noDataNote: 'CekDulu never guesses missing data.',
    healthScore: 'Health score',
    cgListed: 'Listed on CoinGecko', cgNotListed: 'Not listed on CoinGecko',
    rateApprox: 'approximate Rupiah rate',
    chgMintOn: 'mint authority ACTIVE again', chgMintOff: 'mint authority revoked',
    chgLiq: 'liquidity down {n}%', chgVerdict: 'verdict changed {a} → {b}',
    removeWatch: 'Remove from Watchlist',
    walletNeed: 'Paste a Solana wallet address first.',
    walletBadAddr: 'That is not a valid Solana wallet address. Copy it again from your wallet app (e.g. Phantom → Copy address).',
    walletFound: '{n} tokens found in this wallet. Checking them one by one…',
    walletFirst: '(Checking the first {n}.)',
    walletReds: '{r} of {n} checked tokens are RED risk.',
    walletNoReds: 'No RED tokens among the {n} tokens checked.',
    detail: 'See details',
    howTitle: 'How to use (30 seconds)',
    how1: 'Copy a token address from a WhatsApp/Telegram group, or type its name (e.g. “bonk”).',
    how2: 'Paste it in the box above and press Check Token.',
    how3: 'Read the colour and the reasons. Tap “Why does this matter?” for a plain explanation.',
    legendGreen: 'no danger signals', legendYellow: 'some things to watch', legendRed: 'many danger signals',
    whatAddr: 'What is a token address?', whatAddrText: 'Every Solana token has a unique “address” — a string of 32–44 letters and digits, e.g. JUPyiwr…. Anyone can copy a token’s name, but not its address. So check the address, not just the name.',
    verdictNote: 'Risk signals, not financial advice.',
    privacyNote: 'No login, no wallet connection. Free.',
  },
};
let LANG = localStorage.getItem('cekdulu-lang') || 'id';
const t = (k) => (I18N[LANG] && I18N[LANG][k]) || I18N.id[k] || k;

/* ---------- helpers ---------- */
const $ = (s) => document.querySelector(s);
const fmtIDR = (n) => 'Rp' + new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 }).format(n);
// Harga token bisa sangat kecil (mis. BONK ~Rp0,00004): tampilkan desimal secukupnya.
const fmtPriceIdr = (n) => {
  if (n == null || isNaN(n)) return '—';
  if (n >= 1000) return fmtIDR(n);
  if (n >= 1) return 'Rp' + new Intl.NumberFormat('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
  return 'Rp' + n.toLocaleString('id-ID', { minimumSignificantDigits: 1, maximumSignificantDigits: 4 });
};
const fmtUsd = (n) => {
  if (n == null || isNaN(n)) return '';
  if (n >= 1000) return '$' + new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(n);
  if (n >= 0.01) return '$' + n.toFixed(2);
  return '$' + n.toLocaleString('en-US', { minimumSignificantDigits: 1, maximumSignificantDigits: 4 });
};
const fmtNum = (n) => new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 }).format(n);
// Rupiah besar ditulis seperti orang Indonesia membacanya: "Rp30,4 miliar".
const fmtIDRShort = (n) => {
  if (n == null || isNaN(n)) return '—';
  const u = LANG === 'id'
    ? [[1e12, 'triliun'], [1e9, 'miliar'], [1e6, 'juta']]
    : [[1e12, 'trillion'], [1e9, 'billion'], [1e6, 'million']];
  for (const [v, w] of u) if (Math.abs(n) >= v) return 'Rp' + new Intl.NumberFormat(LANG === 'id' ? 'id-ID' : 'en-US', { maximumFractionDigits: 1 }).format(n / v) + ' ' + w;
  return fmtIDR(n);
};
const fmtCompact = (n) => new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(n);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cap = (w) => w[0].toUpperCase() + w.slice(1);
const isAddress = (s) => /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(s.trim());
/* Deteksi salah ketik alamat: pemula sering menyalin alamat terpotong atau
   tertukar huruf. Base58 tidak memakai 0, O, I, l. Kembalikan kode masalah
   atau null bila input tidak tampak seperti alamat (berarti: cari nama). */
function addressProblem(raw) {
  const s = raw.trim();
  if (!s || /\s/.test(s) || s.length < 25) return null; // nama/ticker biasa
  if (!/^[0-9A-Za-z]+$/.test(s)) return null;
  const bad = [...new Set(s.match(/[0OIl]/g) || [])];
  if (bad.length) return { code: 'chars', chars: bad };
  if (s.length < 32 || s.length > 44) return { code: 'length', len: s.length };
  return null;
}
function addressProblemText(p) {
  if (p.code === 'chars') return t('errTypoChars').replace('{c}', p.chars.map((c) => `“${c}”`).join(', '));
  return t('errTypoLen').replace('{n}', p.len);
}
function ageText(ms) {
  const en = LANG === 'en';
  const h = ms / 3600000;
  if (h < 1) return `${Math.max(1, Math.round(ms / 60000))} ${en ? 'min' : 'menit'}`;
  if (h < 24) return `${Math.round(h)} ${en ? 'h' : 'jam'}`;
  const d = h / 24;
  if (d < 30) return `${Math.round(d)} ${en ? 'days' : 'hari'}`;
  if (d < 730) return `${Math.round(d / 30)} ${en ? 'months' : 'bulan'}`;
  return `${fmtNum(Math.round(d / 36.5) / 10)} ${en ? 'years' : 'tahun'}`;
}

/* ---------- API layer: cache (60 s) + per-host request queue ---------- */
const CACHE_TTL = 60 * 1000;
const HOST_DELAY = { 'api.coingecko.com': 6000, 'api.geckoterminal.com': 2100 };
const lastCall = {};
const cache = new Map(); // key -> {at, data}
function cacheGet(key) {
  try {
    const raw = sessionStorage.getItem('cekdulu-cache:' + key);
    if (!raw) return null;
    const v = JSON.parse(raw);
    if (Date.now() - v.at > CACHE_TTL) { sessionStorage.removeItem('cekdulu-cache:' + key); return null; }
    return v.data;
  } catch { return null; }
}
function cacheSet(key, data) {
  try { sessionStorage.setItem('cekdulu-cache:' + key, JSON.stringify({ at: Date.now(), data })); } catch {}
}
/* Server mode: ?api=http://localhost:3000 mengalihkan panggilan lewat proxy
   server/ (dengan API key dari .env). Tanpa param ini, browser memanggil
   endpoint keyless langsung. */
const API_BASE = new URLSearchParams(location.search).get('api') || '';
/* Antrean serial per host: setiap panggilan menunggu giliran, jadi dua
   panggilan paralel tidak pernah menembak API di saat yang sama. Kena 429?
   Tunggu (dengan hitung mundur yang terlihat) lalu coba sekali lagi. */
const hostChain = {};
function enqueue(host, fn) {
  const prev = hostChain[host] || Promise.resolve();
  const next = prev.catch(() => {}).then(fn);
  hostChain[host] = next;
  return next;
}
async function waitWithCountdown(ms, label) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    const s = Math.ceil((end - Date.now()) / 1000);
    setQueue(label.replace('{s}', s));
    await new Promise((r) => setTimeout(r, Math.min(1000, end - Date.now())));
  }
  setQueue('');
}
async function fetchJSON(url, opts) {
  const host = new URL(url).host;
  const cacheKey = url;
  const cached = cacheGet(cacheKey);
  if (cached) return cached;
  return enqueue(host, async () => {
    const again = cacheGet(cacheKey);
    if (again) return again;
    const delay = HOST_DELAY[host] || 1000;
    const wait = Math.max(0, (lastCall[host] || 0) + delay - Date.now());
    if (wait > 0) {
      setQueue(t('queueWait'));
      await new Promise((r) => setTimeout(r, wait));
    }
    const fetchUrl = API_BASE
      ? `${API_BASE.replace(/\/$/, '')}/proxy?host=${host}&path=${encodeURIComponent(new URL(url).pathname + new URL(url).search)}`
      : url;
    let res;
    for (let attempt = 0; attempt < 2; attempt++) {
      lastCall[host] = Date.now();
      setQueue('');
      res = await fetch(fetchUrl, opts);
      if (res.status !== 429 || attempt === 1) break;
      await waitWithCountdown(host === 'api.coingecko.com' ? 30000 : 15000, t('rateRetry'));
    }
    if (res.status === 429) { const e = new Error('rate'); e.code = 429; throw e; }
    if (!res.ok) { const e = new Error('http ' + res.status); e.code = res.status; throw e; }
    const data = await res.json();
    cacheSet(cacheKey, data);
    return data;
  });
}
function setQueue(msg) { const el = $('#queueLine'); if (el) el.textContent = msg || ''; }

/* ---------- CoinGecko / GeckoTerminal ---------- */
const GT = 'https://api.geckoterminal.com/api/v2';
const CG = 'https://api.coingecko.com/api/v3';
let usdIdrRate = null; // IDR per 1 USD (dari harga USDT di CoinGecko)
let rateApprox = false; // true bila kurs memakai cadangan, bukan data hari ini
const RATE_KEY = 'cekdulu-usdidr';
const RATE_FALLBACK = 18400; // cadangan kasar (kurs USDT/IDR Des 2026), hanya bila API gagal

function setRateFromTether(tether) {
  if (tether?.idr && tether.usd) {
    usdIdrRate = tether.idr / tether.usd;
    rateApprox = false;
    try { localStorage.setItem(RATE_KEY, JSON.stringify({ at: Date.now(), v: usdIdrRate })); } catch {}
  }
}
function rateNow() {
  if (usdIdrRate) return usdIdrRate;
  try {
    const s = JSON.parse(localStorage.getItem(RATE_KEY));
    if (s?.v) { usdIdrRate = s.v; rateApprox = Date.now() - s.at > 6 * 3600000; return usdIdrRate; }
  } catch {}
  rateApprox = true;
  return RATE_FALLBACK;
}
async function getUsdIdrRate() {
  if (usdIdrRate && !rateApprox) return usdIdrRate;
  try {
    const s = JSON.parse(localStorage.getItem(RATE_KEY));
    if (s?.v && Date.now() - s.at < 6 * 3600000) { usdIdrRate = s.v; rateApprox = false; return usdIdrRate; }
  } catch {}
  try {
    const d = await fetchJSON(`${CG}/simple/price?ids=tether&vs_currencies=idr,usd`);
    setRateFromTether(d?.tether);
  } catch {}
  return rateNow();
}

async function getTokenInfo(addr) {
  try {
    const d = await fetchJSON(`${GT}/networks/solana/tokens/${addr}/info`);
    return d?.data?.attributes || null;
  } catch (e) {
    if (e.code === 404) return null; // sebagian token tidak punya record info
    throw e;
  }
}
async function getTokenPools(addr) {
  try {
    const d = await fetchJSON(`${GT}/networks/solana/tokens/${addr}/pools?page=1`);
    // Pilih pool utama dengan hati-hati:
    // 1) utamakan pool di mana token ini adalah token DASAR (bukan pasangan),
    //    mis. untuk SOL jangan ambil pool "MONERO / SOL";
    // 2) urutkan dari jumlah trader unik 24 jam, bukan dari cadangan — angka
    //    cadangan bisa dipalsukan (pool baru dengan "likuiditas" miliaran dolar
    //    tapi hanya belasan trader pernah muncul untuk SOL).
    const raw = (d?.data || []).filter((p) => p?.attributes);
    const isBase = (p) => p.relationships?.base_token?.data?.id === `solana_${addr}`;
    const traders = (a) => a.transactions?.h24?.unique_traders ?? ((a.transactions?.h24?.buys || 0) + (a.transactions?.h24?.sells || 0));
    const based = raw.filter(isBase);
    const list = (based.length ? based : raw).map((p) => p.attributes);
    list.sort((a, b) => traders(b) - traders(a) || (b.reserve_in_usd || 0) - (a.reserve_in_usd || 0));
    // Likuiditas total = jumlah cadangan pool yang benar-benar ramai dipakai
    // (≥25 trader unik/24 jam) — pool sepi dengan angka cadangan janggal diabaikan.
    if (list.length) {
      const active = list.filter((a) => traders(a) >= 25);
      const total = active.reduce((sum, a) => sum + (parseFloat(a.reserve_in_usd) || 0), 0);
      list[0] = { ...list[0], liq_total_usd: active.length ? total : parseFloat(list[0].reserve_in_usd) || 0 };
    }
    return list;
  } catch (e) {
    if (e.code === 404) return [];
    throw e;
  }
}
async function getOhlcv(poolAddr) {
  try {
    const d = await fetchJSON(`${GT}/networks/solana/pools/${poolAddr}/ohlcv/day?aggregate=1&limit=7`);
    return d?.data?.attributes?.ohlcv_list || [];
  } catch { return []; }
}
async function searchToken(q) {
  // Pencarian pool onchain: kumpulkan base token unik (id "solana_<mint>")
  // beserta likuiditas terbesarnya. Nama yang sama bisa dipakai token tiruan,
  // jadi hasilnya diurutkan menurut likuiditas dan pengguna memilih sendiri.
  const d = await fetchJSON(`${GT}/search/pools?query=${encodeURIComponent(q)}&network=solana`);
  const byAddr = new Map();
  for (const x of d?.data || []) {
    const id = x?.relationships?.base_token?.data?.id || '';
    if (!id.startsWith('solana_')) continue;
    const address = id.slice('solana_'.length);
    const liq = parseFloat(x.attributes?.reserve_in_usd) || 0;
    const name = x.attributes?.name?.split(' / ')[0] || '';
    const prev = byAddr.get(address);
    if (!prev) byAddr.set(address, { address, name, symbol: '', liqUsd: liq, poolCreated: x.attributes?.pool_created_at || null });
    else if (liq > prev.liqUsd) prev.liqUsd = liq;
  }
  const cands = [...byAddr.values()].slice(0, 10);
  // Satu panggilan tambahan (tokens/multi) untuk tahu mana yang TERDAFTAR di
  // CoinGecko. Likuiditas saja bisa dipalsukan (pool tiruan dengan cadangan
  // besar pernah muncul di pencarian "bonk"), jadi daftar CoinGecko + volume
  // 24 jam dipakai untuk mengurutkan.
  try {
    const m = await fetchJSON(`${GT}/networks/solana/tokens/multi/${cands.map((c) => c.address).join(',')}`);
    for (const tk of m?.data || []) {
      const at = tk.attributes || {};
      const c = cands.find((x) => x.address === at.address);
      if (!c) continue;
      c.symbol = at.symbol || '';
      c.name = at.name || c.name;
      c.cgId = at.coingecko_coin_id || null;
      c.vol24 = parseFloat(at.volume_usd?.h24) || 0;
    }
  } catch { /* tetap tampilkan kandidat tanpa info daftar */ }
  const qq = q.trim().toLowerCase();
  const exact = (h) => ((h.symbol || '').toLowerCase() === qq || (h.name || '').toLowerCase() === qq ? 0 : 1);
  const listed = (h) => (h.cgId ? 0 : 1);
  return cands.sort((a, b) => listed(a) - listed(b) || exact(a) - exact(b) || (b.vol24 || 0) - (a.vol24 || 0) || b.liqUsd - a.liqUsd).slice(0, 6);
}
async function getCoinPriceIdr(coinId) {
  // Satu panggilan CoinGecko untuk harga koin + kurs USDT/IDR sekaligus
  // (hemat kuota keyless ~5 panggilan/menit).
  const ids = coinId ? `tether,${coinId}` : 'tether';
  try {
    const d = await fetchJSON(`${CG}/simple/price?ids=${encodeURIComponent(ids)}&vs_currencies=idr,usd&include_24hr_change=true`);
    setRateFromTether(d?.tether);
    return coinId ? d?.[coinId] || null : null;
  } catch { return null; }
}

/* ---------- Risk engine: transparent rules, nothing fabricated ---------- */
const RISK = {
  LIQ_RED_IDR: 150_000_000, LIQ_YELLOW_IDR: 1_500_000_000,
  AGE_RED_H: 24, AGE_YELLOW_D: 7,
  TOP10_RED: 80, TOP10_YELLOW: 50,
  DEV_RED: 20, DEV_YELLOW: 5,
  GT_RED: 30, GT_YELLOW: 60,
  SELL_RED: 2, SELL_YELLOW: 1.2,
};
function rule(level, title, detail, why) { return { level, title, detail, why }; }
// GeckoTerminal mengembalikan authority sebagai string 'yes'/'no'/'unknown'
// (bukan boolean). 'unknown' berarti datanya tidak tersedia — jangan ditebak.
function authState(v) {
  if (v === true) return 'active';
  if (v === false) return 'revoked';
  const s = String(v ?? '').toLowerCase();
  if (s === 'yes') return 'active';
  if (s === 'no') return 'revoked';
  return 'unknown';
}
// Teks dua bahasa: setiap alasan ditulis dalam Bahasa Indonesia (utama) dan
// Inggris (untuk juri/pengguna internasional). Dievaluasi ulang saat ganti bahasa.
const L = (id, en) => (LANG === 'en' ? en : id);
function evaluateRisk(info, pool) {
  const reasons = [];
  const a = info || {};
  const p = pool || {};
  const missing = []; // kunci internal (ID) — ditampilkan lewat missingLabel()

  // Mint authority
  const mint = authState(a.mint_authority);
  if (mint === 'unknown') missing.push('mint authority');
  else if (mint === 'active') reasons.push(rule('red',
    L('Mint authority masih aktif', 'Mint authority is still active'),
    L('Pemilik token masih bisa mencetak token baru kapan saja.', 'The token owner can still mint new tokens at any time.'),
    L('Kalau pemilik bisa mencetak token baru seenaknya, jumlah token bisa bertambah tiba-tiba dan harga tokenmu bisa anjlok. Token yang sudah “terkunci” (mint authority dicabut) tidak bisa dicetak lagi.',
      'If the owner can print new tokens at will, supply can jump overnight and the value of your tokens can crash. A “locked” token (mint authority revoked) can never be printed again.')));
  else reasons.push(rule('green',
    L('Mint authority sudah dicabut', 'Mint authority revoked'),
    L('Tidak ada lagi yang bisa mencetak token baru.', 'Nobody can mint new tokens anymore.'),
    L('Jumlah token sudah tetap, jadi nilaimu tidak bisa diencerkan oleh pencetakan mendadak.', 'Supply is fixed, so your share cannot be diluted by surprise minting.')));

  // Freeze authority
  const freeze = authState(a.freeze_authority);
  if (freeze === 'unknown') missing.push('freeze authority');
  else if (freeze === 'active') reasons.push(rule('red',
    L('Freeze authority masih aktif', 'Freeze authority is still active'),
    L('Pemilik token bisa membekukan token di dompet siapa pun.', 'The token owner can freeze tokens in anyone’s wallet.'),
    L('Tokenmu bisa dibekukan dan tidak bisa dijual. Ini wajar untuk stablecoin besar, tapi berbahaya untuk koin baru.',
      'Your tokens could be frozen so you cannot sell them. Normal for big stablecoins, dangerous for new coins.')));
  else reasons.push(rule('green',
    L('Freeze authority sudah dicabut', 'Freeze authority revoked'),
    L('Tidak ada yang bisa membekukan tokenmu.', 'Nobody can freeze your tokens.'),
    L('Token di dompetmu sepenuhnya milikmu dan tidak bisa dikunci oleh pihak lain.', 'Tokens in your wallet are fully yours and cannot be locked by anyone else.')));

  // Honeypot
  const honey = authState(a.is_honeypot);
  if (honey === 'active') reasons.push(rule('red',
    L('Terdeteksi honeypot', 'Honeypot detected'),
    L('Token ini terdeteksi hanya bisa dibeli, tidak bisa dijual.', 'This token was flagged as buy-only: it cannot be sold.'),
    L('Honeypot adalah penipuan klasik: kamu bisa membeli, tapi saat mau menjual transaksinya selalu gagal. Uangmu terjebak.',
      'A honeypot is a classic scam: you can buy, but every attempt to sell fails. Your money is trapped.')));
  else if (honey === 'revoked') reasons.push(rule('green',
    L('Bukan honeypot', 'Not a honeypot'),
    L('Token ini bisa dibeli dan dijual seperti biasa.', 'This token can be bought and sold normally.'),
    L('Pemeriksaan transaksi menunjukkan token bisa dijual kembali — ciri dasar token yang bukan jebakan.', 'Transaction checks show the token can be sold again — the basic sign it is not a trap.')));
  else missing.push('status honeypot');

  // Liquidity (Rp)
  const liqUsd = p.liq_total_usd ?? p.reserve_in_usd;
  if (liqUsd === null || liqUsd === undefined) missing.push('likuiditas');
  else {
    const liqIdr = liqUsd * rateNow();
    const L1 = fmtIDRShort(liqIdr);
    if (liqIdr < RISK.LIQ_RED_IDR) reasons.push(rule('red',
      L('Likuiditas sangat kecil: ', 'Very low liquidity: ') + L1,
      L(`Total dana di pool aktif hanya ${L1} — di bawah batas aman ${fmtIDRShort(RISK.LIQ_RED_IDR)}.`, `Only ${L1} across active pools — below the ${fmtIDRShort(RISK.LIQ_RED_IDR)} safety line.`),
      L('Likuiditas adalah “uang kas” di pool. Kalau kecil, harga gampang dimanipulasi dan satu penjualan besar bisa menjatuhkan harga puluhan persen.',
        'Liquidity is the “cash” in the pool. When it is small, the price is easy to manipulate and one big sell can drop it by tens of percent.')));
    else if (liqIdr < RISK.LIQ_YELLOW_IDR) reasons.push(rule('yellow',
      L('Likuiditas sedang: ', 'Medium liquidity: ') + L1,
      L(`Total dana di pool aktif ${L1}.`, `${L1} across active pools.`),
      L('Likuiditas sedang berarti harga masih bisa bergerak tajam saat ada yang jual dalam jumlah besar. Bandingkan dengan token besar yang likuiditasnya triliunan rupiah.',
        'Medium liquidity means the price can still swing hard when someone sells a lot. Compare with big tokens holding trillions of rupiah.')));
    else reasons.push(rule('green',
      L('Likuiditas besar: ', 'Deep liquidity: ') + L1,
      L(`Total dana di pool aktif ${L1}.`, `${L1} across active pools.`),
      L('Likuiditas besar berarti banyak uang di pool, jadi harga lebih stabil dan kamu lebih mudah menjual tanpa harga jatuh.',
        'Deep liquidity means lots of money in the pool, so the price is steadier and you can sell without crashing it.')));
  }

  // Pool age
  const created = p.pool_created_at ? Date.parse(p.pool_created_at) : null;
  if (!created) missing.push('umur pool');
  else {
    const ageMs = Date.now() - created;
    if (ageMs < RISK.AGE_RED_H * 3600000) reasons.push(rule('red',
      L('Pool baru sekali: ', 'Brand-new pool: ') + ageText(ageMs),
      L('Pool dibuat kurang dari 24 jam lalu.', 'The pool was created less than 24 hours ago.'),
      L('Koin baru yang viral sering dibuat khusus untuk “rug pull”: harganya dipompa, lalu pembuatnya menarik likuiditas dan kabur. Pool yang berumur lebih lama sudah melewati ujian waktu.',
        'Viral new coins are often made for a “rug pull”: the price is pumped, then the creator pulls the liquidity and disappears. Older pools have survived the test of time.')));
    else if (ageMs < RISK.AGE_YELLOW_D * 86400000) reasons.push(rule('yellow',
      L('Pool masih muda: ', 'Young pool: ') + ageText(ageMs),
      L('Pool dibuat kurang dari 7 hari lalu.', 'The pool was created less than 7 days ago.'),
      L('Pool muda belum teruji. Banyak rug pull terjadi di minggu pertama, jadi berhati-hatilah dengan koin yang baru berumur beberapa hari.',
        'Young pools are untested. Many rug pulls happen in the first week, so be careful with coins only a few days old.')));
    else reasons.push(rule('green',
      L('Pool sudah berumur: ', 'Established pool: ') + ageText(ageMs),
      L('Pool sudah berjalan cukup lama.', 'The pool has been running for a while.'),
      L('Pool yang bertahan lama cenderung lebih bisa dipercaya — pembuatnya tidak langsung kabur setelah peluncuran.', 'Long-lived pools tend to be more trustworthy — the creator did not run right after launch.')));
  }

  // Top-10 holders
  const top10 = a.holders?.distribution_percentage?.top_10;
  if (top10 === null || top10 === undefined) missing.push('distribusi holder');
  else {
    const pc = fmtNum(top10) + '%';
    if (top10 > RISK.TOP10_RED) reasons.push(rule('red',
      L(`Top 10 holder menguasai ${pc}`, `Top 10 holders own ${pc}`),
      L(`${pc} dari semua token dipegang hanya 10 dompet.`, `${pc} of all tokens sit in just 10 wallets.`),
      L('Kalau segelintir dompet memegang hampir semua token, mereka bisa menjual bersamaan dan harga langsung ambruk. Semakin tersebar, semakin aman.',
        'If a handful of wallets hold almost everything, they can sell together and the price collapses. The more spread out, the safer.')));
    else if (top10 > RISK.TOP10_YELLOW) reasons.push(rule('yellow',
      L(`Top 10 holder menguasai ${pc}`, `Top 10 holders own ${pc}`),
      L(`${pc} dari semua token dipegang hanya 10 dompet.`, `${pc} of all tokens sit in just 10 wallets.`),
      L('Kepemilikan yang terkonsentrasi berarti harga sensitif terhadap keputusan segelintir orang. Perhatikan apakah mereka mulai menjual.',
        'Concentrated ownership means the price depends on a few people’s decisions. Watch whether they start selling.')));
    else reasons.push(rule('green',
      L(`Kepemilikan tersebar: top 10 hanya ${pc}`, `Spread ownership: top 10 hold only ${pc}`),
      L(`Top 10 holder memegang ${pc} dari semua token.`, `The top 10 holders own ${pc} of all tokens.`),
      L('Token tersebar di banyak holder, jadi tidak ada segelintir dompet yang bisa menjatuhkan harga sendirian.', 'Tokens are spread across many holders, so no small group can crash the price alone.')));
  }

  // Developer holding
  const dev = a.developer_holding_percentage;
  if (dev !== null && dev !== undefined) {
    const pc = fmtNum(dev) + '%';
    if (dev > RISK.DEV_RED) reasons.push(rule('red',
      L(`Developer memegang ${pc}`, `Developer holds ${pc}`),
      L(`Pembuat token masih memegang ${pc} dari suplai.`, `The creator still holds ${pc} of supply.`),
      L('Developer yang memegang banyak token bisa menjualnya kapan saja (“dump”) dan menjatuhkan harga. Idealnya developer memegang sedikit.',
        'A developer holding a lot can sell (“dump”) at any time and crash the price. Ideally the developer holds little.')));
    else if (dev > RISK.DEV_YELLOW) reasons.push(rule('yellow',
      L(`Developer memegang ${pc}`, `Developer holds ${pc}`),
      L(`Pembuat token masih memegang ${pc} dari suplai.`, `The creator still holds ${pc} of supply.`),
      L('Developer yang memegang cukup banyak token bisa memengaruhi harga kalau mereka menjual. Awasi pergerakan dompet developer.',
        'A developer with a sizeable bag can move the price by selling. Keep an eye on the developer wallet.')));
  }

  // Sell pressure h24
  const tx = p.transactions?.h24;
  if (tx && tx.buys !== undefined && tx.sells !== undefined && tx.buys > 0) {
    const ratio = tx.sells / tx.buys;
    const counts = L(`${fmtNum(tx.sells)} jual vs ${fmtNum(tx.buys)} beli (24 jam)`, `${fmtNum(tx.sells)} sells vs ${fmtNum(tx.buys)} buys (24h)`);
    if (ratio > RISK.SELL_RED) reasons.push(rule('red',
      L('Banyak yang jual: ', 'Heavy selling: ') + counts,
      L(`Rasio jual/beli ${fmtNum(ratio)}× dalam 24 jam terakhir.`, `Sell/buy ratio ${fmtNum(ratio)}× over the last 24 hours.`),
      L('Kalau yang menjual jauh lebih banyak dari yang membeli, artinya pemegang lama sedang keluar. Harga cenderung terus turun selama tren ini.',
        'When sellers far outnumber buyers, existing holders are heading for the exit. The price tends to keep falling while this lasts.')));
    else if (ratio > RISK.SELL_YELLOW) reasons.push(rule('yellow',
      L('Sedikit lebih banyak yang jual: ', 'Slightly more selling: ') + counts,
      L(`Rasio jual/beli ${fmtNum(ratio)}× dalam 24 jam terakhir.`, `Sell/buy ratio ${fmtNum(ratio)}× over the last 24 hours.`),
      L('Tekanan jual lebih besar dari tekanan beli. Belum darurat, tapi pantau — kalau rasio naik, itu tanda pemegang mulai keluar.',
        'Selling outweighs buying. Not an emergency, but watch it — a rising ratio means holders are starting to leave.')));
  }

  // GT score
  const gt = a.gt_score;
  if (gt !== null && gt !== undefined) {
    if (gt < RISK.GT_RED) reasons.push(rule('red',
      L(`Skor kesehatan GeckoTerminal rendah: ${fmtNum(gt)}/100`, `Low GeckoTerminal health score: ${fmtNum(gt)}/100`),
      L('Skor gabungan (pool, transaksi, info, holder) di bawah 30.', 'Combined score (pool, transactions, info, holders) below 30.'),
      L('Skor ini merangkum kesehatan pool secara keseluruhan. Skor rendah berarti banyak aspek token ini yang bermasalah sekaligus.',
        'This score sums up overall pool health. A low score means many aspects of the token look bad at once.')));
    else if (gt < RISK.GT_YELLOW) reasons.push(rule('yellow',
      L(`Skor kesehatan GeckoTerminal sedang: ${fmtNum(gt)}/100`, `Medium GeckoTerminal health score: ${fmtNum(gt)}/100`),
      L('Skor gabungan (pool, transaksi, info, holder) di bawah 60.', 'Combined score (pool, transactions, info, holders) below 60.'),
      L('Skor menengah berarti token ini biasa-biasa saja — ada yang bagus, ada yang perlu diwaspadai. Baca alasan lainnya.',
        'A middling score means a mixed picture — some good, some worth watching. Read the other reasons.')));
  }

  // Terdaftar di CoinGecko? (kurasi manusia; token tiruan jarang lolos)
  if (info && Object.keys(a).length) {
    if (a.coingecko_coin_id) reasons.push(rule('green',
      L('Terdaftar di CoinGecko', 'Listed on CoinGecko'),
      L('Token ini punya halaman resmi di CoinGecko.', 'This token has an official CoinGecko page.'),
      L('CoinGecko memeriksa token sebelum mendaftarkannya. Token tiruan dengan nama sama biasanya tidak terdaftar — jadi ini membantu memastikan kamu mengecek token yang benar.',
        'CoinGecko reviews tokens before listing them. Copycats using the same name are usually not listed — so this helps confirm you are checking the right token.')));
    else reasons.push(rule('yellow',
      L('Belum terdaftar di CoinGecko', 'Not listed on CoinGecko'),
      L('Token ini belum punya halaman di CoinGecko.', 'This token has no CoinGecko page yet.'),
      L('Banyak token baru dan token tiruan belum terdaftar. Bukan berarti pasti penipuan, tapi pastikan alamatnya benar-benar dari sumber resmi proyeknya.',
        'Many new tokens and copycats are not listed. It does not prove a scam, but make sure the address really comes from the project’s official source.')));
  }

  // Hijau hanya boleh muncul bila data keamanan dasarnya ada. Kalau dua dari
  // mint/freeze/sebaran holder kosong, verdict paling bagus Kuning.
  const coreMissing = ['mint authority', 'freeze authority', 'distribusi holder'].filter((m) => missing.includes(m)).length;
  if (coreMissing >= 2 && !reasons.some((r) => r.level !== 'green')) {
    reasons.push(rule('yellow',
      L('Data keamanan belum lengkap', 'Safety data incomplete'),
      L('Status mint/freeze authority atau sebaran holder token ini belum tersedia di data onchain.', 'Mint/freeze authority status or holder spread is not available in the onchain data yet.'),
      L('Tanpa data ini CekDulu tidak bisa memastikan token aman dari pencetakan mendadak atau penguasaan oleh segelintir dompet. Jadi verdict dibatasi Kuning — bukan karena ada bahaya, tapi karena belum bisa diperiksa.',
        'Without this data CekDulu cannot rule out surprise minting or control by a few wallets. So the verdict is capped at Yellow — not because danger was found, but because it could not be checked.')));
  }

  let verdict = 'green';
  if (reasons.some((r) => r.level === 'red')) verdict = 'red';
  else if (reasons.some((r) => r.level === 'yellow')) verdict = 'yellow';
  // Tampilkan yang paling berbahaya dulu, supaya alasan merah tidak terpotong.
  const order = { red: 0, yellow: 1, green: 2 };
  const sorted = reasons.map((r, i) => ({ r, i })).sort((x, y) => order[x.r.level] - order[y.r.level] || x.i - y.i).map((x) => x.r);
  return { verdict, reasons: sorted.slice(0, 6), missing, gtScore: gt ?? null };
}
const MISSING_EN = { 'mint authority': 'mint authority', 'freeze authority': 'freeze authority', 'status honeypot': 'honeypot status', 'likuiditas': 'liquidity', 'umur pool': 'pool age', 'distribusi holder': 'holder distribution' };
const missingLabel = (m) => (LANG === 'en' ? MISSING_EN[m] || m : m);

/* ---------- render: verdict ---------- */
let current = null; // {address, name, symbol, info, pool, verdict, priceUsd, priceIdr, change24h}

function renderResult(data, opts) {
  current = data;
  const { info, pool, verdict } = data;
  const reasons = verdict.reasons;
  const missing = verdict.missing;
  const card = $('#verdictCard');
  card.className = 'card verdict-card verdict-' + verdict.verdict;
  $('#tokenName').textContent = info.name || data.symbol || data.address.slice(0, 8);
  $('#tokenSymbol').textContent = info.symbol || data.symbol || '—';
  $('#tokenAddr').textContent = data.address;
  const holders = info.holders?.count;
  $('#tokenExtra').textContent =
    (holders ? `${fmtCompact(holders)} ${t('holders')} · ` : '') +
    (pool?.pool_created_at ? `${t('poolAge')}: ${ageText(Date.now() - Date.parse(pool.pool_created_at))} · ` : '') +
    (pool?.reserve_in_usd != null ? `${t('liquidity')}: ${fmtIDRShort((pool.liq_total_usd ?? pool.reserve_in_usd ?? 0) * rateNow())}` : t('noData'));
  $('#verdictWord').textContent = t('verdict' + verdict.verdict[0].toUpperCase() + verdict.verdict.slice(1));
  $('#verdictScore').textContent = verdict.gtScore != null ? `${t('healthScore')} ${Math.round(verdict.gtScore)}/100` : '';
  $('#verdictSummary').textContent =
    (verdict.verdict === 'green' ? t('summaryGreen') : verdict.verdict === 'yellow' ? t('summaryYellow') : t('summaryRed')) +
    (missing.length ? ' ' + t('summaryNoData') : '');

  const ul = $('#reasonsList');
  ul.innerHTML = '';
  for (const r of reasons) {
    const li = document.createElement('li');
    li.innerHTML = `<div class="reason-top"><span class="dot ${r.level}"></span><strong>${esc(r.title)}</strong></div>
      <p class="reason-detail">${esc(r.detail)}</p>
      <details class="reason-why"><summary>${esc(t('why'))}</summary><p>${esc(r.why)}</p></details>`;
    ul.appendChild(li);
  }
  if (missing.length) {
    const li = document.createElement('li');
    li.innerHTML = `<div class="reason-top"><span class="dot grey"></span><strong>${esc(t('noData'))}</strong></div>
      <p class="reason-detail">${esc(missing.map(missingLabel).join(', '))} — ${esc(t('noData'))}. ${esc(t('noDataNote'))}</p>`;
    ul.appendChild(li);
  }
  $('#result').hidden = false;
  $('#howto').hidden = true; // penjelasan awal tidak perlu lagi setelah ada hasil

  // Jupiter deep link only for green verdicts
  const jup = $('#jupiterLink');
  if (verdict.verdict === 'green') {
    jup.hidden = false;
    jup.href = `https://jup.ag/swap/SOL-${data.address}`;
  } else jup.hidden = true;

  renderPrice(data);
  renderCalc();
  if (!opts || opts.scroll !== false) $('#result').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderPrice(data) {
  const { priceIdr, priceUsd, change24h } = data;
  $('#priceIdr').textContent = priceIdr != null ? fmtPriceIdr(priceIdr) : t('priceNoData');
  $('#priceUsd').textContent = priceUsd != null ? fmtUsd(priceUsd) : '';
  const ch = $('#priceChange');
  if (change24h != null) {
    ch.textContent = `${change24h >= 0 ? '▲' : '▼'} ${fmtNum(Math.abs(change24h))}% (${LANG === 'en' ? '24h' : '24 jam'})`;
    ch.className = 'price-change ' + (change24h >= 0 ? 'up' : 'down');
  } else ch.textContent = '';
  $('#priceMeta').textContent = `${t('lastChecked')}: ${new Date().toLocaleTimeString(LANG === 'en' ? 'en-GB' : 'id-ID')}` + (rateApprox ? ` · ${t('rateApprox')}` : '');
  drawChart(data.ohlcv || []);
}

function drawChart(ohlcv) {
  const cv = $('#chart');
  const ctx = cv.getContext('2d');
  ctx.clearRect(0, 0, cv.width, cv.height);
  const note = $('#chartNote');
  if (!ohlcv || ohlcv.length < 2) { cv.hidden = true; note.textContent = t('chartNoData'); return; }
  cv.hidden = false;
  note.textContent = t('chartNote');
  const closes = ohlcv.map((r) => r[4]);
  const min = Math.min(...closes), max = Math.max(...closes);
  const pad = 12, W = cv.width, H = cv.height;
  const x = (i) => pad + (i * (W - 2 * pad)) / (closes.length - 1);
  const y = (v) => H - pad - ((v - min) / (max - min || 1)) * (H - 2 * pad);
  const up = closes[closes.length - 1] >= closes[0];
  ctx.strokeStyle = up ? '#15803d' : '#b91c1c';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  closes.forEach((v, i) => (i === 0 ? ctx.moveTo(x(i), y(v)) : ctx.lineTo(x(i), y(v))));
  ctx.stroke();
  ctx.fillStyle = up ? 'rgba(21,128,61,.08)' : 'rgba(185,28,28,.08)';
  ctx.lineTo(x(closes.length - 1), H - pad); ctx.lineTo(x(0), H - pad); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#57534e'; ctx.font = '12px system-ui';
  const axisFmt = (v) => (v >= 1000 ? fmtCompact(v) : v.toLocaleString('en-US', { minimumSignificantDigits: 1, maximumSignificantDigits: 3 }));
  ctx.fillText(axisFmt(max), 6, 16);
  ctx.fillText(axisFmt(min), 6, H - 4);
}

function renderCalc() {
  if (!current) return;
  const amt = parseFloat($('#calcAmount').value) || 0;
  const out = $('#calcOut');
  if (current.priceIdr && current.priceIdr > 0) {
    const qty = amt / current.priceIdr;
    out.textContent = `≈ ${fmtNum(qty)} ${current.symbol || 'token'}`;
  } else out.textContent = '—';
}

/* ---------- main check flow ---------- */
let busy = false;
function setBusy(on, msg) {
  busy = on;
  const btn = $('#checkForm button[type=submit]');
  btn.disabled = on;
  btn.classList.toggle('loading', on);
  document.querySelectorAll('.chip').forEach((c) => { c.disabled = on; });
  const st = $('#statusLine');
  st.classList.remove('err');
  if (msg !== undefined) st.textContent = msg;
}
function showError(msg, retryQuery) {
  const st = $('#statusLine');
  st.classList.add('err');
  st.innerHTML = esc(msg);
  if (retryQuery) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'mini-btn retry-btn'; b.textContent = t('retry');
    b.onclick = () => checkToken(retryQuery);
    st.append(' ', b);
  }
}
function showPicker(hits) {
  const box = $('#pickBox');
  const ul = $('#pickList');
  ul.innerHTML = '';
  for (const h of hits) {
    const li = document.createElement('li');
    const liq = h.liqUsd ? fmtIDRShort(h.liqUsd * rateNow()) : t('noData');
    const badge = h.cgId === undefined ? '' : h.cgId
      ? `<span class="cg-badge yes">✓ ${esc(t('cgListed'))}</span>`
      : `<span class="cg-badge no">${esc(t('cgNotListed'))}</span>`;
    li.innerHTML = `<button type="button" class="pick-btn"><strong>${esc(h.symbol || h.name || h.address.slice(0, 8))}</strong>
      ${h.symbol && h.name && h.name !== h.symbol ? `<span class="pick-liq">${esc(h.name)}</span>` : ''}
      ${badge}
      <span class="pick-liq">${esc(t('liquidity'))}: ${esc(liq)}</span>
      <code>${esc(h.address.slice(0, 6))}…${esc(h.address.slice(-6))}</code></button>`;
    li.querySelector('button').onclick = () => { box.hidden = true; $('#tokenInput').value = h.address; checkToken(h.address); };
    ul.appendChild(li);
  }
  box.hidden = false;
}

async function checkToken(query) {
  if (busy) return;
  $('#pickBox').hidden = true;
  let address = (query || '').trim();
  if (!address) { showError(t('errEmpty')); return; }
  const typo = addressProblem(address);
  if (typo) { showError(addressProblemText(typo)); return; }
  let meta = null;
  try {
    if (!isAddress(address)) {
      setBusy(true, t('searching'));
      const hits = await searchToken(address);
      if (!hits.length) { setBusy(false); showError(t('errNotFoundName').replace('{q}', address)); return; }
      // Nama sama bisa dipakai token tiruan: kalau ada lebih dari satu token,
      // biarkan pengguna memilih (diurutkan dari likuiditas terbesar).
      if (hits.length > 1) { setBusy(false, t('pickPrompt')); showPicker(hits); return; }
      address = hits[0].address;
      meta = hits[0];
    }
    setBusy(true, t('checking'));
    const [info, pools] = await Promise.all([getTokenInfo(address), getTokenPools(address)]);
    if (!info && !pools.length) { setBusy(false); showError(t('errNotFound')); return; }
    const pool = pools[0] || null;
    // Satu panggilan CoinGecko: harga IDR + perubahan 24 jam + kurs USDT/IDR.
    let priceIdr = null, priceUsd = null, change24h = null;
    const cg = await getCoinPriceIdr(info?.coingecko_coin_id);
    if (!usdIdrRate) await getUsdIdrRate();
    if (cg?.idr) { priceIdr = cg.idr; priceUsd = cg.usd ?? null; change24h = cg.usd_24h_change ?? null; }
    if (priceIdr == null && pool?.base_token_price_usd != null) {
      priceUsd = parseFloat(pool.base_token_price_usd);
      priceIdr = priceUsd * rateNow();
    }
    if (priceIdr == null && pool?.token_price_usd != null) {
      priceUsd = parseFloat(pool.token_price_usd);
      priceIdr = priceUsd * rateNow();
    }
    const verdict = evaluateRisk(info || {}, pool || {});
    const ohlcv = pool ? await getOhlcv(pool.address) : [];
    setBusy(false, '');
    renderResult({
      address, name: info?.name || meta?.name, symbol: info?.symbol || meta?.symbol,
      info: info || {}, pool, verdict, priceIdr, priceUsd, change24h, ohlcv,
    });
    history.replaceState(null, '', `?t=${address}`);
  } catch (e) {
    console.error(e);
    setBusy(false);
    showError(e.code === 429 ? t('errRate') : t('errNetwork'), query);
  }
}

/* ---------- watchlist ---------- */
const WL_KEY = 'cekdulu-watchlist';
const getWL = () => { try { return JSON.parse(localStorage.getItem(WL_KEY)) || []; } catch { return []; } };
const setWL = (v) => localStorage.setItem(WL_KEY, JSON.stringify(v));

async function refreshWatchlist() {
  const list = getWL();
  const ul = $('#watchList');
  ul.innerHTML = '';
  $('#watchEmpty').hidden = list.length > 0;
  for (const item of list) {
    const li = document.createElement('li');
    li.innerHTML = `<span class="w-name">${esc(item.symbol || item.address.slice(0, 8))}</span>
      <span class="pill grey">…</span><span class="w-note">${esc(item.address)}</span>`;
    ul.appendChild(li);
    // re-check each token (queued, cached)
    checkWatchItem(item, li).catch(() => {});
  }
}
async function checkWatchItem(item, li) {
  try {
    const [info, pools] = await Promise.all([getTokenInfo(item.address), getTokenPools(item.address)]);
    const pool = pools[0] || null;
    const verdict = evaluateRisk(info || {}, pool || {});
    const liq = pool?.liq_total_usd ?? pool?.reserve_in_usd ?? null;
    // Simpan status authority yang sudah dinormalisasi ('active'/'revoked'/
    // 'unknown'); string mentah 'no' dari API bernilai truthy di JavaScript.
    const mint = authState(info?.mint_authority);
    const changes = [];
    if (item.snapshot) {
      const before = item.snapshot.mint == null ? 'unknown' : authState(item.snapshot.mint);
      if (before !== 'unknown' && mint !== 'unknown' && before !== mint) changes.push(mint === 'active' ? t('chgMintOn') : t('chgMintOff'));
      if (item.snapshot.liq != null && liq != null) {
        const drop = (item.snapshot.liq - liq) / item.snapshot.liq;
        if (drop > 0.3) changes.push(t('chgLiq').replace('{n}', Math.round(drop * 100)));
      }
      if (item.snapshot.verdict && item.snapshot.verdict !== verdict.verdict) changes.push(t('chgVerdict').replace('{a}', t('verdict' + cap(item.snapshot.verdict))).replace('{b}', t('verdict' + cap(verdict.verdict))));
    }
    const pill = li.querySelector('.pill');
    pill.className = 'pill ' + verdict.verdict;
    pill.textContent = t('verdict' + verdict.verdict[0].toUpperCase() + verdict.verdict.slice(1));
    const note = li.querySelector('.w-note');
    note.innerHTML = `${esc(item.address)}<br><span class="w-change ${changes.length ? 'bad' : 'ok'}">${changes.length ? esc(t('changed') + changes.join(', ')) : esc(t('unchanged'))}</span>`;
    // update snapshot
    const wl = getWL();
    const ix = wl.findIndex((w) => w.address === item.address);
    if (ix >= 0) {
      wl[ix] = { ...wl[ix], symbol: info?.symbol || wl[ix].symbol, snapshot: { mint, liq, verdict: verdict.verdict }, checkedAt: Date.now() };
      setWL(wl);
    }
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'icon-btn'; btn.textContent = '✕';
    btn.title = t('removeWatch'); btn.setAttribute('aria-label', t('removeWatch'));
    btn.onclick = () => { setWL(getWL().filter((w) => w.address !== item.address)); refreshWatchlist(); };
    li.appendChild(btn);
    const open = document.createElement('button');
    open.type = 'button'; open.className = 'icon-btn'; open.textContent = t('checkBtn');
    open.onclick = () => { $('#tokenInput').value = item.address; checkToken(item.address); };
    li.appendChild(open);
  } catch (e) {
    const pill = li.querySelector('.pill');
    if (pill) pill.textContent = t('noData');
  }
}

/* ---------- wallet scan (read-only, paste address; no connection, no signing) ---------- */
const RPCS = ['https://api.mainnet-beta.solana.com', 'https://solana-rpc.publicnode.com'];
const TOKEN_PROGRAMS = ['TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA', 'TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb']; // SPL + Token-2022
async function rpcCall(url, method, params) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 15000);
  try {
    const res = await fetch(url, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }), signal: ctl.signal,
    });
    const j = await res.json().catch(() => null);
    if (!res.ok || j?.error) { const e = new Error(j?.error?.message || 'rpc ' + res.status); e.code = res.status; throw e; }
    return j.result;
  } finally { clearTimeout(timer); }
}
async function readTokenAccounts(addr) {
  let lastErr = null;
  for (const rpc of RPCS) {
    try {
      const all = [];
      for (const prog of TOKEN_PROGRAMS) {
        const r = await rpcCall(rpc, 'getTokenAccountsByOwner', [addr, { programId: prog }, { encoding: 'jsonParsed' }]);
        all.push(...(r?.value || []));
      }
      return all;
    } catch (e) { lastErr = e; }
  }
  throw lastErr || new Error('rpc');
}
let walletBusy = false;
async function scanWallet(addr) {
  const status = $('#walletStatus');
  const ul = $('#walletList');
  if (walletBusy) return;
  ul.innerHTML = '';
  status.classList.remove('err');
  if (!addr) { status.classList.add('err'); status.textContent = t('walletNeed'); return; }
  const typo = addressProblem(addr);
  if (typo || !isAddress(addr)) { status.classList.add('err'); status.textContent = typo ? addressProblemText(typo) : t('walletBadAddr'); return; }
  walletBusy = true;
  const btn = $('#walletForm button[type=submit]');
  btn.disabled = true; btn.classList.add('loading');
  status.textContent = t('walletChecking');
  try {
    let accounts;
    try { accounts = await readTokenAccounts(addr); }
    catch (e) { console.error(e); status.classList.add('err'); status.textContent = t('walletErr'); return; }
    // Hanya token yang saldonya > 0 (akun kosong sisa transaksi lama diabaikan).
    const held = accounts.filter((a) => parseFloat(a?.account?.data?.parsed?.info?.tokenAmount?.uiAmountString || '0') > 0);
    const mints = [...new Set(held.map((a) => a?.account?.data?.parsed?.info?.mint).filter(Boolean))];
    if (!mints.length) { status.textContent = t('walletEmpty'); return; }
    const shown = mints.slice(0, 12);
    status.textContent = t('walletFound').replace('{n}', mints.length) + (mints.length > shown.length ? ' ' + t('walletFirst').replace('{n}', shown.length) : '');
    let reds = 0, checked = 0;
    for (const mint of shown) {
      const li = document.createElement('li');
      li.innerHTML = `<span class="w-name">${esc(mint.slice(0, 8))}…</span><span class="pill grey">…</span><span class="w-note">${esc(mint)}</span>`;
      ul.appendChild(li);
      try {
        const [info, pools] = await Promise.all([getTokenInfo(mint), getTokenPools(mint)]);
        const pill = li.querySelector('.pill');
        if (!info && !pools.length) { pill.textContent = t('noData'); continue; }
        const verdict = evaluateRisk(info || {}, pools[0] || {});
        checked++;
        if (verdict.verdict === 'red') reds++;
        pill.className = 'pill ' + verdict.verdict;
        pill.textContent = t('verdict' + cap(verdict.verdict));
        li.querySelector('.w-name').textContent = info?.symbol ? `${info.symbol}${info.name && info.name !== info.symbol ? ' — ' + info.name : ''}` : (info?.name || mint.slice(0, 8) + '…');
        const top = verdict.reasons.find((r) => r.level === verdict.verdict) || verdict.reasons[0];
        if (top) li.querySelector('.w-note').innerHTML = `${esc(top.title)}<br><code>${esc(mint)}</code>`;
        const open = document.createElement('button');
        open.type = 'button'; open.className = 'icon-btn'; open.textContent = t('detail');
        open.onclick = () => { $('#tokenInput').value = mint; checkToken(mint); };
        li.appendChild(open);
      } catch (e) { li.querySelector('.pill').textContent = e.code === 429 ? t('rateShort') : t('noData'); }
    }
    status.textContent = reds > 0
      ? t('walletReds').replace('{r}', reds).replace('{n}', checked)
      : t('walletNoReds').replace('{n}', checked);
  } finally {
    walletBusy = false; btn.disabled = false; btn.classList.remove('loading');
  }
}

/* ---------- glossary ---------- */
const GLOSSARY = [
  { id: 'likuiditas', term: { id: 'Likuiditas', en: 'Liquidity' },
    text: { id: 'Uang yang tersedia di pool untuk membeli dan menjual token. Likuiditas besar = harga stabil dan mudah dijual.', en: 'The money available in the pool to buy and sell a token. Big liquidity = stable price and easy to sell.' },
    ex: { id: 'Contoh: pool dengan likuiditas Rp40 juta bisa jatuh 30% hanya karena satu orang menjual Rp5 juta.', en: 'Example: a pool with Rp40 million liquidity can drop 30% from a single Rp5 million sell.' } },
  { id: 'mint', term: { id: 'Mint Authority', en: 'Mint Authority' },
    text: { id: 'Hak untuk mencetak token baru. Kalau masih aktif, pemilik bisa menambah jumlah token kapan saja.', en: 'The right to mint new tokens. If still active, the owner can increase the supply at any time.' },
    ex: { id: 'Contoh: token yang dicabut mint authority-nya tidak bisa dicetak lagi — jumlahnya tetap.', en: 'Example: a token whose mint authority is revoked can never be printed again — supply is fixed.' } },
  { id: 'holder', term: { id: 'Holder', en: 'Holder' },
    text: { id: 'Pemilik token. Kalau 10 dompet terbesar memegang 90% token, harga sangat bergantung pada mereka.', en: 'A token owner. If the top 10 wallets hold 90% of tokens, the price depends heavily on them.' },
    ex: { id: 'Contoh: JUP dipegang ratusan ribu holder — kepemilikannya jauh lebih tersebar.', en: 'Example: JUP is held by hundreds of thousands of holders — ownership is far more spread out.' } },
  { id: 'rugpull', term: { id: 'Rug Pull', en: 'Rug Pull' },
    text: { id: 'Pembuat token menarik likuiditas dan kabur, sehingga harga jatuh ke hampir nol dan token tidak bisa dijual.', en: 'The token creator pulls the liquidity and disappears, crashing the price to near zero so the token cannot be sold.' },
    ex: { id: 'Contoh: koin viral berumur 3 jam dengan likuiditas Rp40 juta — pola klasik rug pull.', en: 'Example: a viral coin 3 hours old with Rp40 million liquidity — the classic rug pull pattern.' } },
  { id: 'dex', term: { id: 'DEX', en: 'DEX' },
    text: { id: 'Decentralized Exchange — tempat jual-beli token tanpa perantara, mis. Raydium dan Jupiter di Solana.', en: 'Decentralized Exchange — a place to trade tokens without a middleman, e.g. Raydium and Jupiter on Solana.' },
    ex: { id: 'Contoh: CekDulu membaca data pool DEX untuk menilai likuiditas dan umur token.', en: 'Example: CekDulu reads DEX pool data to judge a token’s liquidity and age.' } },
];
function renderGlossary() {
  const g = $('#glossary');
  g.innerHTML = '';
  for (const c of GLOSSARY) {
    const d = document.createElement('div');
    d.className = 'gloss-card'; d.id = 'gloss-' + c.id;
    d.innerHTML = `<h3>${esc(c.term[LANG])}</h3><p>${esc(c.text[LANG])}</p><p class="gloss-ex">${esc(c.ex[LANG])}</p>`;
    g.appendChild(d);
  }
}

/* ---------- share ---------- */
function verdictText() {
  if (!current) return '';
  const v = current.verdict.verdict;
  const word = { green: 'HIJAU 🟢', yellow: 'KUNING 🟡', red: 'MERAH 🔴' }[v];
  const top = current.verdict.reasons.slice(0, 3).map((r) => `• ${r.title}`).join('\n');
  return LANG === 'id'
    ? `CekDulu: ${current.symbol || 'token'} — ${word}\n${top}\nHarga: ${current.priceIdr ? fmtPriceIdr(current.priceIdr) : t('noData')}\nCek sendiri: ${location.origin}${location.pathname}?t=${current.address}`
    : `CekDulu: ${current.symbol || 'token'} — ${word}\n${top}\nPrice: ${current.priceIdr ? fmtPriceIdr(current.priceIdr) : t('noData')}\nCheck it yourself: ${location.origin}${location.pathname}?t=${current.address}`;
}

/* ---------- i18n apply ---------- */
function applyLang() {
  document.documentElement.lang = LANG;
  $('#langToggle').textContent = LANG === 'id' ? 'EN' : 'ID';
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  renderGlossary();
  if (current) { current.verdict = evaluateRisk(current.info, current.pool || {}); renderResult(current, { scroll: false }); }
  refreshWatchlist();
}

/* ---------- wiring ---------- */
$('#checkForm').addEventListener('submit', (e) => { e.preventDefault(); checkToken($('#tokenInput').value); });
document.querySelectorAll('.chip').forEach((c) => c.addEventListener('click', () => { $('#tokenInput').value = c.dataset.token; checkToken(c.dataset.token); }));
$('#calcAmount').addEventListener('input', renderCalc);
$('#copyAddr').addEventListener('click', async () => { try { await navigator.clipboard.writeText(current.address); $('#statusLine').textContent = t('addrCopied'); } catch {} });
$('#copyLink').addEventListener('click', async () => {
  if (!current) return;
  try { await navigator.clipboard.writeText(`${location.origin}${location.pathname}?t=${current.address}`); $('#statusLine').textContent = t('linkCopied'); } catch {}
});
$('#shareWa').addEventListener('click', () => {
  if (!current) return;
  window.open('https://wa.me/?text=' + encodeURIComponent(verdictText()), '_blank');
});
$('#watchAdd').addEventListener('click', () => {
  if (!current) return;
  const wl = getWL();
  if (wl.some((w) => w.address === current.address)) { $('#statusLine').textContent = t('alreadyWatch'); return; }
  wl.push({ address: current.address, symbol: current.symbol, snapshot: { mint: authState(current.info?.mint_authority), liq: current.pool?.liq_total_usd ?? current.pool?.reserve_in_usd ?? null, verdict: current.verdict.verdict }, checkedAt: Date.now() });
  setWL(wl);
  $('#statusLine').textContent = t('addedWatch');
  refreshWatchlist();
});
$('#walletForm').addEventListener('submit', (e) => { e.preventDefault(); scanWallet($('#walletInput').value.trim()); });
$('#langToggle').addEventListener('click', () => {
  LANG = LANG === 'id' ? 'en' : 'id';
  localStorage.setItem('cekdulu-lang', LANG);
  applyLang();
});

/* ---------- init ---------- */
applyLang(); // juga memanggil refreshWatchlist()
const params = new URLSearchParams(location.search);
if (params.get('t')) { $('#tokenInput').value = params.get('t'); checkToken(params.get('t')); }
