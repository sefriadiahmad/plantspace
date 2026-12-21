# PlantSpace

PlantSpace adalah aplikasi katalog marketplace simulasi untuk tanaman hias, pot, planter, dan perlengkapan berkebun (mini project DSF 56.0). Seluruh data produk, harga, stok, alamat, dan jam operasional bersifat simulasi untuk keperluan portofolio.

## Menjalankan Secara Lokal

### 1. Prasyarat
- Node.js (v20+ direkomendasikan) dan `npm`.

### 2. Instalasi dan Konfigurasi Environment
```bash
npm install
cp .env.example .env
```

Variabel environment publik di `.env` (semuanya terbuka di bundle frontend, jangan pernah menyimpan rahasia di `VITE_*`):
- `VITE_API_BASE_URL`: base URL REST API (default lokal `/api`, yang di-proxy oleh Vite ke `http://localhost:3000`).
- `VITE_WHATSAPP_NUMBER`: nomor WhatsApp toko publik dalam format internasional tanpa spasi/simbol (contoh `6281234567890`). Jika kosong, tombol aksi WhatsApp akan dinonaktifkan dengan pesan konfigurasi yang jelas.

### 3. Menjalankan API dan Frontend
Jalankan JSON Server (read-only) dan Vite dev server pada dua terminal:

```bash
# Terminal 1: JSON Server (port 3000)
npm run api

# Terminal 2: Vite frontend (port 5173)
npm run dev
```

### 4. Aset Gambar Produk
Aset foto produk ditempatkan di `public/images/` sesuai path pada `db.json` (format WebP/AVIF). Bila file gambar belum tersedia, komponen `ProductImage` menampilkan fallback visual yang jujur.

## Pengujian dan Kualitas Kode

```bash
npm run lint           # ESLint
npm test               # Vitest unit & component tests
npm run test:coverage  # Vitest dengan laporan coverage v8
npm run test:e2e       # Playwright E2E (menjalankan JSON Server + Vite otomatis)
npm run build          # Production build ke dist/
npm run preview        # Preview hasil build lokal
```

## Konfigurasi Produksi & Batasan Demo

- **Pemisahan Frontend & API**: Frontend dibangun sebagai SPA statis (`dist/`) dan dapat di-host di Vercel dengan konfigurasi rewrite pada `vercel.json`. API `db.json` harus dijalankan pada layanan yang mendukung proses Node (`json-server` read-only), **bukan** diasumsikan berjalan di dalam fungsi statis Vercel.
- **URL API Publik & CORS**: Pada environment produksi/preview Vercel, atur `VITE_API_BASE_URL=https://<public-api-host>` (tanpa trailing slash dan tidak memakai `localhost`), serta konfigurasikan **CORS** pada host API agar mengizinkan origin preview dan production Vercel.
- **Batasan Demo**: Aplikasi hanya melakukan permintaan `GET` ke API. Keranjang disimpan di `localStorage` browser (`plantspace-cart`) dan divalidasi ulang terhadap katalog API sebelum checkout WhatsApp.
