# Product Requirements Document (PRD)

## PlantSpace — Marketplace Tanaman Hias, Pot, dan Perlengkapan Berkebun

| Informasi | Detail |
|---|---|
| Nama produk | PlantSpace |
| Jenis produk | Website katalog marketplace untuk satu toko/UMKM fiktif |
| Dokumen | Product Requirements Document (PRD) |
| Versi | 1.0 |
| Status | Draft spesifikasi untuk pengembangan mini project |
| Tujuan utama | Memenuhi mini project Digital Skill Fair (DSF) 56.0 dan menjadi portofolio profesional, sekaligus fondasi awal pengembangan bisnis digital |
| Platform | Website responsif (desktop, tablet, dan mobile) |
| Bahasa antarmuka | Bahasa Indonesia |

---

## 1. Ringkasan Produk

PlantSpace adalah website katalog marketplace yang menyediakan tanaman hias, pot dan planter, serta perlengkapan berkebun dari satu toko/UMKM fiktif. Website ditujukan bagi masyarakat umum, termasuk orang yang baru mulai merawat tanaman maupun penghobi tanaman.

PlantSpace membantu pengunjung menemukan produk melalui katalog yang terstruktur, pencarian, filter, pengurutan, dan halaman detail produk. Pengunjung dapat menambahkan beberapa produk ke keranjang lalu menyusun pesan pemesanan melalui WhatsApp. Pengunjung juga dapat membeli satu produk secara langsung melalui tombol **Beli Langsung** yang membuka WhatsApp dengan informasi produk yang dipilih.

Data katalog diambil dari REST API yang disediakan secara lokal menggunakan JSON Server. Website memiliki tampilan untuk kondisi loading, error, dan hasil kosong. Versi mini project berfokus pada pengalaman pelanggan; tidak mencakup autentikasi, dashboard admin, pembayaran online, atau pengelolaan pesanan di dalam website.

> **Penegasan ruang lingkup:** Istilah "marketplace" pada versi ini merujuk pada pengalaman katalog untuk beberapa jenis produk dalam satu toko. PlantSpace belum menjadi marketplace multi-vendor yang mengelola banyak penjual secara terpisah.

## 2. Latar Belakang dan Problem Statement

### 2.1 Latar belakang

UMKM tanaman dan perlengkapan berkebun dapat memasarkan produk melalui pesan instan atau media sosial. Namun, ketika informasi produk tersebar di banyak unggahan atau percakapan, calon pelanggan perlu bertanya satu per satu mengenai jenis produk, harga, ukuran, karakteristik, dan ketersediaan stok.

PlantSpace mengonsolidasikan informasi tersebut ke dalam satu katalog digital yang bisa dijelajahi secara mandiri. Pengunjung dapat memahami produk sebelum menghubungi toko, sehingga proses pencarian lebih terarah dan pertanyaan berulang kepada admin dapat dikurangi.

### 2.2 Masalah yang ingin diselesaikan

1. Pengunjung kesulitan menemukan produk karena katalog tidak tersusun berdasarkan kategori dan jenis.
2. Informasi produk seperti harga, ukuran, kebutuhan cahaya, frekuensi penyiraman, dan stok tidak tersedia dalam satu tampilan yang konsisten.
3. Pengunjung perlu bertanya kepada admin untuk membandingkan produk atau mencari produk sesuai kebutuhan.
4. Pemesanan beberapa produk melalui WhatsApp berpotensi merepotkan apabila nama produk dan jumlahnya harus diketik ulang.
5. Produk yang stoknya habis tetap dapat menarik minat pengunjung, tetapi pengunjung perlu cara untuk menanyakan ketersediaannya.

### 2.3 Pernyataan solusi

Menyediakan katalog berbasis REST API dengan pencarian, filter, pengurutan, detail produk, keranjang, dan alur pemesanan WhatsApp. Informasi stok ditampilkan secara transparan. Produk yang stoknya habis tetap dapat dilihat dan memiliki jalur untuk menanyakan ketersediaan kepada toko.

## 3. Tujuan Produk

### 3.1 Tujuan utama

- Memudahkan masyarakat menemukan tanaman, pot, dan perlengkapan berkebun berdasarkan kategori serta kebutuhan.
- Menyediakan informasi produk yang konsisten dan mudah dipahami.
- Mengurangi kebutuhan pelanggan untuk menanyakan informasi dasar produk secara manual.
- Mempermudah pelanggan mengirim permintaan pemesanan satu atau beberapa produk melalui WhatsApp.
- Mempraktikkan integrasi REST API serta penanganan loading, error, dan empty state.
- Menghasilkan proyek yang dapat didemonstrasikan dan dipublikasikan sebagai portofolio profesional.

### 3.2 Indikator keberhasilan

| ID | Indikator | Kriteria keberhasilan |
|---|---|---|
| KPI-01 | Pemuatan katalog | Produk berhasil ditampilkan dari endpoint REST API ketika API tersedia. |
| KPI-02 | Penanganan kondisi API | Loading, error, dan empty state memiliki tampilan serta pesan yang sesuai. |
| KPI-03 | Penemuan produk | Pengunjung dapat mencari berdasarkan nama, menggunakan filter, dan mengurutkan hasil. |
| KPI-04 | Detail produk | Informasi utama dan informasi perawatan yang relevan dapat dilihat pada halaman detail. |
| KPI-05 | Pemesanan langsung | Tombol Beli Langsung membuka WhatsApp dengan nama produk, jumlah, dan informasi harga yang relevan. |
| KPI-06 | Pemesanan dari keranjang | Keranjang dapat menampung beberapa produk dan menghasilkan satu pesan WhatsApp berisi ringkasan pesanan. |
| KPI-07 | Aturan stok | Produk stok habis tetap terlihat dan menyediakan opsi untuk menanyakan ketersediaan melalui WhatsApp. |
| KPI-08 | Responsivitas | Alur utama dapat digunakan pada desktop dan layar mobile. |
| KPI-09 | Demonstrasi portofolio | Proyek dapat didemonstrasikan melalui video/screenshot dan diakses melalui tautan deployment. |

## 4. Target Pengguna

### 4.1 Target utama

Masyarakat umum, termasuk pemula dan penghobi tanaman, yang ingin mencari tanaman hias atau membeli perlengkapan berkebun.

### 4.2 Persona pengguna

**Persona A — Pemula merawat tanaman**

- Tujuan: menemukan tanaman yang mudah dirawat dan cocok dengan kondisi ruangannya.
- Kebutuhan informasi: tingkat kesulitan perawatan, kebutuhan cahaya, frekuensi penyiraman, ukuran, dan harga.
- Hambatan: belum memahami jenis tanaman dan tidak ingin bertanya kepada admin untuk setiap produk.

**Persona B — Penghobi tanaman**

