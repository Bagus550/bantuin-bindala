# BantuIn. — Landing Page Jasa Tugas Coding (Web, Flutter, Python/ML & Arduino)

Rancangan awal (*starter landing page*) interaktif bergaya **Neo-Brutalism Ceria** untuk layanan bantuan tugas pemrograman **Web**, **Mobile Flutter**, **Python & Machine Learning**, serta **C++ (Arduino IDE)** bagi siswa **SMA/SMK** dan **mahasiswa**.

Dibangun menggunakan **Tailwind CSS v4** (`@tailwindcss/cli`) dan **JavaScript Native (ES Modules)** dengan pemisahan file berbasis **Clean Architecture sederhana** agar mudah dirawat, diuji, dan dikembangkan.

---

## ✨ Fitur Utama

1. **Katalog Layanan & Filter Tech Stack (`#layanan`)**
   - Filter interaktif berdasarkan kategori (*Semua Layanan*, *Web Dev*, *Mobile Flutter*, *Python & ML*, *C++ & Arduino*).
   - Modal detail layanan untuk melihat benefit lengkap dan memilih layanan langsung ke form konsultasi.
2. **Kalkulator Estimasi Biaya Real-Time (`#kalkulator`)**
   - Simulasi perkiraan rentang harga & estimasi waktu selesai berdasarkan jenjang (*SMA/SMK*, *Kuliah*, *Proyek Akhir/Skripsi*), jenis stack, jumlah halaman/screen/modul/sensor, tingkat urgensi, serta fitur tambahan (komentar kode & README, video/sesi penjelasan kode, simulasi Wokwi/hosting demo).
   - Tombol **Masukkan Estimasi ke Form Order** yang otomatis mengisi ringkasan ke form konsultasi.
3. **Alur Kerja & Testimoni (`#cara-kerja`, `#testimoni`)**
   - Penjelasan 4 langkah order yang transparan dan kartu testimoni klien.
4. **FAQ Accordion Interaktif (`#faq`)**
   - Daftar pertanyaan umum dengan kontrol buka/tutup aksesibel (`aria-expanded`).
5. **Form Konsultasi + Live Preview WhatsApp (`#konsultasi`)**
   - Validasi input sisi klien secara instan.
   - Live preview format pesan WhatsApp sebelum dikirim.
   - Tombol **Salin Teks** ke clipboard dan tombol **Kirim via WhatsApp Admin** (`wa.me`).
6. **Toast Notification & Responsive Mobile Drawer**
   - Umpan balik visual instan bergaya Neo-Brutalism saat pengguna memilih layanan, menyalin pesan, atau memvalidasi form.

---

## 🎨 Sistem Desain (Neo-Brutalism Ceria)

Token desain didefinisikan di `src/styles/input.css` menggunakan directive `@theme` milik Tailwind CSS v4:

| Elemen | Nilai / Karakteristik |
| :--- | :--- |
| **Background Utama** | Cream (`#FFFDF5`) & Paper (`#FEF9E7`) dengan pola grid buku tulis |
| **Tinta & Garis Tepi** | Deep Ink (`#121212`) dengan ketebalan border `3px` & hard shadow `3px–8px` |
| **Warna Aksen Ceria** | Sun (`#FFE14D`), Mint (`#5CE1B8`), Pink (`#FF7EB6`), Sky (`#5AC8FA`), Tangerine (`#FF9F43`), Lavender (`#C490FF`) |
| **Tipografi** | `Space Grotesk` (Display/Judul), `Plus Jakarta Sans` (Body), `Space Mono` (Badge, Harga & Counter) |

---

## 🗂️ Struktur Direktori (Clean Architecture Sederhana)

Setiap folder memiliki tanggung jawab tunggal (*separation of concerns*):

```text
landing-page-joki/
├── index.html                        # Struktur semantik HTML5 & container komponen
├── package.json                      # Konfigurasi npm & script build Tailwind CSS v4
├── README.md                         # Dokumentasi proyek
└── src/
    ├── main.js                       # Composition root: menghubungkan data, service & komponen UI
    ├── styles/
    │   ├── input.css                 # Konfigurasi @theme Tailwind v4 & utilitas Neo-Brutalism
    │   └── output.css                # Hasil kompilasi CSS (siap pakai di produksi)
    ├── data/
    │   └── catalog.js                # Data statis: brand, layanan, alur, testimoni, FAQ, opsi kalkulator
    ├── services/
    │   ├── estimatorService.js       # Pure logic: perhitungan estimasi harga & format Rupiah
    │   └── orderService.js           # Pure logic: validasi form & generator pesan/URL WhatsApp
    └── components/
        ├── navbar.js                 # Kontrol menu mobile drawer
        ├── servicesSection.js        # Render filter, kartu layanan, dan modal detail
        ├── calculatorSection.js      # UI kalkulator estimasi interaktif
        ├── faqSection.js             # Render & interaksi accordion FAQ
        ├── orderFormSection.js       # Kontrol form order, validasi & live preview WhatsApp
        └── toast.js                  # Utilitas notifikasi toast Neo-Brutalism
```

### Mengapa Pembagian Ini Dipakai?
- **`data/`** hanya menyimpan konfigurasi dan konten. Mengubah harga, teks FAQ, atau nomor WhatsApp tidak perlu menyentuh kode logika.
- **`services/`** berisi *pure functions* tanpa ketergantungan DOM (`document`/`window`), sehingga logika bisnis seperti rumus kalkulator dan validasi order mudah diuji atau dipakai ulang.
- **`components/`** fokus pada manipulasi DOM dan *event listener* untuk masing-masing bagian halaman.
- **`main.js`** bertindak sebagai *orchestrator* yang menginisialisasi seluruh komponen dan menghubungkan komunikasi antar-komponen (misalnya dari kalkulator ke form order).

