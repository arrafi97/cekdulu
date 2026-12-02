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
    inputPh: 'Tempel alamat token Solana, mis. JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN',
    checkBtn: 'Cek Token', tryLabel: 'Coba contoh:', copy: 'Salin',
    addWatch: '＋ Tambah ke Daftar Pantau', shareWa: 'Bagikan ke WA', copyLink: 'Salin Link',
    buyJup: 'Beli lewat Jupiter ↗',
    priceTitle: 'Harga dalam Rupiah',
    calcLabel: 'Kalau aku punya Rp100.000, dapat berapa token?',
    walletTitle: 'Cek isi dompet (hanya baca)',
    walletSub: 'Tempel alamat dompet Solana. CekDulu menampilkan token SPL di dompet itu dan memberi verdict untuk masing-masing — tanpa menghubungkan dompet, tanpa tanda tangan, tanpa biaya.',
    walletLabel: 'Alamat dompet Solana', walletPh: 'Alamat dompet Solana, mis. 7xKXtg2CW87d97TXJSDpbD5jBkheTqA…',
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
    errNotFound: 'Token tidak ditemukan. Periksa alamatnya, atau coba cari berdasarkan nama.',
    errNetwork: 'Gagal mengambil data. Periksa koneksi internetmu, lalu coba lagi.',
    errRate: 'Batas panggilan API tercapai. Tunggu sekitar 1 menit lalu coba lagi.',
    addedWatch: 'Ditambahkan ke Daftar Pantau.',
    alreadyWatch: 'Token ini sudah ada di Daftar Pantau.',
    removedWatch: 'Dihapus dari Daftar Pantau.',
    linkCopied: 'Link disalin.',
    addrCopied: 'Alamat disalin.',
    walletChecking: 'Membaca isi dompet… (hanya baca, tanpa tanda tangan)',
    walletEmpty: 'Dompet ini tidak punya token SPL, atau alamatnya salah.',
    walletErr: 'Tidak bisa membaca dompet dari RPC publik saat ini. Coba lagi nanti.',
    changed: '⚠ Berubah sejak terakhir dicek: ',
    unchanged: 'Tidak ada perubahan sejak terakhir dicek.',
    chartNote: 'Grafik 7 hari terakhir (harga penutupan harian, pool terbesar).',
    chartNoData: 'Grafik harga 7 hari tidak tersedia untuk token ini.',
    priceNoData: 'Harga tidak tersedia.',
    holders: 'holder', poolAge: 'umur pool', liquidity: 'likuiditas',
    summaryGreen: 'Tidak ada sinyal bahaya dari data yang tersedia. Tetap lakukan riset sendiri — hijau bukan berarti aman 100%.',
    summaryYellow: 'Ada beberapa hal yang perlu diperhatikan sebelum membeli. Baca alasannya di bawah.',
    summaryRed: 'Banyak sinyal bahaya. Sebaiknya jangan beli sebelum memahami risikonya.',
    summaryNoData: 'Sebagian data tidak tersedia, jadi verdict ini tidak lengkap. Hati-hati.',
    lastChecked: 'Terakhir dicek',
  },
  en: {
    brandSub: 'check before you buy', navCheck: 'Check Token', navWallet: 'Check Wallet',
    navWatch: 'Watchlist', navLearn: 'Learn',
    heroTitle: 'Check before you buy.',
    heroSub: 'Paste a Solana token address, or search by name. CekDulu gives a Green / Yellow / Red verdict with reasons a beginner can understand — prices shown in Rupiah.',
    inputLabel: 'Token address or token name',
    inputPh: 'Paste a Solana token address, e.g. JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN',
    checkBtn: 'Check Token', tryLabel: 'Try an example:', copy: 'Copy',
    addWatch: '＋ Add to Watchlist', shareWa: 'Share to WhatsApp', copyLink: 'Copy Link',
    buyJup: 'Buy via Jupiter ↗',
    priceTitle: 'Price in Rupiah',
    calcLabel: 'If I have Rp100,000, how many tokens do I get?',
    walletTitle: 'Check a wallet (read-only)',
    walletSub: 'Paste a Solana wallet address. CekDulu lists the SPL tokens in that wallet and gives each one a verdict — no wallet connection, no signing, no cost.',
    walletLabel: 'Solana wallet address', walletPh: 'Solana wallet address, e.g. 7xKXtg2CW87d97TXJSDpbD5jBkheTqA…',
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
    errNotFound: 'Token not found. Check the address, or try searching by name.',
    errNetwork: 'Could not fetch data. Check your connection and try again.',
    errRate: 'API rate limit reached. Wait about 1 minute and try again.',
    addedWatch: 'Added to Watchlist.',
    alreadyWatch: 'This token is already in your Watchlist.',
    removedWatch: 'Removed from Watchlist.',
    linkCopied: 'Link copied.',
    addrCopied: 'Address copied.',
    walletChecking: 'Reading wallet… (read-only, no signing)',
    walletEmpty: 'This wallet holds no SPL tokens, or the address is wrong.',
    walletErr: 'Could not read the wallet from the public RPC right now. Try again later.',
    changed: '⚠ Changed since last check: ',
    unchanged: 'No change since last check.',
    chartNote: 'Last 7 days (daily closing price, largest pool).',
    chartNoData: '7-day price chart is unavailable for this token.',
    priceNoData: 'Price unavailable.',
    holders: 'holders', poolAge: 'pool age', liquidity: 'liquidity',
    summaryGreen: 'No danger signals in the available data. Still do your own research — green does not mean 100% safe.',
    summaryYellow: 'There are a few things to watch before buying. Read the reasons below.',
    summaryRed: 'Many danger signals. Better not to buy before you understand the risks.',
    summaryNoData: 'Some data is unavailable, so this verdict is incomplete. Be careful.',
    lastChecked: 'Last checked',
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
const fmtCompact = (n) => new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(n);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const isAddress = (s) => /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(s.trim());
function ageText(ms) {
  const h = ms / 3600000;
  if (h < 1) return `${Math.max(1, Math.round(ms / 60000))} mnt`;
  if (h < 24) return `${Math.round(h)} jam`;
  const d = h / 24;
  if (d < 30) return `${Math.round(d)} hari`;
  return `${Math.round(d / 30)} bln`;
}

/* ---------- API layer: cache (60 s) + per-host request queue ---------- */
const CACHE_TTL = 60 * 1000;
const HOST_DELAY = { 'api.coingecko.com': 12000, 'api.geckoterminal.com': 1100 };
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
async function fetchJSON(url, opts) {
  const host = new URL(url).host;
  const cacheKey = url;
  const cached = cacheGet(cacheKey);
  if (cached) return cached;
  const delay = HOST_DELAY[host] || 1000;
  const wait = Math.max(0, (lastCall[host] || 0) + delay - Date.now());
  if (wait > 0) {
    setQueue(t('queueWait'));
    await new Promise((r) => setTimeout(r, wait));
  }
  lastCall[host] = Date.now();
  setQueue('');
  const fetchUrl = API_BASE
    ? `${API_BASE.replace(/\/$/, '')}/proxy?host=${host}&path=${encodeURIComponent(new URL(url).pathname + new URL(url).search)}`
    : url;
  const res = await fetch(fetchUrl, opts);
  if (res.status === 429) { const e = new Error('rate'); e.code = 429; throw e; }
  if (!res.ok) { const e = new Error('http ' + res.status); e.code = res.status; throw e; }
  const data = await res.json();
  cacheSet(cacheKey, data);
  return data;
}
function setQueue(msg) { const el = $('#queueLine'); if (el) el.textContent = msg || ''; }

/* ---------- CoinGecko / GeckoTerminal ---------- */
const GT = 'https://api.geckoterminal.com/api/v2';
const CG = 'https://api.coingecko.com/api/v3';
let usdIdrRate = null; // cached IDR per 1 USD

async function getUsdIdrRate() {
  if (usdIdrRate) return usdIdrRate;
  try {
    const d = await fetchJSON(`${CG}/simple/price?ids=tether&vs_currencies=idr,usd`);
    if (d?.tether?.idr && d.tether.usd) usdIdrRate = d.tether.idr / d.tether.usd;
  } catch {}
  return usdIdrRate || 16000; // fallback kasar, hanya dipakai bila API gagal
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
    const list = (d?.data || []).map((p) => p.attributes).filter(Boolean);
    list.sort((a, b) => (b.reserve_in_usd || 0) - (a.reserve_in_usd || 0));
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
  // Onchain pool search: mengembalikan pool + base token (id "solana_<mint>")
  const d = await fetchJSON(`${GT}/search/pools?query=${encodeURIComponent(q)}&network=solana`);
  const seen = new Set();
  const out = [];
  for (const x of d?.data || []) {
    const id = x?.relationships?.base_token?.data?.id || '';
    if (!id.startsWith('solana_')) continue;
    const address = id.slice('solana_'.length);
    if (seen.has(address)) continue;
    seen.add(address);
    out.push({ address, name: x.attributes?.name?.split(' / ')[0] || '', symbol: '' });
    if (out.length >= 5) break;
  }
  return out;
}
async function getCoinPriceIdr(coinId) {
  if (!coinId) return null;
  try {
    const d = await fetchJSON(`${CG}/simple/price?ids=${encodeURIComponent(coinId)}&vs_currencies=idr,usd&include_24hr_change=true`);
    return d?.[coinId] || null;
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
function evaluateRisk(info, pool) {
  const reasons = [];
  const a = info || {};
  const p = pool || {};
  const missing = [];

  // Mint authority
  const mint = authState(a.mint_authority);
  if (mint === 'unknown') missing.push('mint authority');
  else if (mint === 'active') reasons.push(rule('red', 'Mint authority masih aktif',
    'Pemilik token masih bisa mencetak token baru kapan saja.',
    'Kalau pemilik bisa mencetak token baru seenaknya, jumlah token bisa bertambah tiba-tiba dan harga tokenmu bisa anjlok. Token yang sudah “terkunci” (mint authority dicabut) tidak bisa dicetak lagi.'));
  else reasons.push(rule('green', 'Mint authority sudah dicabut',
    'Tidak ada lagi yang bisa mencetak token baru.',
    'Jumlah token sudah tetap, jadi nilaimu tidak bisa diencerkan oleh pencetakan mendadak.'));

  // Freeze authority
  const freeze = authState(a.freeze_authority);
  if (freeze === 'unknown') missing.push('freeze authority');
  else if (freeze === 'active') reasons.push(rule('red', 'Freeze authority masih aktif',
    'Pemilik token bisa membekukan token di dompet siapa pun.',
    'Tokenmu bisa dibekukan dan tidak bisa dijual. Ini fitur yang wajar untuk stablecoin besar, tapi berbahaya untuk koin baru.'));
  else reasons.push(rule('green', 'Freeze authority sudah dicabut',
    'Tidak ada yang bisa membekukan tokenmu.',
    'Token di dompetmu sepenuhnya milikmu dan tidak bisa dikunci oleh pihak lain.'));

  // Honeypot
  const honey = authState(a.is_honeypot);
  if (honey === 'active') reasons.push(rule('red', 'Terdeteksi honeypot',
    'Token ini terdeteksi hanya bisa dibeli, tidak bisa dijual.',
    'Honeypot adalah penipuan klasik: kamu bisa membeli, tapi saat mau menjual transaksinya selalu gagal. Uangmu terjebak.'));
  else if (honey === 'revoked') reasons.push(rule('green', 'Bukan honeypot',
    'Token ini bisa dibeli dan dijual seperti biasa.',
    'Pemeriksaan transaksi menunjukkan token bisa dijual kembali — ciri dasar token yang bukan jebakan.'));
  else missing.push('status honeypot');

  // Liquidity (Rp)
  const liqUsd = p.reserve_in_usd;
  if (liqUsd === null || liqUsd === undefined) missing.push('likuiditas');
  else {
    const rate = usdIdrRate || 16000;
    const liqIdr = liqUsd * rate;
    if (liqIdr < RISK.LIQ_RED_IDR) reasons.push(rule('red', 'Likuiditas sangat kecil: ' + fmtIDR(liqIdr),
      `Dana di pool hanya ${fmtIDR(liqIdr)} — di bawah batas aman ${fmtIDR(RISK.LIQ_RED_IDR)}.`,
      'Likuiditas adalah “uang kas” di pool. Kalau kecil, harga gampang dimanipulasi dan satu penjualan besar bisa menjatuhkan harga puluhan persen.'));
    else if (liqIdr < RISK.LIQ_YELLOW_IDR) reasons.push(rule('yellow', 'Likuiditas sedang: ' + fmtIDR(liqIdr),
      `Dana di pool ${fmtIDR(liqIdr)}.`,
      'Likuiditas sedang berarti harga masih bisa bergerak tajam saat ada yang jual dalam jumlah besar. Bandingkan dengan token besar yang likuiditasnya triliunan rupiah.'));
    else reasons.push(rule('green', 'Likuiditas besar: ' + fmtIDR(liqIdr),
      `Dana di pool ${fmtIDR(liqIdr)}.`,
      'Likuiditas besar berarti banyak uang di pool, jadi harga lebih stabil dan kamu lebih mudah menjual tanpa harga jatuh.'));
  }

  // Pool age
  const created = p.pool_created_at ? Date.parse(p.pool_created_at) : null;
  if (!created) missing.push('umur pool');
  else {
    const ageMs = Date.now() - created;
    if (ageMs < RISK.AGE_RED_H * 3600000) reasons.push(rule('red', 'Pool baru sekali: ' + ageText(ageMs),
      'Pool dibuat kurang dari 24 jam lalu.',
      'Koin baru yang viral sering dibuat khusus untuk “rug pull”: harganya dipompa, lalu pembuatnya menarik likuiditas dan kabur. Pool yang berumur lebih lama sudah melewati ujian waktu.'));
    else if (ageMs < RISK.AGE_YELLOW_D * 86400000) reasons.push(rule('yellow', 'Pool masih muda: ' + ageText(ageMs),
      'Pool dibuat kurang dari 7 hari lalu.',
      'Pool muda belum teruji. Banyak rug pull terjadi di minggu pertama, jadi berhati-hatilah dengan koin yang baru berumur beberapa hari.'));
    else reasons.push(rule('green', 'Pool sudah berumur: ' + ageText(ageMs),
      'Pool sudah berjalan cukup lama.',
      'Pool yang bertahan lama cenderung lebih bisa dipercaya — pembuatnya tidak langsung kabur setelah peluncuran.'));
  }

  // Top-10 holders
  const top10 = a.holders?.distribution_percentage?.top_10;
  if (top10 === null || top10 === undefined) missing.push('distribusi holder');
  else if (top10 > RISK.TOP10_RED) reasons.push(rule('red', `Top 10 holder menguasai ${fmtNum(top10)}%`,
    `${fmtNum(top10)}% dari semua token dipegang hanya 10 dompet.`,
    'Kalau segelintir dompet memegang hampir semua token, mereka bisa menjual bersamaan dan harga langsung ambruk. Semakin tersebar, semakin aman.'));
  else if (top10 > RISK.TOP10_YELLOW) reasons.push(rule('yellow', `Top 10 holder menguasai ${fmtNum(top10)}%`,
    `${fmtNum(top10)}% dari semua token dipegang hanya 10 dompet.`,
    'Kepemilikan yang terkonsentrasi berarti harga sensitif terhadap keputusan segelintir orang. Perhatikan apakah mereka mulai menjual.'));
  else reasons.push(rule('green', `Kepemilikan tersebar: top 10 hanya ${fmtNum(top10)}%`,
    `Top 10 holder memegang ${fmtNum(top10)}% dari semua token.`,
    'Token tersebar di banyak holder, jadi tidak ada segelintir dompet yang bisa menjatuhkan harga sendirian.'));

  // Developer holding
  const dev = a.developer_holding_percentage;
  if (dev !== null && dev !== undefined) {
    if (dev > RISK.DEV_RED) reasons.push(rule('red', `Developer memegang ${fmtNum(dev)}%`,
      `Pembuat token masih memegang ${fmtNum(dev)}% dari suplai.`,
      'Developer yang memegang banyak token bisa menjualnya kapan saja (“dump”) dan menjatuhkan harga. Idealnya developer memegang sedikit.'));
    else if (dev > RISK.DEV_YELLOW) reasons.push(rule('yellow', `Developer memegang ${fmtNum(dev)}%`,
      `Pembuat token masih memegang ${fmtNum(dev)}% dari suplai.`,
      'Developer yang memegang cukup banyak token bisa memengaruhi harga kalau mereka menjual. Awasi pergerakan dompet developer.'));
  }

  // Sell pressure h24
  const tx = p.transactions?.h24;
  if (tx && tx.buys !== undefined && tx.sells !== undefined && tx.buys > 0) {
    const ratio = tx.sells / tx.buys;
    if (ratio > RISK.SELL_RED) reasons.push(rule('red', `Banyak yang jual: ${fmtNum(tx.sells)} jual vs ${fmtNum(tx.buys)} beli (24 jam)`,
      `Rasio jual/beli ${fmtNum(ratio)}× dalam 24 jam terakhir.`,
      'Kalau yang menjual jauh lebih banyak dari yang membeli, artinya pemegang lama sedang keluar. Harga cenderung terus turun selama tren ini.'));
    else if (ratio > RISK.SELL_YELLOW) reasons.push(rule('yellow', `Sedikit lebih banyak yang jual: ${fmtNum(tx.sells)} jual vs ${fmtNum(tx.buys)} beli (24 jam)`,
      `Rasio jual/beli ${fmtNum(ratio)}× dalam 24 jam terakhir.`,
      'Tekanan jual lebih besar dari tekanan beli. Belum darurat, tapi pantau — kalau rasio naik, itu tanda pemegang mulai keluar.'));
  }

  // GT score
  const gt = a.gt_score;
  if (gt !== null && gt !== undefined) {
    if (gt < RISK.GT_RED) reasons.push(rule('red', `Skor GeckoTerminal rendah: ${fmtNum(gt)}/100`,
      'Skor gabungan (pool, transaksi, info, holder) di bawah 30.',
      'Skor ini merangkum kesehatan pool secara keseluruhan. Skor rendah berarti banyak aspek token ini yang bermasalah sekaligus.'));
    else if (gt < RISK.GT_YELLOW) reasons.push(rule('yellow', `Skor GeckoTerminal sedang: ${fmtNum(gt)}/100`,
      'Skor gabungan (pool, transaksi, info, holder) di bawah 60.',
      'Skor menengah berarti token ini biasa-biasa saja — ada yang bagus, ada yang perlu diwaspadai. Baca alasan lainnya.'));
  }

  let verdict = 'green';
  if (reasons.some((r) => r.level === 'red')) verdict = 'red';
  else if (reasons.some((r) => r.level === 'yellow')) verdict = 'yellow';
  return { verdict, reasons: reasons.slice(0, 6), missing, gtScore: gt ?? null };
}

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
    (pool?.reserve_in_usd != null ? `${t('liquidity')}: ${fmtIDR((pool.reserve_in_usd || 0) * (usdIdrRate || 16000))}` : t('noData'));
  $('#verdictWord').textContent = t('verdict' + verdict.verdict[0].toUpperCase() + verdict.verdict.slice(1));
  $('#verdictScore').textContent = verdict.gtScore != null ? `GT Score ${fmtNum(verdict.gtScore)}/100` : '';
  $('#verdictSummary').textContent =
    (missing.length ? t('summaryNoData') + ' ' : '') +
    (verdict.verdict === 'green' ? t('summaryGreen') : verdict.verdict === 'yellow' ? t('summaryYellow') : t('summaryRed'));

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
      <p class="reason-detail">${esc(missing.join(', '))} — ${esc(t('noData'))}.</p>`;
    ul.appendChild(li);
  }
  $('#result').hidden = false;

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
    ch.textContent = `${change24h >= 0 ? '▲' : '▼'} ${fmtNum(Math.abs(change24h))}% (24j)`;
    ch.className = 'price-change ' + (change24h >= 0 ? 'up' : 'down');
  } else ch.textContent = '';
  $('#priceMeta').textContent = `${t('lastChecked')}: ${new Date().toLocaleTimeString('id-ID')}`;
  drawChart(data.ohlcv || []);
}

function drawChart(ohlcv) {
  const cv = $('#chart');
  const ctx = cv.getContext('2d');
  ctx.clearRect(0, 0, cv.width, cv.height);
  const note = $('#chartNote');
  if (!ohlcv || ohlcv.length < 2) { note.textContent = t('chartNoData'); return; }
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
async function checkToken(query) {
  const status = $('#statusLine');
  let address = query.trim();
  let meta = null;
  try {
    if (!isAddress(address)) {
      status.textContent = t('searching');
      const hits = await searchToken(address);
      if (!hits.length) { status.textContent = t('errNotFound'); return; }
      address = hits[0].address;
      meta = hits[0];
    }
    status.textContent = t('checking');
    await getUsdIdrRate();
    const [info, pools] = await Promise.all([getTokenInfo(address), getTokenPools(address)]);
    if (!info && !pools.length) { status.textContent = t('errNotFound'); return; }
    const pool = pools[0] || null;
    const verdict = evaluateRisk(info || {}, pool || {});
    // Price: prefer CoinGecko coin id (IDR + 24h change), fallback to pool USD price
    let priceIdr = null, priceUsd = null, change24h = null;
    const cg = await getCoinPriceIdr(info?.coingecko_coin_id);
    if (cg?.idr) { priceIdr = cg.idr; priceUsd = cg.usd ?? null; change24h = cg.usd_24h_change ?? null; }
    if (priceIdr == null && pool?.base_token_price_usd != null) {
      priceUsd = parseFloat(pool.base_token_price_usd);
      priceIdr = priceUsd * (usdIdrRate || 16000);
    }
    if (priceIdr == null && pool?.token_price_usd != null) {
      priceUsd = parseFloat(pool.token_price_usd);
      priceIdr = priceUsd * (usdIdrRate || 16000);
    }
    const ohlcv = pool ? await getOhlcv(pool.address) : [];
    status.textContent = '';
    renderResult({
      address, name: info?.name || meta?.name, symbol: info?.symbol || meta?.symbol,
      info: info || {}, pool, verdict, priceIdr, priceUsd, change24h, ohlcv,
    });
    history.replaceState(null, '', `?t=${address}`);
  } catch (e) {
    console.error(e);
    status.textContent = e.code === 429 ? t('errRate') : t('errNetwork');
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
    await getUsdIdrRate();
    const [info, pools] = await Promise.all([getTokenInfo(item.address), getTokenPools(item.address)]);
    const pool = pools[0] || null;
    const verdict = evaluateRisk(info || {}, pool || {});
    const liq = pool?.reserve_in_usd ?? null;
    const mint = info?.mint_authority ?? null;
    const changes = [];
    if (item.snapshot) {
      if (item.snapshot.mint !== mint) changes.push(mint ? 'mint authority AKTIF lagi' : 'mint authority dicabut');
      if (item.snapshot.liq != null && liq != null) {
        const drop = (item.snapshot.liq - liq) / item.snapshot.liq;
        if (drop > 0.3) changes.push(`likuiditas turun ${Math.round(drop * 100)}%`);
      }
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
      wl[ix] = { ...wl[ix], symbol: info?.symbol || wl[ix].symbol, snapshot: { mint, liq }, checkedAt: Date.now() };
      setWL(wl);
    }
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'icon-btn'; btn.textContent = '✕';
    btn.title = t('removedWatch');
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
const RPCS = ['https://api.mainnet-beta.solana.com', 'https://solana.publicnode.com'];
async function rpcCall(url, method, params) {
  const res = await fetch(url, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
  });
  if (!res.ok) throw new Error('rpc ' + res.status);
  const j = await res.json();
  if (j.error) throw new Error(j.error.message || 'rpc error');
  return j.result;
}
async function scanWallet(addr) {
  const status = $('#walletStatus');
  const ul = $('#walletList');
  ul.innerHTML = '';
  status.textContent = t('walletChecking');
  let accounts = null;
  let lastErr = null;
  for (const rpc of RPCS) {
    try {
      accounts = await rpcCall(rpc, 'getTokenAccountsByOwner', [addr, { programId: 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA' }, { encoding: 'jsonParsed' }]);
      break;
    } catch (e) { lastErr = e; }
  }
  if (!accounts) { status.textContent = t('walletErr'); console.error(lastErr); return; }
  const mints = [...new Set((accounts.value || []).map((a) => a?.account?.data?.parsed?.info?.mint).filter(Boolean))];
  if (!mints.length) { status.textContent = t('walletEmpty'); return; }
  status.textContent = `${mints.length} token SPL ditemukan. Mengecek satu per satu…`;
  let reds = 0;
  for (const mint of mints.slice(0, 12)) {
    const li = document.createElement('li');
    li.innerHTML = `<span class="w-name">${esc(mint.slice(0, 8))}…</span><span class="pill grey">…</span><span class="w-note">${esc(mint)}</span>`;
    ul.appendChild(li);
    try {
      const [info, pools] = await Promise.all([getTokenInfo(mint), getTokenPools(mint)]);
      const verdict = evaluateRisk(info || {}, pools[0] || {});
      if (verdict.verdict === 'red') reds++;
      const pill = li.querySelector('.pill');
      pill.className = 'pill ' + verdict.verdict;
      pill.textContent = t('verdict' + verdict.verdict[0].toUpperCase() + verdict.verdict.slice(1));
      li.querySelector('.w-name').textContent = (info?.symbol || info?.name || mint.slice(0, 8)) + (info?.symbol ? ` (${info.symbol})` : '');
    } catch { li.querySelector('.pill').textContent = t('noData'); }
  }
  status.textContent = reds > 0
    ? (LANG === 'id' ? `${reds} token di dompet ini berisiko MERAH.` : `${reds} token(s) in this wallet are RED risk.`)
    : (LANG === 'id' ? 'Tidak ada token merah di dompet ini (dari yang berhasil dicek).' : 'No red-risk tokens in this wallet (among those checked).');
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
  if (current) renderResult(current, { scroll: false });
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
  wl.push({ address: current.address, symbol: current.symbol, snapshot: { mint: current.info?.mint_authority ?? null, liq: current.pool?.reserve_in_usd ?? null }, checkedAt: Date.now() });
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
applyLang();
refreshWatchlist();
const params = new URLSearchParams(location.search);
if (params.get('t')) { $('#tokenInput').value = params.get('t'); checkToken(params.get('t')); }