- Tujuan: mencari jenis tanaman tertentu, membandingkan pilihan, dan menemukan perlengkapan pendukung.
- Kebutuhan informasi: kategori, jenis, harga, ukuran, ketersediaan, serta detail karakteristik produk.
- Hambatan: katalog yang tidak memiliki filter membuat pencarian produk tertentu memakan waktu.

**Persona C — Pembeli perlengkapan berkebun**

- Tujuan: membeli pot, planter, media tanam, pupuk, atau alat berkebun.
- Kebutuhan informasi: bahan/jenis produk, ukuran, kegunaan, harga, dan stok.
- Hambatan: produk pendukung bercampur dengan daftar tanaman dan sulit ditemukan.

## 5. Ruang Lingkup Produk

### 5.1 Termasuk dalam cakupan (In Scope)

1. Website customer-facing yang responsif.
2. Beranda yang memperkenalkan toko, kategori, dan produk pilihan.
3. Halaman katalog seluruh produk.
4. Halaman detail produk.
5. Kategori dan jenis produk.
6. Pencarian berdasarkan nama produk.
7. Filter kategori, jenis, rentang harga, tingkat perawatan, penempatan/cahaya, dan ketersediaan.
8. Pengurutan harga termurah dan termahal.
9. Keranjang untuk menyimpan beberapa produk.
10. Tombol Beli Langsung untuk menghubungi toko melalui WhatsApp.
11. Checkout keranjang melalui WhatsApp.
12. Tombol WhatsApp untuk menanyakan ketersediaan produk yang stoknya habis.
13. Data katalog melalui REST API lokal JSON Server.
14. Tampilan loading, error, dan hasil kosong.
15. Halaman informasi toko.
16. Deployment website untuk kebutuhan portofolio, dengan mempertimbangkan ketersediaan endpoint API.

### 5.2 Tidak termasuk dalam cakupan (Out of Scope)

- Registrasi, login, dan akun pelanggan.
- Dashboard admin dan fitur CRUD produk melalui antarmuka admin.
- Akun penjual atau pengelolaan banyak vendor.
- Pembayaran online/payment gateway.
- Penyimpanan transaksi dan status pesanan di dalam website.
- Perhitungan ongkos kirim otomatis dan integrasi kurir.
- Pelacakan pengiriman.
- Sistem ulasan dan rating pelanggan.
- Program loyalitas, kupon, dan diskon bertingkat.
- Aplikasi mobile native.

Fitur di luar cakupan dapat dipertimbangkan pada pengembangan lanjutan setelah versi mini project selesai.

## 6. Kategori dan Struktur Produk

### 6.1 Kategori utama dan jenis produk

| Kategori utama | Jenis/subkategori |
|---|---|
| Tanaman | Tanaman indoor; tanaman outdoor; sukulen dan kaktus; tanaman berbunga; tanaman herbal dan obat |
| Pot & Planter | Pot; planter |
| Perlengkapan Berkebun | Media tanam; pupuk; alat/perlengkapan berkebun |

Kategori utama digunakan untuk pengelompokan besar. Jenis/subkategori digunakan untuk mempersempit pilihan di dalam kategori.

### 6.2 Informasi produk

Setiap produk menampilkan informasi berikut sesuai relevansinya:

| Informasi | Keterangan |
|---|---|
| ID produk | Identitas unik produk dari API. |
| Nama produk | Nama yang mudah dikenali pelanggan. |
| Slug | Identitas ramah URL untuk halaman detail (bila digunakan). |
| Foto produk | Satu atau lebih foto produk. |
| Harga | Harga dalam Rupiah (IDR). |
| Kategori | Tanaman, Pot & Planter, atau Perlengkapan Berkebun. |
| Jenis | Subkategori produk yang lebih spesifik. |
| Deskripsi | Penjelasan fungsi, karakteristik, atau kegunaan produk. |
| Status stok | Tersedia atau Stok Habis. |
| Jumlah stok | Jumlah unit yang tersedia, bila ditampilkan kepada pengguna. |
| Tingkat kesulitan perawatan | Mudah, Sedang, atau Sulit; khusus tanaman. |
| Kebutuhan cahaya matahari | Deskripsi kebutuhan cahaya; khusus tanaman. |
| Frekuensi penyiraman | Panduan penyiraman; khusus tanaman. |
| Penempatan | Indoor, Semi-outdoor, atau Outdoor; khusus tanaman bila relevan. |
| Ukuran | Ukuran produk/tanaman, dengan satuan yang jelas. |
| Bahan | Bahan produk; terutama untuk pot dan planter bila relevan. |

Informasi perawatan hanya ditampilkan untuk produk tanaman. Informasi bahan ditampilkan jika relevan untuk pot, planter, atau perlengkapan. UI tidak boleh menampilkan label kosong atau data yang tidak sesuai dengan jenis produk.

## 7. Struktur Halaman dan Navigasi

### 7.1 Sitemap

```text
PlantSpace
├── Beranda (/)
├── Katalog (/catalog)
│   ├── Filter dan pencarian
│   └── Detail Produk (/product/:id atau /product/:slug)
├── Keranjang (/cart) atau Cart Drawer
└── Tentang Toko (/about)
```

Keranjang wajib tersedia karena mendukung pemesanan beberapa produk. Implementasinya dapat berupa halaman khusus atau drawer/panel yang mudah diakses dari navigasi.

### 7.2 Beranda

Tujuan: memperkenalkan PlantSpace dan mengarahkan pengunjung ke katalog.

Komponen utama:

- Header berisi logo/nama PlantSpace dan navigasi.
- Hero section dengan pesan utama dan tombol Jelajahi Katalog.
- Ringkasan kategori utama.
- Bagian produk pilihan atau produk populer yang datanya berasal dari API.
- Bagian nilai toko, misalnya pilihan produk dan informasi untuk pemula.
- Call-to-action menuju katalog atau WhatsApp toko.
- Footer berisi navigasi, kontak, dan informasi toko.

### 7.3 Katalog

Tujuan: membantu pengunjung menemukan produk secara efisien.

Komponen utama:

- Judul dan deskripsi katalog.
- Kolom pencarian.
- Filter kategori utama dan jenis/subkategori.
- Filter rentang harga.
- Filter tingkat kesulitan perawatan.
- Filter penempatan/kebutuhan lingkungan (Indoor, Semi-outdoor, Outdoor).
- Filter ketersediaan stok.
- Pengurutan harga termurah dan termahal.
- Jumlah hasil yang ditemukan.
- Grid/list kartu produk.
- Kontrol untuk menghapus filter atau mengembalikan filter ke kondisi awal.
- Loading, error, dan empty state.

### 7.4 Detail Produk

Tujuan: memberikan informasi cukup sebelum pelanggan memutuskan menghubungi toko.

Komponen utama:

