# CekDulu — Cek dulu sebelum beli

![CekDulu](https://img.shields.io/badge/CekDulu-cek%20dulu%20sebelum%20beli-0f766e)
![Data by CoinGecko API](https://img.shields.io/badge/data-CoinGecko%20API-4A9B4D)

**CekDulu** adalah teman cek token Solana untuk pemula Indonesia. Tempel alamat token (atau cari berdasarkan nama), dan dalam satu layar kamu mendapat verdict **Hijau / Kuning / Merah** dengan 3–6 alasan berbahasa Indonesia yang mudah dipahami, harga dalam **Rupiah**, dan jawaban atas pertanyaan "Rp100.000 dapat berapa token?".

> **CekDulu memberi sinyal risiko, bukan saran keuangan.** Verdict dihitung dari data onchain yang tersedia saat dicek dan bisa berubah kapan saja.

**Live demo:** https://arrafi97.github.io/cekdulu/ (langsung jalan di browser, tanpa login, tanpa API key)

**Dibangun sejak 2 Desember 2026** untuk [Long Tail – CoinGecko API Hackathon on Solana](https://superteam.fun/earn/listing/long-tail-consumer-apps-with-coingecko-data), Consumer Apps track (Superteam Earn). Deadline 15 Des 2026 23:59 UTC.

## Kenapa CekDulu?

Koin viral beredar di grup WA/Telegram Indonesia setiap hari — "koin ini pasti 100x!". Kebanyakan pembeli pemula tidak tahu cara memeriksa apakah sebuah token berbahaya. Tidak ada alat berbahasa Indonesia yang menjelaskan *kenapa* sebuah token berisiko, dengan harga dalam Rupiah. CekDulu mengisi celah itu:

- **Bahasa Indonesia dulu** (toggle EN untuk juri/pengguna internasional)
- **Harga dalam Rupiah** + kalkulator "Rp100.000 dapat berapa token"
- **Verdict + alasan transparan** — setiap aturan menunjukkan angka mentahnya dan "Kenapa ini penting?"
- **Bagikan ke WA** — kirim verdict ke grup dalam satu ketuk (viral loop untuk grup WA/Telegram)
- **Daftar Pantau** — cek ulang otomatis dan beri tahu kalau likuiditas ditarik atau authority berubah
- **Cek isi dompet (hanya baca)** — tempel alamat dompet, lihat token SPL-nya dan verdict masing-masing. Tanpa menghubungkan dompet, tanpa tanda tangan.

## Fitur

| Fitur | Keterangan |
|---|---|
| Cek Token | Alamat token Solana atau pencarian nama/ticker (GeckoTerminal search) |
| Verdict Hijau/Kuning/Merah | 8 aturan transparan: mint authority, freeze authority, honeypot, likuiditas (Rp), umur pool, top-10 holder %, developer holding %, tekanan jual 24 jam, GT Score |
| Harga Rupiah | Harga IDR + perubahan 24 jam + grafik mini 7 hari (OHLCV pool) |
| Kalkulator Rp100.000 | "Kalau aku punya Rp100.000, dapat berapa token?" |
| Daftar Pantau | localStorage; dicek ulang saat dibuka; beri tahu perubahan (likuiditas turun, authority berubah) |
| Share link + WA | Deep link `?t=<alamat>` + teks verdict siap kirim ke WhatsApp |
| Mode Pemula / Belajar | 5 kartu glosarium: Likuiditas, Mint Authority, Holder, Rug Pull, DEX |
| Cek Dompet | Tempel alamat dompet → daftar token SPL + verdict per token (read-only) |
| ID/EN toggle | Seluruh UI bisa berbahasa Indonesia atau Inggris |

### Aturan verdict (transparan, tidak ada yang dibuat-buat)

- **Merah** jika ada satu saja: mint authority aktif, freeze authority aktif, honeypot terdeteksi, likuiditas < Rp150 jt, pool berumur < 24 jam, top-10 holder > 80%, developer holding > 20%, rasio jual/beli 24 jam > 2×, GT Score < 30.
- **Kuning** jika ada: likuiditas < Rp1,5 M, pool < 7 hari, top-10 holder > 50%, developer holding > 5%, rasio jual/beli > 1,2×, GT Score < 60.
- **Hijau** jika tidak ada sinyal di atas.
- Jika sebuah field tidak tersedia dari API, aplikasi menulis **"data tidak tersedia"** — tidak pernah mengarang angka.

## Cara menjalankan

### Mode statis (tanpa build, tanpa key) — cara utama

```bash
# cukup buka index.html, atau jalankan server statis:
python3 -m http.server 8000
# buka http://localhost:8000
```

Tidak ada build step, tidak ada dependensi, tidak ada API key. Browser langsung memanggil endpoint keyless CoinGecko/GeckoTerminal. Setiap pengunjung memakai kuota IP-nya sendiri.

### GitHub Pages (live demo)

1. Settings → Pages → **Deploy from a branch** → branch `main`, folder `/ (root)` → Save.
2. Buka https://arrafi97.github.io/cekdulu/

### Mode server (untuk juri / produksi, butuh CoinGecko API key sendiri)

Mode keyless cocok untuk demo, tetapi CoinGecko menyarankan API key untuk penggunaan produksi. Proxy kecil di `server/` (Node ≥ 20.12, tanpa dependensi) meneruskan panggilan dengan key dari `.env` (tidak pernah di-commit; key tidak pernah dikirim ke browser):

```bash
cp .env.example .env   # isi COINGECKO_API_KEY; CG_KEY_TYPE=pro (Analyst/berbayar) atau demo
cd server
npm start              # proxy di http://localhost:3000
```

Lalu buka aplikasi dengan `?api=http://localhost:3000`. Dengan key `pro`, panggilan CoinGecko pergi ke `pro-api.coingecko.com` (header `x-cg-pro-api-key`) dan panggilan GeckoTerminal dipetakan ke endpoint onchain CoinGecko (`/api/v2/X` → `/api/v3/onchain/X`). Dengan key `demo`, dipakai `api.coingecko.com` + `x-cg-demo-api-key`. Tanpa key, proxy hanya meneruskan ke endpoint keyless.

## How CoinGecko API is used

Data by CoinGecko API — atribusi "Data by CoinGecko API" tampil di setiap kartu data dan di footer.

| Endpoint | Dipakai untuk |
|---|---|
| `GET api.geckoterminal.com/api/v2/networks/solana/tokens/{address}/info` | mint/freeze authority, honeypot, holder count + distribusi top-10, developer holding %, GT Score, nama/simbol, CoinGecko coin id |
| `GET api.geckoterminal.com/api/v2/networks/solana/tokens/{address}/pools` | likuiditas (reserve_in_usd), umur pool, volume & transaksi jual/beli 24 jam, harga USD |
| `GET api.geckoterminal.com/api/v2/networks/solana/pools/{pool}/ohlcv/day?aggregate=1&limit=7` | grafik mini harga 7 hari |
| `GET api.geckoterminal.com/api/v2/search/pools?query=&network=solana` | pencarian token berdasarkan nama/ticker |
| `GET api.geckoterminal.com/api/v2/networks/solana/tokens/multi/{a,b,…}` | menandai kandidat pencarian yang **terdaftar di CoinGecko** (penangkal token tiruan) |
| `GET api.coingecko.com/api/v3/simple/price?ids=tether,{coin}&vs_currencies=idr,usd&include_24hr_change=true` | **satu panggilan** untuk harga IDR + perubahan 24 jam token **dan** kurs USDT→IDR (dipakai untuk mengubah likuiditas/harga USD ke Rupiah; disimpan 6 jam) |

**Batas keyless & mitigasi:** endpoint keyless dibatasi per IP (GeckoTerminal ~30 panggilan/menit, CoinGecko lebih ketat). CekDulu memakai cache browser 60 detik (sessionStorage), antrean per host (CoinGecko dijeda 6 detik, GeckoTerminal 2,1 detik), dan bila tetap kena 429, satu kali coba ulang otomatis dengan hitung mundur yang terlihat — lalu tombol "Coba lagi". Satu pengecekan token memakai 1 panggilan CoinGecko + 3 panggilan GeckoTerminal. Mode server (di atas) adalah jalur produksi dengan key.

**Cara verdict dihitung (ringkas):** setiap aturan menghasilkan alasan Merah/Kuning/Hijau; alasan Merah selalu ditampilkan lebih dulu. Pool utama = pool dengan trader unik 24 jam terbanyak di mana token itu adalah token dasar (angka cadangan saja bisa dipalsukan); likuiditas = total pool yang aktif (≥ 25 trader/24 jam). Kalau dua atau lebih data keamanan (mint, freeze, distribusi holder) kosong, verdict paling bagus hanya **Kuning — data belum lengkap**. CekDulu tidak pernah menebak data yang kosong.

## How Solana is used

- Semua pengecekan berjalan di atas **data onchain Solana**: token mint, pool DEX (Raydium/dll.), holder, dan otoritas token — semuanya dari jaringan Solana.
- **Cek isi dompet (read-only):** aplikasi memanggil RPC publik Solana `getTokenAccountsByOwner` (program Token **dan** Token-2022) untuk membaca akun token SPL sebuah alamat dompet, lalu menjalankan mesin risiko CekDulu pada tiap token. Tidak ada koneksi dompet, tidak ada tanda tangan, tidak ada transaksi.
- **Beli lewat Jupiter:** untuk token ber-verdict Hijau saja, tersedia deep link ke Jupiter Swap (`jup.ag/swap/SOL-<mint>`). Ini hanya tautan — tidak ada kode swap dan tidak ada penanganan uang di aplikasi.
- Integrasi yang direncanakan berikutnya: wallet scan otomatis setelah RPC publik stabil, dan Solana Action/Blink "Cek token ini" (butuh endpoint server).

## Screenshot

> Diambil 2 Des 2026 malam, lebar layar ponsel 375 px, data live.

| Beranda | Hijau | Kuning | Merah |
|---|---|---|---|
| ![Beranda dengan "Cara pakai" 3 langkah dan arti warna](screenshots/beranda-cara-pakai.png) | ![Cek token BONK — Hijau](screenshots/cek-bonk.png) | ![Cek token JUP — Kuning](screenshots/cek-jup.png) | ![Token pump.fun baru — Merah](screenshots/cek-token-baru-merah.png) |

## Pengujian

Diuji ulang 2 Des 2026 malam (WIB) dengan headless Chromium, lebar 375 px dan 1280 px, terhadap API live keyless:

| Kasus | Hasil |
|---|---|
| JUP (`JUPyiwr…DvCN`) | **KUNING** — mint/freeze dicabut, likuiditas aktif ±Rp64,7 miliar, terdaftar di CoinGecko, tapi top-10 holder 64,63% (> 50%); harga ±Rp4.449 |
| RAY (`4k3Dyj…X6R`) | **MERAH** — top-10 holder 82,82% (> 80%); harga ±Rp25.357 |
| BONK (`DezXAZ…PB263`) | **HIJAU** — mint/freeze dicabut, top-10 hanya 40,57%, terdaftar di CoinGecko; harga ±Rp0,04 |
| SOL (wrapped) | **KUNING** — sebelumnya salah MERAH karena memilih pool palsu "MONERO / SOL" dengan cadangan miliaran dolar; kini pool utama dipilih dari trader unik |
| Token pump.fun baru (BRAINROT, pool umur 22 menit) | **MERAH** — pool baru sekali, skor kesehatan GeckoTerminal 28/100, belum terdaftar di CoinGecko |
| Alamat salah ketik (`…DvC0`) | pesan jelas: alamat Solana tidak pernah memakai “0” |
| Alamat terpotong (40 karakter) | "tidak ditemukan sebagai token… mungkin alamat dompet / salah salin" |
| Nama tak dikenal ("xyzqqnotatoken") | "Tidak ada token Solana bernama …" |
| Nama ambigu ("bonk", "jup") | daftar pilihan; yang terdaftar di CoinGecko di atas, tiruan bertanda "Tidak terdaftar" |
| Cek dompet (data RPC tiruan) | 3 token dicek, "1 dari 3 token berisiko MERAH" |

**Cek ulang 6 Des 2026** (aplikasi live, API keyless): JUP **KUNING** (top-10 holder 64,67%), RAY **MERAH** (top-10 holder 82,98%), BONK **HIJAU** (top-10 holder 40,78%) — verdict sama dengan 2 Des; harga berubah mengikuti pasar.

Toggle ID/EN mengubah juga alasan verdict. Tidak ada scroll horizontal di 375 px.

## Yang baru sejak 1 Des 2026

Proyek ini adalah karya baru yang dimulai 2 Des 2026 untuk hackathon ini (aturan: "new work from 1 Dec"). Belum ada versi sebelumnya.

## Struktur

```
index.html   — struktur aplikasi (satu halaman)
styles.css   — tampilan mobile-first
app.js       — antrean+cache API, mesin risiko, harga IDR, grafik, watchlist, wallet scan, i18n
server/      — proxy Node opsional untuk mode ber-key (lihat di atas)
LICENSE      — MIT
```

## Lisensi

MIT — lihat [LICENSE](LICENSE).
