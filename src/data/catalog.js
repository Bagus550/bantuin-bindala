/**
 * @file catalog.js
 * Domain data statis untuk layanan pemrograman (Web, Flutter, Python/ML, C++ & Arduino IDE),
 * alur kerja, testimoni, FAQ, dan konfigurasi kalkulator.
 * Ubah data di file ini untuk menyesuaikan konten tanpa menyentuh logika UI.
 */

export const BRAND_CONFIG = {
  name: 'BantuIn.',
  tagline: 'Partner Coding Web, Flutter, Python/ML & Arduino untuk SMA/SMK & Kuliah',
  whatsappNumber: '6281234567890', // Ganti dengan nomor WhatsApp admin (format 62...)
  instagramHandle: '@bantuin.coding',
  operatingHours: 'Setiap Hari • 08.00 – 23.00 WIB',
};

export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'Semua Layanan', icon: 'sparkles' },
  { id: 'web', label: 'Web Dev', icon: 'globe' },
  { id: 'mobile', label: 'Mobile Flutter', icon: 'smartphone' },
  { id: 'python-ml', label: 'Python & ML', icon: 'cpu' },
  { id: 'arduino-cpp', label: 'C++ & Arduino', icon: 'circuit' },
];

export const SERVICES = [
  {
    id: 'web-basic-smk',
    category: 'web',
    badge: 'SMA/SMK & Kuliah',
    title: 'Web Statis & Tugas HTML/CSS/JS',
    description:
      'Pembuatan web profil, landing page tugas sekolah/praktikum menggunakan HTML5, CSS3, Tailwind, dan JavaScript native yang rapi dan responsif.',
    priceStart: 50000,
    unit: 'per proyek',
    eta: '1 – 2 Hari',
    accentBg: 'bg-sun',
    features: [
      'Kode bersih, terstruktur & mudah dibaca',
      'Responsif di tampilan HP maupun laptop',
      'Cocok untuk tugas praktikum & UKK SMK RPL',
    ],
  },
  {
    id: 'web-fullstack',
    category: 'web',
    badge: 'Fullstack / CRUD',
    title: 'Web App Laravel, React & API',
    description:
      'Pengembangan aplikasi web dinamis lengkap dengan login/auth, database MySQL/PostgreSQL, dashboard admin, hingga integrasi REST API.',
    priceStart: 175000,
    unit: 'tergantung fitur',
    eta: '2 – 7 Hari',
    accentBg: 'bg-mint',
    features: [
      'Support PHP/Laravel, React, Node.js, atau Express',
      'Disertai file SQL database & panduan instalasi',
      'Gratis perbaikan bug sesuai brief awal',
    ],
  },
  {
    id: 'mobile-flutter',
    category: 'mobile',
    badge: 'Android / iOS',
    title: 'Aplikasi Mobile Flutter & Firebase',
    description:
      'Slicing UI modern, state management (Provider/Riverpod/Bloc), koneksi REST API atau Firebase Auth/Firestore untuk tugas kuliah maupun proyek akhir.',
    priceStart: 200000,
    unit: 'tergantung screen',
    eta: '3 – 7 Hari',
    accentBg: 'bg-sky',
    features: [
      'Clean folder structure & widget reusable',
      'Bisa build APK siap demo di HP Android',
      'Penjelasan alur screen & API untuk presentasi',
    ],
  },
  {
    id: 'python-dasar',
    category: 'python-ml',
    badge: 'Praktikum & Tugas',
    title: 'Python Dasar, OOP & Otomasi',
    description:
      'Bantuan tugas algoritma, struktur data, OOP, web scraping, hingga aplikasi desktop sederhana (Tkinter) dengan Python.',
    priceStart: 60000,
    unit: 'per modul / tugas',
    eta: '1 – 3 Hari',
    accentBg: 'bg-pink',
    features: [
      'Komentar penjelasan di setiap blok fungsi',
      'Bebas error & dilengkapi contoh input/output',
      'Cocok untuk tugas mingguan & UAS coding',
    ],
  },
  {
    id: 'python-ml',
    category: 'python-ml',
    badge: 'Data & AI',
    title: 'Machine Learning & Jupyter Notebook',
    description:
      'Exploratory Data Analysis (EDA), preprocessing, training & evaluasi model (Scikit-Learn, TensorFlow, PyTorch, YOLO) lengkap dengan visualisasi grafik.',
    priceStart: 220000,
    unit: 'per eksperimen',
    eta: '2 – 6 Hari',
    accentBg: 'bg-lavender',
    features: [
      'File .ipynb rapi siap run di Google Colab',
      'Grafik metrik (Accuracy, F1-Score, Confusion Matrix)',
      'Ringkasan interpretasi hasil untuk laporan',
    ],
  },
  {
    id: 'arduino-cpp',
    category: 'arduino-cpp',
    badge: 'IoT & Embedded',
    title: 'C++ & Arduino IDE (Sketch + Wiring)',
    description:
      'Penulisan program C++ Arduino (.ino) untuk Uno, Nano, atau ESP32/ESP8266, integrasi sensor/aktuator, LCD/OLED, serta simulasi Wokwi/Tinkercad.',
    priceStart: 75000,
    unit: 'per rangkaian',
    eta: '1 – 4 Hari',
    accentBg: 'bg-tangerine',
    features: [
      'Sketch .ino + daftar library yang dipakai',
      'Diagram wiring pin-to-pin atau link simulasi Wokwi',
      'Cocok untuk tugas praktikum & proyek IoT SMK/Kuliah',
    ],
  },
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Kirim Brief & Modul',
    description:
      'Bagikan soal praktikum, list fitur, dataset, atau skema rangkaian Arduino beserta target deadline kamu.',
    bg: 'bg-sun',
  },
  {
    step: '02',
    title: 'Estimasi & Deal',
    description:
      'Kami cek kompleksitas kode dan kasih harga transparan. Cocok? Cukup DP 50% untuk langsung mulai ngoding.',
    bg: 'bg-mint',
  },
  {
    step: '03',
    title: 'Ngoding & Testing',
    description:
      'Dikerjakan developer sesuai stack-nya. Kamu dapat update progress berkala beserta screenshot/video demo.',
    bg: 'bg-sky',
  },
  {
    step: '04',
    title: 'Demo, Paham & Kelar',
    description:
      'Cek jalannya program sebelum pelunasan. Ada bug atau revisi fitur minor? Kami bantu bereskan plus jelasin alur kodenya!',
    bg: 'bg-pink',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Fajar Ramadhan',
    role: 'Siswa XII RPL (SMK)',
    tag: 'Web Laravel & UKK',
    quote:
      'Tugas UKK bikin web kasir & laporan stok dibantu dari struktur database sampai deploy lokal. Kodenya rapi dan gampang dipahami pas ditanya penguji.',
    rating: 5,
    bg: 'bg-white',
  },
  {
    name: 'Salsa Putri',
    role: 'Mahasiswi Teknik Informatika',
    tag: 'Flutter & Machine Learning',
    quote:
      'Awalnya mentok integrasi REST API di Flutter sama tuning akurasi model Python di Colab. Di BantuIn. bukan cuma jadi, tapi dikasih walkthrough kodenya!',
    rating: 5,
    bg: 'bg-sun',
  },
  {
    name: 'Bagas Prakoso',
    role: 'Mahasiswa Teknik Elektro',
    tag: 'C++ & Arduino IDE',
    quote:
      'Program ESP32 + sensor DHT22 & relay sering error di library. Dibantu rapikan sketch C++-nya plus dikasih wiring diagram Wokwi yang langsung jalan.',
    rating: 5,
    bg: 'bg-mint',
  },
];