- Galeri foto produk.
- Nama dan harga produk.
- Kategori dan jenis produk.
- Status ketersediaan.
- Deskripsi.
- Ukuran.
- Detail perawatan untuk tanaman: tingkat kesulitan, kebutuhan cahaya, frekuensi penyiraman, dan penempatan.
- Informasi bahan untuk pot/planter atau perlengkapan bila tersedia.
- Pemilih kuantitas, jika produk tersedia.
- Tombol Tambah ke Keranjang.
- Tombol Beli Langsung.
- Untuk stok habis: tombol Tanyakan Ketersediaan.
- Bagian produk terkait (opsional, bila data dan waktu pengembangan memungkinkan).

### 7.5 Keranjang

Tujuan: meninjau beberapa produk sebelum mengirim permintaan pemesanan.

Komponen utama:

- Daftar item yang ditambahkan.
- Foto, nama, harga satuan, dan kuantitas setiap item.
- Kontrol menambah/mengurangi kuantitas dan menghapus item.
- Subtotal per item dan estimasi total.
- Tombol Lanjutkan Belanja.
- Tombol Checkout via WhatsApp.
- Empty state ketika keranjang belum berisi produk.

Tidak ada pembayaran atau konfirmasi transaksi di website. WhatsApp digunakan untuk melanjutkan komunikasi dan konfirmasi pesanan dengan toko.

### 7.6 Tentang Toko

Tujuan: memberikan konteks dan informasi kontak toko.

Konten:

- Profil singkat toko PlantSpace.
- Penjelasan jenis produk yang tersedia.
- Jam operasional (data contoh dapat digunakan untuk proyek).
- Nomor WhatsApp toko.
- Alamat/lokasi toko, bila ditetapkan untuk skenario fiktif.
- Tautan media sosial, bila tersedia.

Semua informasi toko yang masih berupa data contoh harus ditandai sebagai konten simulasi selama pengembangan dan tidak boleh memberikan kesan sebagai alamat atau kontak bisnis nyata.

## 8. Alur Pengguna (User Flow)

### 8.1 Menemukan produk

```text
Pengunjung membuka PlantSpace
        ↓
Masuk ke Beranda atau Katalog
        ↓
Melakukan pencarian / memilih filter / mengurutkan produk
        ↓
Melihat hasil katalog
        ↓
Memilih salah satu produk
        ↓
Membuka Detail Produk
```

### 8.2 Pemesanan beberapa produk melalui keranjang

```text
Pengunjung membuka katalog
        ↓
Memilih produk yang tersedia
        ↓
Menentukan kuantitas
        ↓
Menekan Tambah ke Keranjang
        ↓
Mengulangi untuk produk lain
        ↓
Membuka Keranjang
        ↓
Memeriksa item, kuantitas, dan estimasi total
        ↓
Menekan Checkout via WhatsApp
        ↓
WhatsApp terbuka dengan ringkasan pesanan otomatis
        ↓
Pengunjung mengirim pesan dan melanjutkan konfirmasi dengan toko
```

### 8.3 Pembelian langsung satu produk

```text
Pengunjung membuka Detail Produk
        ↓
Memilih kuantitas produk yang tersedia
        ↓
Menekan Beli Langsung
        ↓
WhatsApp terbuka dengan detail produk otomatis
        ↓
Pengunjung mengirim pesan dan melanjutkan konfirmasi dengan toko
```

### 8.4 Menanyakan produk yang stoknya habis

```text
Pengunjung membuka produk berstatus Stok Habis
        ↓
Melihat informasi stok
        ↓
Menekan Tanyakan Ketersediaan
        ↓
WhatsApp terbuka dengan nama produk otomatis
        ↓
Pengunjung mengirim pertanyaan kepada toko
```

## 9. Kebutuhan Fungsional (Functional Requirements)

Prioritas menggunakan skala berikut:

- **P0 — Must Have:** wajib tersedia agar mini project memenuhi tujuan dan kriteria utama.
- **P1 — Should Have:** sangat dianjurkan untuk pengalaman pengguna yang baik.
- **P2 — Could Have:** tambahan bila waktu memungkinkan.

### 9.1 Data dan katalog

| ID | Prioritas | Kebutuhan | Kriteria penerimaan |
|---|---|---|---|
| FR-01 | P0 | Website mengambil daftar produk dari REST API. | Data produk ditampilkan berdasarkan respons API, bukan hanya daftar produk yang ditulis permanen di komponen UI. |
| FR-02 | P0 | Website menampilkan loading state saat data katalog sedang dimuat. | Indikator loading terlihat sebelum respons API diterima. |
| FR-03 | P0 | Website menangani kegagalan API. | Pesan error yang mudah dipahami ditampilkan dan tersedia tombol Coba Lagi. |
| FR-04 | P0 | Website menangani hasil katalog kosong. | Empty state ditampilkan bila API mengembalikan daftar kosong atau hasil filter tidak menemukan produk. |
| FR-05 | P0 | Pengunjung dapat melihat kartu produk. | Kartu menampilkan minimal foto, nama, harga, jenis/kategori, dan status stok. |
| FR-06 | P0 | Pengunjung dapat membuka detail produk. | Detail produk memuat data berdasarkan ID/slug produk yang dipilih. |
| FR-07 | P1 | Beranda menampilkan kategori dan produk pilihan. | Konten produk pilihan berasal dari data API atau ditentukan dengan atribut produk pada data API. |

### 9.2 Pencarian, filter, dan pengurutan

| ID | Prioritas | Kebutuhan | Kriteria penerimaan |
|---|---|---|---|
| FR-08 | P0 | Pencarian berdasarkan nama produk. | Daftar hasil berubah sesuai kata kunci; pencarian tidak membedakan huruf besar/kecil. |
| FR-09 | P0 | Filter berdasarkan kategori utama. | Pengunjung dapat memilih Tanaman, Pot & Planter, atau Perlengkapan Berkebun. |
| FR-10 | P0 | Filter berdasarkan jenis/subkategori. | Pilihan jenis menyesuaikan kategori utama yang dipilih. |
| FR-11 | P0 | Filter rentang harga. | Hasil hanya menampilkan produk dalam rentang harga yang ditetapkan. |
| FR-12 | P1 | Filter tingkat kesulitan perawatan. | Pengunjung dapat memilih Mudah, Sedang, atau Sulit untuk produk tanaman. |
| FR-13 | P1 | Filter penempatan/kebutuhan lingkungan. | Pengunjung dapat memilih Indoor, Semi-outdoor, atau Outdoor untuk tanaman yang memiliki data tersebut. |
| FR-14 | P0 | Filter ketersediaan stok. | Pengunjung dapat menampilkan produk Tersedia dan/atau Stok Habis. |
| FR-15 | P0 | Pengurutan harga. | Pengunjung dapat mengurutkan dari termurah ke termahal dan sebaliknya. |
| FR-16 | P1 | Filter dapat dihapus atau di-reset. | Tombol Reset Filter mengembalikan filter dan pengurutan ke kondisi awal. |
| FR-17 | P1 | Filter dapat digabungkan. | Kata kunci, kategori, jenis, harga, dan stok dapat digunakan bersamaan tanpa menghasilkan perilaku yang tidak konsisten. |

