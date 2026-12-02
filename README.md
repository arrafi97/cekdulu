# CekDulu — Cek dulu sebelum beli

![CekDulu](https://img.shields.io/badge/CekDulu-cek%20dulu%20sebelum%20beli-0f766e)
![Data by CoinGecko API](https://img.shields.io/badge/data-CoinGecko%20API-4A9B4D)

**CekDulu** adalah teman cek token Solana untuk pemula Indonesia. Tempel alamat token (atau cari berdasarkan nama), dan dalam satu layar kamu mendapat verdict **Hijau / Kuning / Merah** dengan 3–6 alasan berbahasa Indonesia yang mudah dipahami, harga dalam **Rupiah**, dan jawaban atas pertanyaan "Rp100.000 dapat berapa token?".

> **CekDulu memberi sinyal risiko, bukan saran keuangan.** Verdict dihitung dari data onchain yang tersedia saat dicek dan bisa berubah kapan saja.

**Live demo:** https://arrafi97.github.io/cekdulu/ (aktifkan GitHub Pages di repo ini — lihat "Menjalankan" di bawah)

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

Mode keyless cocok untuk demo, tetapi CoinGecko menyarankan API key untuk penggunaan produksi. Proxy kecil di `server/` meneruskan panggilan dengan key dari `.env` (tidak pernah di-commit):

```bash
cd server
cp .env.example .env   # isi COINGECKO_API_KEY dengan key kamu
npm install
npm start              # proxy di http://localhost:3000
```

Lalu buka aplikasi dengan `?api=http://localhost:3000` — semua panggilan CoinGecko/GeckoTerminal dialihkan lewat proxy.

## How CoinGecko API is used

Data by CoinGecko API — atribusi "Data by CoinGecko API" tampil di setiap kartu data dan di footer.

| Endpoint | Dipakai untuk |
|---|---|
| `GET api.geckoterminal.com/api/v2/networks/solana/tokens/{address}/info` | mint/freeze authority, honeypot, holder count + distribusi top-10, developer holding %, GT Score, nama/simbol, CoinGecko coin id |
| `GET api.geckoterminal.com/api/v2/networks/solana/tokens/{address}/pools` | likuiditas (reserve_in_usd), umur pool, volume & transaksi jual/beli 24 jam, harga USD |
| `GET api.geckoterminal.com/api/v2/networks/solana/pools/{pool}/ohlcv/day?aggregate=1&limit=7` | grafik mini harga 7 hari |
| `GET api.geckoterminal.com/api/v2/search?query=` | pencarian token berdasarkan nama/ticker |
| `GET api.coingecko.com/api/v3/simple/price?ids=tether&vs_currencies=idr,usd` | kurs USD→IDR |
| `GET api.coingecko.com/api/v3/simple/price?ids={coin}&vs_currencies=idr,usd&include_24hr_change=true` | harga IDR + perubahan 24 jam (jika token terdaftar di CoinGecko) |

**Batas keyless & mitigasi:** endpoint keyless CoinGecko dibatasi ~5 panggilan/menit per IP. CekDulu memakai cache browser 60 detik (sessionStorage) dan antrean permintaan (panggilan CoinGecko dijeda 12 detik, GeckoTerminal 1 detik) dengan pesan "tunggu sebentar" yang terlihat. Satu pengecekan token memakai 2–3 panggilan. Mode server (di atas) adalah jalur produksi dengan key.

## How Solana is used

- Semua pengecekan berjalan di atas **data onchain Solana**: token mint, pool DEX (Raydium/dll.), holder, dan otoritas token — semuanya dari jaringan Solana.
- **Cek isi dompet (read-only):** aplikasi memanggil RPC publik Solana `getTokenAccountsByOwner` (program Token) untuk membaca akun token SPL sebuah alamat dompet, lalu menjalankan mesin risiko CekDulu pada tiap token. Tidak ada koneksi dompet, tidak ada tanda tangan, tidak ada transaksi.
- **Beli lewat Jupiter:** untuk token berv verdict Hijau saja, tersedia deep link ke Jupiter Swap (`jup.ag/swap/SOL-<mint>`). Ini hanya tautan — tidak ada kode swap dan tidak ada penanganan uang di aplikasi.
- Integrasi yang direncanakan berikutnya: wallet scan otomatis setelah RPC publik stabil, dan Solana Action/Blink "Cek token ini" (butuh endpoint server).

## Screenshot

> Screenshot diambil 2 Des 2026 saat pengujian lokal (JUP, RAY, BONK).

- `../hidden_files/long-tail/screenshots/` — lihat folder screenshot di repo kerja (tidak di-commit ke repo publik ini; screenshot final ada di bawah).

![Cek token JUP — verdict Hijau](screenshots/cek-jup.png)
![Cek token RAY — verdict](screenshots/cek-ray.png)
![Cek token BONK — verdict](screenshots/cek-bonk.png)
![Daftar Pantau & Belajar](screenshots/pantau-belajar.png)

## Pengujian

Diuji 2 Des 2026 dengan headless Chromium terhadap API live (via mode server lokal):

| Token | Hasil |
|---|---|
| JUP (`JUPyiwr…DvCN`) | **KUNING** — mint/freeze dicabut, likuiditas Rp30,6 M, pool 33 bln, tapi top-10 holder 64,62% (> 50%); harga Rp4.485, Rp100.000 ≈ 22,29 JUP |
| RAY (`4k3Dyj…X6R`) | **MERAH** — top-10 holder 82,81% (> 80%); harga Rp25.599, Rp100.000 ≈ 3,91 RAY |
| BONK (`DezXAZ…PB263`) | **HIJAU** — mint/freeze dicabut, likuiditas Rp4,05 M, top-10 hanya 40,57%; harga Rp0,04006, Rp100.000 ≈ 2.496.562 BONK; tombol "Beli lewat Jupiter" muncul |

Toggle ID/EN terverifikasi (hero, verdict, dan judul kartu berubah ke Inggris). Kasus uji lain: alamat salah → pesan "Token tidak ditemukan"; token baru/pool kecil → Merah dengan alasan likuiditas & umur pool; field kosong (mis. status honeypot "unknown" di GeckoTerminal) → "data tidak tersedia", tidak pernah mengarang angka.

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