export const FAQS = [
  {
    question: 'Apakah saya akan mengerti cara kerja kodenya saat presentasi atau sidang?',
    answer:
      'Pasti! Setiap source code kami lengkapi dengan komentar yang jelas serta file README cara menjalankan program. Kamu juga bisa pilih tambahan sesi/video penjelasan alur kode agar siap saat ditanya guru atau dosen.',
  },
  {
    question: 'Untuk Arduino IDE, apakah harus kirim hardware fisik ke admin?',
    answer:
      'Tidak perlu. Kami bisa menulis sketch C++ (.ino) dan mengujinya lewat simulator seperti Wokwi atau Tinkercad, lengkap dengan panduan wiring pin. Jika kamu punya komponen fisik, kami juga bisa bantu debugging lewat video/foto rangkaian.',
  },
  {
    question: 'Bahasa dan framework apa saja yang didukung?',
    answer:
      'Fokus utama kami meliputi Web (HTML/CSS/Tailwind, JS, PHP/Laravel, React, Node.js), Mobile (Flutter/Dart + Firebase/REST API), Python & Machine Learning (Pandas, Scikit-Learn, TensorFlow, PyTorch), serta C/C++ (algoritma dasar maupun Arduino IDE/ESP32).',
  },
  {
    question: 'Bagaimana jika program error saat dijalankan di laptop saya?',
    answer:
      'Tenang! Kami sertakan panduan instalasi (versi PHP/Node/Flutter/Python atau library Arduino yang dipakai) dan siap bantu troubleshooting via chat atau remote sampai program berjalan normal di perangkatmu.',
  },
  {
    question: 'Apakah privasi source code dan tugas saya aman?',
    answer:
      '100% aman. Repo, dataset, maupun identitas sekolah/kampus kamu tidak akan dipublikasikan atau dibagikan ke pihak lain.',
  },
];