### 9.3 Detail produk dan ketersediaan

| ID | Prioritas | Kebutuhan | Kriteria penerimaan |
|---|---|---|---|
| FR-18 | P0 | Detail produk menampilkan seluruh atribut yang relevan. | Atribut tanaman dan atribut produk non-tanaman ditampilkan sesuai jenis produk. |
| FR-19 | P0 | Status stok ditampilkan secara jelas. | Produk tersedia diberi label Tersedia; produk tanpa stok diberi label Stok Habis. |
| FR-20 | P0 | Produk stok habis tetap tampil di katalog dan detail. | Produk tidak dihapus atau disembunyikan hanya karena stoknya nol. |
| FR-21 | P0 | Produk stok habis dapat ditanyakan melalui WhatsApp. | Tombol Tanyakan Ketersediaan membuka WhatsApp dengan nama produk yang benar. |

### 9.4 Keranjang dan WhatsApp

| ID | Prioritas | Kebutuhan | Kriteria penerimaan |
|---|---|---|---|
| FR-22 | P0 | Pengunjung dapat menambahkan produk tersedia ke keranjang. | Produk dapat dimasukkan ke keranjang dan jumlah item keranjang diperbarui. |
| FR-23 | P0 | Pengunjung dapat mengubah kuantitas item. | Kuantitas tidak dapat kurang dari satu dan tidak dapat melebihi stok yang tersedia. |
| FR-24 | P0 | Pengunjung dapat menghapus item dari keranjang. | Item yang dihapus tidak lagi muncul dan subtotal/total diperbarui. |
| FR-25 | P1 | Keranjang tetap tersedia setelah halaman dimuat ulang. | Isi keranjang disimpan secara lokal di browser, misalnya menggunakan localStorage. |
| FR-26 | P0 | Keranjang menghitung subtotal dan estimasi total. | Subtotal = harga satuan × kuantitas; total merupakan penjumlahan subtotal item. |
| FR-27 | P0 | Checkout keranjang membuka WhatsApp. | Pesan otomatis memuat nama setiap produk, kuantitas, harga satuan, subtotal item, dan estimasi total. |
| FR-28 | P0 | Beli Langsung membuka WhatsApp. | Pesan otomatis memuat nama produk, kuantitas, dan harga produk yang dipilih. |
| FR-29 | P0 | Tautan WhatsApp menggunakan nomor toko yang dikonfigurasi. | Nomor tujuan dan teks pesan berasal dari konfigurasi, bukan ditulis berulang di banyak komponen. |
| FR-30 | P0 | Pesan WhatsApp dikodekan dengan aman untuk URL. | Spasi, baris baru, simbol, dan karakter khusus pada pesan tidak merusak tautan. |
| FR-31 | P0 | Produk stok habis tidak dapat ditambahkan untuk pemesanan normal. | Tombol Tambah ke Keranjang/Beli Langsung dinonaktifkan atau diganti dengan Tanyakan Ketersediaan. |
| FR-32 | P1 | Perubahan stok diperiksa sebelum checkout. | Jika data produk yang tersimpan di keranjang tidak lagi tersedia atau stok berkurang, pelanggan diberi peringatan dan diminta meninjau keranjang. |

### 9.5 Informasi toko dan pengalaman antarmuka

| ID | Prioritas | Kebutuhan | Kriteria penerimaan |
|---|---|---|---|
| FR-33 | P1 | Pengunjung dapat membuka informasi toko. | Halaman Tentang Toko menampilkan deskripsi dan informasi kontak yang dikonfigurasi. |
| FR-34 | P0 | Navigasi utama berfungsi. | Tautan Beranda, Katalog, Keranjang, dan Tentang Toko mengarah ke halaman/komponen yang benar. |
| FR-35 | P1 | Antarmuka responsif. | Pengunjung dapat menjalankan alur katalog dan WhatsApp pada ukuran mobile tanpa konten utama terpotong. |
| FR-36 | P1 | Animasi tidak menghalangi penggunaan website. | Konten dan interaksi utama tetap berfungsi ketika animasi tidak berjalan atau preferensi reduced motion aktif. |

## 10. Aturan Bisnis (Business Rules)

| ID | Aturan | Perilaku sistem |
|---|---|---|
| BR-01 | Harga menggunakan Rupiah. | Harga ditampilkan dengan format lokal Indonesia, misalnya `Rp150.000`. Nilai API disimpan sebagai angka, bukan string berformat. |
| BR-02 | Produk stok habis tetap terlihat. | Produk tetap muncul pada katalog dan detail dengan label Stok Habis. |
| BR-03 | Produk stok habis tidak dapat dipesan secara normal. | Tombol pemesanan diganti dengan Tanyakan Ketersediaan yang menuju WhatsApp. |
| BR-04 | Stok membatasi kuantitas. | Kuantitas dalam keranjang tidak boleh melebihi stok yang tercatat pada data produk. |
| BR-05 | Keranjang hanya berisi produk yang dapat dipesan. | Produk stok habis tidak dapat ditambahkan; bila stok berubah setelah item ditambahkan, sistem menampilkan peringatan saat validasi. |
| BR-06 | WhatsApp adalah saluran konfirmasi pesanan. | Website hanya menyiapkan pesan. Pesanan belum dianggap terkonfirmasi sampai toko dan pelanggan berkomunikasi melalui WhatsApp. |
| BR-07 | Estimasi total bukan tagihan final. | Ongkos kirim, ketersediaan akhir, dan metode pembayaran dikonfirmasi langsung dengan toko. |
| BR-08 | Satu toko pada versi awal. | Semua produk menggunakan satu nomor WhatsApp dan satu identitas toko. |
| BR-09 | Atribut harus relevan dengan produk. | Atribut perawatan hanya berlaku bagi tanaman; atribut bahan ditampilkan sesuai relevansi produk. |
| BR-10 | Data katalog bersumber dari API. | Komponen UI mengonsumsi data REST API; data simulasi dikelola di sumber data JSON Server. |

### 10.1 Keputusan bisnis utama

**Produk yang stoknya habis tetap ditampilkan dan pengunjung dapat menanyakan ketersediaannya melalui WhatsApp.**

Alasan:

1. Produk yang sedang kosong masih dapat menjadi referensi bagi calon pelanggan.
2. Pengunjung tetap dapat mengetahui bahwa toko pernah/masih menawarkan produk tersebut.
3. Toko dapat mengukur minat terhadap produk yang perlu diisi ulang atau dipesan kembali.
4. Informasi stok yang transparan mengurangi risiko pelanggan mengira produk tersedia.

Keputusan ini berarti produk stok habis tidak boleh disembunyikan dari katalog secara otomatis. Tombol pemesanan normal diganti dengan tombol pertanyaan ketersediaan.

## 11. Spesifikasi REST API dan Data