---

## 🚀 Cara Menjalankan & Build

### Prasyarat
- **Node.js 22+** dan **npm** untuk frontend serta backend.
- File `index.html` menggunakan hasil bundle (`src/bundle.js`) dan CSS terkompilasi (`src/styles/output.css`). Karena Firebase popup dan API memerlukan origin web, jalankan melalui server lokal HTTP.

### 1. Instalasi Dependensi
```bash
npm install
```

### 2. Mode Pengembangan (Watch CSS & JS)
Jalankan watcher di dua terminal terpisah jika sedang mengedit tampilan atau logika:
```bash
npm run dev:css
npm run dev:js
```

### 3. Build Produksi (Minify CSS & Bundle JS)
```bash
npm run build
```

### 4. Menjalankan Preview di Browser
Gunakan salah satu cara berikut pada terminal di root folder proyek:
- Dengan `npx serve`:
  ```bash
  npx serve .
  ```
- Atau menggunakan ekstensi **Live Server** di VS Code pada file `index.html`.

## Login, Dashboard & QRIS

1. Aktifkan provider **Google** di Firebase Authentication dan daftarkan domain `localhost`. Isi konfigurasi Firebase Web di `src/services/authService.js` (atau set `window.BANTUIN_FIREBASE_CONFIG` sebelum bundle dimuat).
2. Salin `server/.env.example` menjadi `server/.env`, lalu isi kredensial MySQL, `JWT_SECRET` acak yang panjang, URL gambar QRIS statis, dan origin frontend. TLS MySQL aktif secara default dan memverifikasi sertifikat; bila hosting memberikan CA, atur `DB_SSL_CA_PATH` ke file CA tersebut. Untuk MySQL lokal Laragon saja, gunakan `DB_SSL=false` dan `DB_ALLOW_PUBLIC_KEY_RETRIEVAL=true`; backend menolak opsi public-key retrieval untuk host non-lokal. Simpan service account Firebase Admin di `server/serviceAccountKey.json`; file ini diabaikan Git.
3. Buat skema database: `mysql -u root -p < server/schema.sql`.
4. Jalankan backend: `cd server`, `npm install`, lalu `npm start`.
5. Di root proyek jalankan `npm run build`, lalu sajikan folder lewat HTTP, misalnya `npx serve . -l 3000`. Atur `ALLOWED_ORIGIN` di `server/.env` agar sesuai origin frontend. Jika backend berada di host lain, set `window.BANTUIN_API_BASE` ke URL `/api` sebelum `src/bundle.js`.

### Menjalankan Panel Admin Terpisah

Panel admin berada di repo `bantuin-bindala-admin` dan menggunakan backend serta database yang sama dengan web utama. Isi `ADMIN_USERNAME` dan `ADMIN_PASSWORD` di `server/.env` (jangan commit kredensial), lalu pastikan `ALLOWED_ORIGIN` mencakup origin web dan admin. Konfigurasi lokal bawaan mengizinkan web di `http://localhost:3000` dan admin di `http://localhost:5174`; saat bukan mode production, origin HTTP loopback (`localhost`, `127.0.0.1`, atau `::1`) juga diizinkan pada port lokal apa pun.

Jalankan backend dari folder `server` dengan `npm start`, web utama dari root dengan `npx serve -l 3000 .`, dan panel dari repo admin dengan `npm run serve`. Masing-masing perlu terminal sendiri. Restart backend setelah mengubah `.env`; panel admin menggunakan `http://localhost:4000/api` secara default.

`index.html` adalah landing page, `login.html` adalah halaman masuk, dan `dashboard.html` adalah dashboard terpisah. Checkout dan pengiriman order konsultasi mengarahkan pengguna yang belum login ke halaman masuk. Login berhasil membuka dashboard; tautan di dashboard mengembalikan pengguna ke landing page untuk memilih paket.

Checkout membuat order dan memulai sesi QRIS saat QR ditampilkan. Sesi berlaku 60 detik, disusul cooldown 120 detik. Konfirmasi pelanggan mengubah status ke `WAITING_VERIFICATION` untuk diperiksa admin, bukan mengonfirmasi pembayaran secara otomatis.

---

## 🛠️ Panduan Kustomisasi Cepat

1. **Mengganti Nomor WhatsApp & Nama Brand**
   Buka `src/data/catalog.js` lalu ubah objek `BRAND_CONFIG`:
   ```js
   export const BRAND_CONFIG = {
     name: 'BantuIn.',
     whatsappNumber: '6281234567890', // Gunakan format internasional tanpa '+'
     ...
   };
   ```
2. **Menambah atau Mengubah Layanan**
   Edit array `SERVICES` dan `SERVICE_CATEGORIES` di `src/data/catalog.js`.
3. **Menyesuaikan Rumus / Tarif Kalkulator**
   Edit `CALCULATOR_CONFIG` di `src/data/catalog.js` atau sesuaikan logika perhitungannya di `src/services/estimatorService.js`.
4. **Menambah Warna atau Utilitas Neo-Brutalism**
   Tambahkan token warna baru di blok `@theme` pada `src/styles/input.css`, lalu jalankan ulang `npm run build`.