export const CALCULATOR_CONFIG = {
  levels: [
    { id: 'sma-smk', label: 'SMA / SMK (RPL/TKJ)', multiplier: 1.0, basePrice: 35000 },
    { id: 'kuliah', label: 'Kuliah (Matkul / Praktikum)', multiplier: 1.35, basePrice: 65000 },
    { id: 'proyek-akhir', label: 'Proyek Akhir / Skripsi', multiplier: 2.0, basePrice: 200000 },
  ],
  taskTypes: [
    { id: 'web', label: 'Web Dev (HTML/JS/Laravel/React)', unitLabel: 'Halaman / Fitur', unitPrice: 25000, min: 1, max: 20, defaultVol: 4 },
    { id: 'flutter', label: 'Mobile App Flutter (UI / API)', unitLabel: 'Screen / Fitur', unitPrice: 35000, min: 1, max: 20, defaultVol: 4 },
    { id: 'python-ml', label: 'Python / Machine Learning', unitLabel: 'Modul / Model', unitPrice: 45000, min: 1, max: 12, defaultVol: 2 },
    { id: 'arduino-cpp', label: 'C++ / Sketch Arduino IDE & IoT', unitLabel: 'Sensor / Modul', unitPrice: 30000, min: 1, max: 12, defaultVol: 3 },
  ],
  urgencies: [
    { id: 'reguler', label: 'Santai (3–5 Hari)', multiplier: 1.0, daysText: '3 – 5 Hari' },
    { id: 'kilat', label: 'Kilat (1–2 Hari)', multiplier: 1.3, daysText: '1 – 2 Hari' },
    { id: 'super-kilat', label: 'Super Kilat (< 24 Jam)', multiplier: 1.6, daysText: '6 – 24 Jam' },
  ],
  extras: [
    { id: 'readme', label: 'Komentar Kode & README Setup Lengkap', price: 20000 },
    { id: 'walkthrough', label: 'Video / Sesi Penjelasan Alur Kode', price: 35000 },
    { id: 'deploy-sim', label: 'Simulasi Wokwi / Hosting Demo Online', price: 30000 },
  ],
};