### 11.1 Teknologi API

- Sumber data pengembangan: JSON Server.
- Format pertukaran data: JSON.
- Operasi yang dibutuhkan website pelanggan: read-only (`GET`).
- File data awal: `db.json`.
- Base URL lokal yang disarankan: `http://localhost:3000`.

Website tidak membutuhkan endpoint untuk membuat pesanan karena proses pemesanan diteruskan ke WhatsApp.

### 11.2 Endpoint minimum

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/products` | Mengambil seluruh produk untuk katalog. |
| GET | `/products/:id` | Mengambil satu produk berdasarkan ID untuk halaman detail. |

Filter dan pencarian dapat dilakukan pada sisi frontend setelah data katalog berhasil diambil. Pendekatan ini cukup untuk dataset mini project. Jika jumlah data bertambah, filtering dapat dipindahkan ke query API pada tahap pengembangan berikutnya.

### 11.3 Kontrak data produk

Contoh objek produk tanaman:

```json
{
  "id": "plant-001",
  "name": "Monstera Deliciosa",
  "slug": "monstera-deliciosa",
  "category": "Tanaman",
  "type": "Tanaman Indoor",
  "description": "Tanaman hias daun dengan bentuk daun khas dan cocok untuk area terang tidak terkena matahari langsung.",
  "price": 185000,
  "images": [
    "/images/monstera-deliciosa-1.webp",
    "/images/monstera-deliciosa-2.webp"
  ],
  "stock": 8,
  "stockStatus": "in_stock",
  "size": "Tinggi sekitar 30–40 cm",
  "care": {
    "difficulty": "Mudah",
    "lightRequirement": "Cahaya terang tidak langsung",
    "wateringFrequency": "Siram ketika lapisan atas media mulai kering",
    "placement": "Indoor"
  },
  "attributes": {
    "potMaterial": null
  },
  "isFeatured": true
}
```

Contoh objek produk pot:

```json
{
  "id": "pot-001",
  "name": "Pot Minimalis Terracotta",
  "slug": "pot-minimalis-terracotta",
  "category": "Pot & Planter",
  "type": "Pot",
  "description": "Pot terracotta untuk tanaman indoor maupun outdoor.",
  "price": 45000,
  "images": ["/images/pot-terracotta-1.webp"],
  "stock": 15,
  "stockStatus": "in_stock",
  "size": "Diameter 18 cm",
  "care": null,
  "attributes": {
    "material": "Terracotta"
  },
  "isFeatured": false
}
```

### 11.4 Definisi field

| Field | Tipe | Wajib | Keterangan |
|---|---|---|---|
| `id` | string | Ya | ID unik. |
| `name` | string | Ya | Nama produk. |
| `slug` | string | Dianjurkan | Identitas produk untuk URL. |
| `category` | string | Ya | Kategori utama. |
| `type` | string | Ya | Jenis/subkategori. |
| `description` | string | Ya | Deskripsi produk. |
| `price` | number | Ya | Harga dalam Rupiah tanpa pemisah ribuan. |
| `images` | string[] | Ya | Daftar path/URL foto. Minimal satu gambar. |
| `stock` | number | Ya | Jumlah stok, bilangan bulat nol atau lebih. |
| `stockStatus` | string | Ya | `in_stock` atau `out_of_stock`, konsisten dengan nilai stok. |
| `size` | string | Dianjurkan | Ukuran produk/tanaman. |
| `care` | object/null | Kondisional | Detail perawatan untuk produk tanaman. |
| `attributes` | object | Dianjurkan | Atribut khusus seperti bahan. |
| `isFeatured` | boolean | Dianjurkan | Penanda produk pilihan di beranda. |

**Konsistensi stok:** `stockStatus` harus bernilai `out_of_stock` ketika `stock` sama dengan 0 dan `in_stock` ketika `stock` lebih besar dari 0. Frontend juga harus memiliki pemeriksaan defensif berdasarkan nilai `stock` agar label stok tidak keliru bila data simulasi tidak konsisten.

### 11.5 Contoh struktur `db.json`

```json
{
  "products": [
    {
      "id": "plant-001",
      "name": "Monstera Deliciosa",
      "slug": "monstera-deliciosa",
      "category": "Tanaman",
      "type": "Tanaman Indoor",
      "description": "Tanaman hias daun untuk area dengan cahaya terang tidak langsung.",
      "price": 185000,
      "images": ["/images/monstera-deliciosa-1.webp"],
      "stock": 8,
      "stockStatus": "in_stock",
      "size": "Tinggi sekitar 30–40 cm",
      "care": {
        "difficulty": "Mudah",
        "lightRequirement": "Cahaya terang tidak langsung",
        "wateringFrequency": "Siram saat lapisan atas media mulai kering",
        "placement": "Indoor"
      },
      "attributes": {},
      "isFeatured": true
    },
    {
      "id": "pot-001",
      "name": "Pot Minimalis Terracotta",
      "slug": "pot-minimalis-terracotta",
      "category": "Pot & Planter",
      "type": "Pot",
      "description": "Pot terracotta untuk berbagai jenis tanaman.",
      "price": 45000,
      "images": ["/images/pot-terracotta-1.webp"],
      "stock": 0,
      "stockStatus": "out_of_stock",
      "size": "Diameter 18 cm",
      "care": null,
      "attributes": { "material": "Terracotta" },
      "isFeatured": false
    }
  ]
}
```

Data di atas hanya contoh struktur. Konten nama, foto, deskripsi, harga, dan jumlah stok akhir perlu disiapkan sebagai data simulasi yang konsisten.

### 11.6 Penanganan API

| Kondisi | Perilaku yang diharapkan |
|---|---|
| Request sedang berlangsung | Tampilkan skeleton/loading indicator. |
| Respons berhasil dan memiliki data | Tampilkan daftar produk. |
| Respons berhasil tetapi array kosong | Tampilkan empty state katalog. |
| Pencarian/filter tidak menemukan produk | Tampilkan pesan bahwa produk tidak ditemukan dan sediakan Reset Filter. |
| Server tidak dapat dijangkau | Tampilkan pesan error dan tombol Coba Lagi. |
| Detail produk tidak ditemukan | Tampilkan halaman produk tidak ditemukan dengan tautan kembali ke katalog. |
| Data produk tidak lengkap | Gunakan fallback yang aman untuk gambar atau teks opsional; jangan merender nilai `undefined` atau komponen rusak. |

## 12. Spesifikasi Keranjang dan WhatsApp

### 12.1 Struktur item keranjang

Setiap item keranjang minimal menyimpan:

- `productId`
- `name`
- `price`
- `image`
- `quantity`
- `stock` terakhir yang diketahui

Harga dan stok sebaiknya divalidasi kembali terhadap data produk terbaru sebelum pesan checkout dibuat. Keranjang disimpan secara lokal di browser menggunakan localStorage; tidak ada akun pelanggan atau sinkronisasi keranjang lintas perangkat pada versi awal.

### 12.2 Format pesan checkout keranjang

Contoh pesan yang dibuat otomatis:

```text
Halo PlantSpace, saya ingin memesan produk berikut:

1. Monstera Deliciosa
   Jumlah: 2
   Harga: Rp185.000
   Subtotal: Rp370.000

2. Pot Minimalis Terracotta
   Jumlah: 1
   Harga: Rp45.000
   Subtotal: Rp45.000

Estimasi total: Rp415.000

Mohon informasi ketersediaan dan proses pemesanan selanjutnya. Terima kasih.
```

Contoh di atas menggambarkan format pesan. Produk stok habis tidak boleh dimasukkan ke pesan checkout normal; pelanggan harus menggunakan alur Tanyakan Ketersediaan.

### 12.3 Format pesan Beli Langsung

```text
Halo PlantSpace, saya tertarik memesan produk berikut:

Produk: Monstera Deliciosa
Jumlah: 1
Harga: Rp185.000

Mohon informasi ketersediaan dan proses pemesanan selanjutnya. Terima kasih.
```

### 12.4 Format pesan Tanyakan Ketersediaan

```text
Halo PlantSpace, saya ingin menanyakan ketersediaan produk berikut:

Produk: Pot Minimalis Terracotta

Apakah produk tersebut tersedia kembali atau dapat dipesan? Terima kasih.
```

### 12.5 Konfigurasi WhatsApp

- Nomor WhatsApp toko disimpan pada satu konfigurasi terpusat, misalnya environment/config file frontend.
- Gunakan format nomor internasional tanpa tanda `+`, spasi, atau tanda hubung pada URL WhatsApp.
- Nomor pada proyek harus berupa nomor publik yang memang boleh ditampilkan. Untuk demonstrasi awal, gunakan nomor placeholder sampai nomor toko demo ditentukan.
- Teks pesan harus di-URL-encode sebelum digabungkan ke URL `https://wa.me/`.
- Website tidak boleh mengklaim pesanan telah berhasil atau dibayar hanya karena WhatsApp terbuka.

## 13. Persyaratan Non-Fungsional

| ID | Area | Persyaratan |
|---|---|---|
| NFR-01 | Responsivitas | Layout menyesuaikan desktop, tablet, dan mobile. Katalog dan keranjang tetap dapat digunakan pada layar kecil. |
| NFR-02 | Usability | Navigasi, filter, status stok, dan CTA menggunakan label yang jelas dalam Bahasa Indonesia. |
| NFR-03 | Performa | Gambar dioptimalkan, ukuran aset dijaga, dan animasi tidak menghambat interaksi katalog. |
| NFR-04 | Aksesibilitas | Elemen interaktif dapat diakses dengan keyboard, memiliki label yang jelas, dan memiliki kontras teks yang memadai. |
| NFR-05 | Reduced motion | Hormati preferensi `prefers-reduced-motion`; konten dan interaksi tidak boleh bergantung pada animasi. |
| NFR-06 | Keandalan | Kegagalan API tidak boleh menyebabkan seluruh aplikasi blank; sediakan error state dan opsi mencoba kembali. |
| NFR-07 | Keamanan | Tidak menyimpan kredensial rahasia atau API key di kode frontend. Nomor WhatsApp yang dipakai adalah informasi kontak publik. |
| NFR-08 | Kompatibilitas | Website diuji pada browser modern berbasis Chromium, Firefox, dan Safari. |
| NFR-09 | Konsistensi data | Harga berupa angka IDR dan jumlah stok berupa bilangan bulat non-negatif. |
| NFR-10 | SEO dasar | Halaman memiliki title, meta description, heading terstruktur, dan URL produk yang mudah dipahami bila routing mendukung. |

## 14. Teknologi dan Arsitektur yang Diusulkan

### 14.1 Stack teknologi

| Teknologi | Peran |
|---|---|
| React.js | Library utama untuk membangun UI berbasis komponen. |
| JavaScript | Logika aplikasi, interaksi, state, pencarian, filter, dan keranjang. |
| Tailwind CSS | Styling, layout responsif, dan design system berbasis utility class. |
| REST API | Kontrak komunikasi untuk mengambil data produk. |
| JSON Server | Mock/local REST API untuk data katalog selama pengembangan mini project. |
| React Router | Navigasi antarhalaman. |
| Three.js | Elemen visual 3D dekoratif, misalnya objek tanaman pada hero, bila layak dari sisi performa. |
| GSAP | Animasi timeline atau scroll-triggered yang terkontrol pada bagian tertentu. |
| Motion for React (`motion`) | Transisi komponen, interaksi tombol, kartu, drawer, dan elemen UI. |
| localStorage | Penyimpanan keranjang pada browser. |
| Vercel | Deployment frontend untuk portofolio. |

### 14.2 Prinsip penggunaan animasi

Three.js, GSAP, dan Motion digunakan secara selektif; ketiganya tidak perlu diterapkan pada setiap bagian website.

- **Three.js:** opsional untuk satu visual 3D dekoratif pada hero atau bagian pengenalan. Sediakan gambar statis sebagai fallback jika perangkat tidak mendukung atau performa tidak memadai.
- **GSAP:** digunakan untuk animasi timeline atau scroll yang kompleks dan terbatas, bukan untuk semua interaksi UI.
- **Motion for React:** digunakan untuk transisi komponen dan interaksi UI seperti hover, modal/drawer keranjang, dan perubahan state.
- Hindari dua library mengendalikan elemen DOM yang sama secara bersamaan.
- Animasi tidak boleh menunda pemuatan katalog, menghalangi tombol, atau mengurangi keterbacaan.
- Gunakan animasi ringan dan hormati preferensi reduced motion.

### 14.3 Gambaran arsitektur

```text
Pengunjung
    ↓
React Application
    ├── Beranda
    ├── Katalog + Search/Filter/Sort
    ├── Detail Produk
    ├── Keranjang
    └── Tentang Toko
         ↓
   Product Service / API Layer
         ↓ HTTP GET
   JSON Server (db.json)

Keranjang → localStorage
Checkout / Beli Langsung / Tanya Stok → WhatsApp
```

### 14.4 Catatan deployment API

JSON Server lokal dengan alamat `localhost` hanya dapat diakses dari lingkungan yang menjalankannya. Karena itu, frontend yang dipublikasikan ke Vercel tidak otomatis dapat mengambil data dari JSON Server yang berjalan di laptop pengembang.

Pilihan untuk demo publik:

1. Deploy layanan JSON Server/mock API ke hosting backend yang mendukung proses server, lalu arahkan base URL frontend ke alamat API publik; atau
2. Gunakan sumber data statis sebagai fallback demo dan jelaskan bahwa mode REST API berjalan pada lingkungan lokal.

Untuk memenuhi tujuan demonstrasi integrasi REST API secara utuh, pilihan pertama lebih disarankan. Jangan menanamkan alamat `localhost` sebagai endpoint produksi.

## 15. Konsep UI/UX dan Design Direction

### 15.1 Arah visual

**Minimalist Botanical** — tampilan bersih, natural, tenang, dan berfokus pada foto produk.

Atribut visual:

- Dominasi sage green, putih, dan warna netral hangat.
- Ruang kosong yang cukup agar katalog mudah dipindai.
- Foto produk menjadi fokus utama kartu.
- Tipografi sans-serif yang mudah dibaca.
- Komponen sederhana dengan sudut dan bayangan yang tidak berlebihan.
- Ikon sederhana dan konsisten.

### 15.2 Palet warna awal

Palet berikut merupakan usulan awal dan dapat disesuaikan pada tahap UI design.

| Token | Warna | Kegunaan |
|---|---|---|
| Primary | `#6F8F72` | Tombol utama, tautan aktif, dan aksen. |
| Primary Dark | `#344E41` | Heading penting dan elemen kontras. |
| Sage Light | `#DDE7D8` | Latar elemen sekunder dan badge lembut. |
| Background | `#F7F8F4` | Latar utama halaman. |
| Surface | `#FFFFFF` | Kartu dan panel. |
| Text | `#26332B` | Teks utama. |
| Muted Text | `#68756B` | Deskripsi dan informasi sekunder. |
| Border | `#E3E8E1` | Garis pembatas dan batas komponen. |
| Error | `#B54747` | Pesan kesalahan. |
| Warning | `#A66A18` | Peringatan ketersediaan atau kondisi tertentu. |

Warna status perlu tetap dibedakan dengan teks atau ikon, tidak hanya mengandalkan warna.

### 15.3 Prinsip UX

- Pencarian katalog mudah ditemukan.
- Filter kategori dan jenis disusun secara hierarkis.
- Pada mobile, filter dapat disediakan melalui drawer atau panel yang tidak menutupi konteks secara permanen.
- Kartu produk menampilkan informasi inti tanpa terlalu padat.
- Tombol utama memiliki teks tindakan yang spesifik.
- Status stok selalu terlihat pada kartu dan detail produk.
- Total keranjang diperbarui segera ketika kuantitas berubah.
- Pengunjung diberi tahu bahwa WhatsApp digunakan untuk konfirmasi, bukan pembayaran otomatis.

## 16. Acceptance Criteria / Definition of Done

Mini project dinyatakan selesai apabila seluruh kriteria P0 berikut terpenuhi dan telah diuji:

- [ ] Pengunjung dapat membuka beranda, katalog, detail produk, keranjang, dan informasi toko.
- [ ] Daftar produk diambil dari REST API JSON Server.
- [ ] Loading state tampil selama proses pengambilan data.
- [ ] Error state tampil ketika API gagal diakses dan menyediakan tombol coba lagi.
- [ ] Empty state tampil untuk katalog kosong dan pencarian/filter tanpa hasil.
- [ ] Pengunjung dapat mencari produk berdasarkan nama.
- [ ] Pengunjung dapat memfilter produk berdasarkan kategori, jenis, harga, dan ketersediaan stok.
- [ ] Pengunjung dapat mengurutkan harga termurah dan termahal.
- [ ] Pengunjung dapat membuka detail produk yang sesuai dengan produk yang dipilih.
- [ ] Produk stok habis tetap tampil dan memiliki tombol Tanyakan Ketersediaan.
- [ ] Produk stok habis tidak dapat masuk ke alur pemesanan normal.
- [ ] Pengunjung dapat menambahkan lebih dari satu produk tersedia ke keranjang.
- [ ] Pengunjung dapat mengubah kuantitas dan menghapus item keranjang.
- [ ] Subtotal dan estimasi total dihitung dengan benar.
- [ ] Checkout keranjang membuka WhatsApp dengan semua item dan jumlah yang benar.
- [ ] Beli Langsung membuka WhatsApp dengan informasi produk yang benar.
- [ ] Nomor WhatsApp dikendalikan dari satu konfigurasi terpusat.
- [ ] UI responsif dan alur utama dapat dijalankan di layar mobile.
- [ ] Tidak ada error runtime yang menghalangi alur utama.
- [ ] Demo mencakup alur buka katalog, cari/filter, lihat detail, dan pesan melalui WhatsApp.

## 17. Rencana Pengujian

| ID | Skenario | Hasil yang diharapkan |
|---|---|---|
| TC-01 | API berhasil mengembalikan data produk. | Kartu produk ditampilkan. |
| TC-02 | API membutuhkan waktu untuk merespons. | Loading state terlihat. |
| TC-03 | API mati atau URL salah. | Error state dan tombol Coba Lagi tampil. |
| TC-04 | API mengembalikan array kosong. | Empty state katalog tampil. |
| TC-05 | Kata kunci cocok dengan nama produk. | Produk yang cocok ditampilkan. |
| TC-06 | Kata kunci tidak cocok. | Empty state hasil pencarian tampil. |
| TC-07 | Kategori dan jenis dipilih bersamaan. | Hasil sesuai kombinasi filter. |
| TC-08 | Rentang harga dipilih. | Produk di luar rentang tidak ditampilkan. |
| TC-09 | Filter stok habis dipilih. | Hanya produk yang stoknya nol yang ditampilkan. |
| TC-10 | Harga diurutkan termurah/termahal. | Urutan harga sesuai pilihan. |
| TC-11 | Produk tersedia ditambahkan ke keranjang. | Item dan jumlah keranjang diperbarui. |
| TC-12 | Kuantitas ditambah melampaui stok. | Sistem mencegah kuantitas melebihi stok. |
| TC-13 | Item keranjang dihapus. | Item hilang dan total dihitung ulang. |
| TC-14 | Halaman dimuat ulang. | Isi keranjang dipulihkan jika persistensi localStorage diterapkan. |
| TC-15 | Checkout dengan beberapa item. | WhatsApp terbuka dengan ringkasan lengkap. |
| TC-16 | Beli Langsung dari halaman detail. | WhatsApp terbuka dengan satu produk yang dipilih. |
| TC-17 | Menekan Tanyakan Ketersediaan untuk produk stok habis. | WhatsApp terbuka dengan nama produk dan konteks pertanyaan. |
| TC-18 | Membuka website pada layar mobile. | Navigasi, katalog, filter, detail, dan keranjang tetap dapat digunakan. |
| TC-19 | Preferensi reduced motion aktif. | Animasi dikurangi/dinonaktifkan dan fungsi tetap berjalan. |

## 18. Risiko, Ketergantungan, dan Mitigasi

| Risiko/ketergantungan | Dampak | Mitigasi |
|---|---|---|
| JSON Server hanya berjalan lokal | API tidak dapat diakses dari deployment publik. | Deploy mock API atau siapkan mode demo statis yang dijelaskan dengan transparan. |
| Nomor WhatsApp belum ditentukan | CTA pemesanan tidak dapat diuji ke tujuan nyata. | Simpan nomor pada satu konfigurasi dan gunakan placeholder sampai nomor publik demo tersedia. |
| Data produk tidak konsisten | Filter, status stok, dan detail dapat menampilkan informasi salah. | Tetapkan skema data dan validasi `stock`, `stockStatus`, harga, kategori, serta jenis. |
| Gambar produk terlalu besar | Website lambat dimuat. | Gunakan gambar terkompresi, format modern, ukuran yang sesuai, dan lazy loading. |
| Integrasi tiga library animasi menambah kompleksitas | Performa dan pemeliharaan terganggu. | Batasi penggunaan Three.js, GSAP, dan Motion sesuai perannya; sediakan fallback statis. |
| Stok berubah setelah produk masuk keranjang | Pelanggan dapat menyiapkan pesanan untuk produk yang tidak lagi tersedia. | Validasi ulang stok sebelum membuat pesan checkout dan tampilkan peringatan bila berubah. |
| Marketplace dianggap multi-vendor | Ekspektasi fitur menjadi terlalu luas. | Tegaskan bahwa versi awal hanya untuk satu toko/UMKM. |

## 19. Tahapan Pengembangan yang Disarankan

### Tahap 1 — Persiapan proyek

- Inisialisasi React dan Tailwind CSS.
- Siapkan struktur folder dan routing.
- Tentukan design tokens dan komponen dasar.
- Siapkan repository dan konfigurasi environment.

### Tahap 2 — Data dan integrasi API

- Rancang skema produk dan `db.json`.
- Jalankan JSON Server.
- Buat API service untuk mengambil daftar dan detail produk.
- Implementasikan loading, error, empty, dan not-found state.

### Tahap 3 — Katalog dan penemuan produk

- Bangun header, footer, beranda, dan katalog.
- Implementasikan kartu produk.
- Implementasikan pencarian, filter kategori/jenis, harga, perawatan, penempatan, stok, dan sorting.
- Pastikan filter gabungan dan reset filter bekerja.

### Tahap 4 — Detail, keranjang, dan WhatsApp

- Bangun halaman detail produk.
- Implementasikan tambah, ubah jumlah, dan hapus item keranjang.
- Simpan keranjang ke localStorage.
- Implementasikan Beli Langsung, Checkout via WhatsApp, dan Tanyakan Ketersediaan.
- Validasi stok sebelum membuat pesan.

### Tahap 5 — Penyempurnaan UI/UX

- Terapkan animasi secara selektif.
- Optimalkan gambar dan responsivitas.
- Periksa aksesibilitas dasar dan reduced motion.
- Pastikan animasi tidak menghambat interaksi.

### Tahap 6 — Pengujian dan publikasi

- Jalankan seluruh skenario pengujian.
- Perbaiki bug dan periksa console/runtime.
- Siapkan endpoint API publik untuk demo atau dokumentasikan cara menjalankan API lokal.
- Deploy frontend.
- Rekam video demo 30–60 detik yang memperlihatkan buka katalog, pencarian/filter, dan pemesanan.
- Publikasikan post LinkedIn yang menjelaskan masalah, solusi, keputusan bisnis, bug yang ditemukan, serta penggunaan AI secara transparan.

## 20. Konten Demo dan Portofolio

Untuk demonstrasi mini project, siapkan data yang cukup beragam agar semua filter bisa diuji. Dataset awal yang disarankan:

- Tanaman indoor: 4–6 produk.
- Tanaman outdoor: 2–4 produk.
- Sukulen dan kaktus: 3–4 produk.
- Tanaman berbunga: 2–4 produk.
- Tanaman herbal dan obat: 2–4 produk.
- Pot dan planter: 4–6 produk.
- Media tanam, pupuk, dan perlengkapan berkebun: 4–6 produk.

Sertakan sekurang-kurangnya satu produk stok habis untuk mendemonstrasikan keputusan bisnis. Sertakan variasi harga dan tingkat perawatan agar filter dapat diuji. Semua data demo harus ditandai sebagai data simulasi jika bukan inventaris toko nyata.

Video demo 30–60 detik sebaiknya menunjukkan urutan berikut:

1. Membuka halaman katalog.
2. Mencari produk berdasarkan nama.
3. Menggunakan filter kategori/jenis dan harga atau stok.
4. Membuka detail produk.
5. Menambahkan produk ke keranjang atau menggunakan Beli Langsung.
6. Memperlihatkan pesan WhatsApp yang telah terisi otomatis.

## 21. Asumsi dan Hal yang Perlu Dikonfirmasi Saat Implementasi

Asumsi yang digunakan dalam PRD ini:

1. PlantSpace adalah satu toko/UMKM fiktif, bukan platform multi-vendor.
2. Seluruh harga menggunakan Rupiah (IDR).
3. Semua produk dikelola melalui file data JSON selama mini project; tidak tersedia dashboard admin.
4. Pelanggan tidak perlu login untuk melihat katalog atau menggunakan keranjang.
5. Keranjang disimpan di browser, bukan di server.
6. WhatsApp adalah saluran untuk mengirim permintaan dan mengonfirmasi pesanan; transaksi tidak diselesaikan di dalam website.
7. Nomor WhatsApp toko, alamat toko, jam operasional, foto produk, dan konten inventaris final perlu diisi sebelum demo publik.
8. Filter perawatan dan penempatan hanya diterapkan pada produk tanaman yang memiliki atribut tersebut.
9. Three.js, GSAP, dan Motion merupakan lapisan enhancement visual; fitur utama harus tetap berjalan tanpa animasi.
10. Untuk demo deployment, REST API perlu tersedia melalui URL yang dapat diakses publik atau disediakan mode demo yang terdokumentasi.

## 22. Referensi Kebutuhan Mini Project DSF 56.0

PRD ini disusun dengan mengacu pada brief mini portfolio dalam dokumen **PROJECT DSF 56.0 FWD BE**, khususnya ketentuan:

- Memilih jenis usaha serta menentukan pelanggan dan kategori produk.
- Mengambil data dari API dan menampilkan loading, error, serta hasil kosong.
- Menyediakan pencarian dan filter sesuai cara pelanggan menemukan produk.
- Menyediakan tombol WhatsApp dengan nama produk otomatis masuk ke pesan.
- Menentukan satu keputusan bisnis, misalnya perlakuan terhadap stok habis, serta menjelaskan alasannya.
- Menyiapkan screenshot atau video layar 30–60 detik yang menunjukkan alur buka, cari, filter, dan pesan.
- Mengunggah hasil ke LinkedIn dengan penjelasan masalah, solusi, hal yang dipelajari, bug, dan penggunaan AI secara jujur.
- Menyediakan tautan deployment; untuk deployment, pastikan tidak ada API key dan nomor WhatsApp yang digunakan memang boleh dilihat publik.

---

**Akhir dokumen PRD — PlantSpace v1.0**
