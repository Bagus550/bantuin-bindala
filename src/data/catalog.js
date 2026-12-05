/**
 * @file catalog.js
 * Domain data statis untuk layanan pengembangan perangkat lunak (Web, Flutter, Python/AI, C++ & Arduino IDE),
 * terbagi menjadi Paket Harga Tetap (siap checkout/payment gateway) dan Paket Custom (via kalkulator & konsultasi).
 */

export const BRAND_CONFIG = {
  name: "BantuIn.",
  entityName: "Bindala Tech",
  tagline: "Partner Pengembangan Web, Mobile Flutter, Python/AI & Solusi IoT",
  email: "admin@bindala.my.id",
  whatsappNumber: "6283116031192", // Nomor WhatsApp admin resmi (format 62...)
  whatsappDisplay: "0831-1603-1192",
  instagramHandle: "@bantuin.coding",
  operatingHours: "Setiap Hari • 08.00 – 23.00 WIB",
};

export const PAYMENT_CONFIG = {
  activeProvider: "manual_wa", // Opsi siap kembang: 'manual_wa' | 'midtrans_snap' | 'xendit_invoice' | 'tripay'
  currency: "IDR",
  apiEndpoint: "/api/checkout", // Dipakai saat adapter gateway backend diaktifkan
};

export const SERVICE_CATEGORIES = [
  { id: "all", label: "Semua Layanan", icon: "sparkles" },
  { id: "web", label: "Web Dev", icon: "globe" },
  { id: "mobile", label: "Mobile Flutter", icon: "smartphone" },
  { id: "python-ml", label: "Python & AI", icon: "cpu" },
  { id: "arduino-cpp", label: "C++ & Arduino", icon: "circuit" },
];

export const SERVICES = [
  // === PAKET HARGA TETAP (FIXED PRICE - SIAP PAYMENT GATEWAY) ===
  {
    id: "pkg-py-basic",
    sku: "PKG-PY-BASIC",
    pricingType: "fixed",
    category: "python-ml",
    badge: "Paket Gacor",
    title: "Python Automation & Scripting",
    description:
      "Paket siap pesan untuk pembuatan script otomasi data, pengolahan file CSV/Excel, atau modul utilitas Python.",
    price: 65000,
    unit: "per paket modul",
    eta: "1 – 2 Hari",
    accentBg: "bg-pink",
    features: [
      "1 modul script .py siap run tanpa error",
      "Komentar dokumentasi di setiap fungsi utama",
      "Contoh input/output & 1x revisi penyesuaian",
    ],
  },
  {
    id: "pkg-web-landing",
    sku: "PKG-WEB-LANDING",
    pricingType: "fixed",
    category: "web",
    badge: "Paket Gacor",
    title: "Web Landing Page HTML/Tailwind",
    description:
      "Pembuatan 1 halaman web profil, portofolio, atau landing page produk yang responsif, ringan, dan siap online.",
    price: 85000,
    unit: "per 1 halaman",
    eta: "1 – 2 Hari",
    accentBg: "bg-sun",
    features: [
      "1 halaman responsif (HP & laptop) + aset rapi",
      "Kode bersih HTML5, CSS/Tailwind & JS native",
      "Cocok untuk profil pribadi, UMKM & showcase",
    ],
  },
  {
    id: "pkg-ard-basic",
    sku: "PKG-ARD-BASIC",
    pricingType: "fixed",
    category: "arduino-cpp",
    badge: "Paket Gacor",
    title: "Arduino Basic Sketch + Wiring",
    description:
      "Program C++ Arduino (.ino) untuk prototipe rangkaian dasar 1–2 sensor/aktuator lengkap dengan simulasi Wokwi.",
    price: 95000,
    unit: "per rangkaian",
    eta: "1 – 3 Hari",
    accentBg: "bg-tangerine",
    features: [
      "File sketch .ino + daftar library yang dibutuhkan",
      "Diagram wiring pin-to-pin / link simulasi Wokwi",
      "Dokumentasi alur setup() dan loop() di komentar",
    ],
  },
  {
    id: "pkg-flt-ui",
    sku: "PKG-FLT-UI",
    pricingType: "fixed",
    category: "mobile",
    badge: "Paket Gacor",
    title: "Flutter UI Slicing (3 Screen)",
    description:
      "Slicing 3 halaman UI aplikasi mobile Flutter modern dari desain Figma atau referensi untuk prototipe aplikasi.",
    price: 175000,
    unit: "per 3 screen",
    eta: "2 – 4 Hari",
    accentBg: "bg-sky",
    features: [
      "3 screen UI responsif dengan widget terstruktur",
      "Navigasi antar halaman & aset ikon terpasang",
      "Siap flutter run di emulator atau HP Android",
    ],
  },

  // === PAKET CUSTOM (HARGA VIA KALKULATOR & KONSULTASI ADMIN) ===
  {
    id: "web-fullstack",
    sku: "CST-WEB-FULLSTACK",
    pricingType: "custom",
    calcPreset: "web",
    category: "web",
    badge: "Paket Suka-Suka",
    title: "Web App Laravel, React & API",
    description:
      "Pengembangan aplikasi web dinamis lengkap dengan login/auth, database MySQL/PostgreSQL, dashboard admin, hingga REST API.",
    priceStart: 200000,
    unit: "tergantung fitur",
    eta: "2 – 7 Hari",
    accentBg: "bg-mint",
    features: [
      "Support PHP/Laravel, React, Node.js, atau Express",
      "Disertai file SQL database & panduan instalasi",
      "Gratis perbaikan bug sesuai brief awal",
    ],
  },
  {
    id: "mobile-flutter-app",
    sku: "CST-FLT-APP",
    pricingType: "custom",
    calcPreset: "flutter",
    category: "mobile",
    badge: "Paket Suka-Suka",
    title: "Aplikasi Flutter + API / Firebase",
    description:
      "Aplikasi mobile lengkap dengan state management (Provider/Riverpod/Bloc), koneksi REST API, atau Firebase Auth/Firestore.",
    priceStart: 250000,
    unit: "tergantung fitur",
    eta: "3 – 7 Hari",
    accentBg: "bg-sky",
    features: [
      "Clean folder structure & integrasi backend/API",
      "Bisa build APK siap demo di HP Android",
      "Dokumentasi alur screen & API untuk tim",
    ],
  },
  {
    id: "python-ml-custom",
    sku: "CST-PY-ML",
    pricingType: "custom",
    calcPreset: "python-ml",
    category: "python-ml",
    badge: "Paket Suka-Suka",
    title: "Machine Learning & Data Pipeline",
    description:
      "EDA, preprocessing, training & evaluasi model (Scikit-Learn, TensorFlow, PyTorch, YOLO) sesuai dataset kebutuhan proyek.",
    priceStart: 225000,
    unit: "per eksperimen",
    eta: "2 – 6 Hari",
    accentBg: "bg-lavender",
    features: [
      "File .ipynb rapi siap run di Google Colab",
      "Grafik metrik (Accuracy, F1-Score, Confusion Matrix)",
      "Ringkasan interpretasi hasil & dokumentasi model",
    ],
  },
  {
    id: "arduino-iot-custom",
    sku: "CST-ARD-IOT",
    pricingType: "custom",
    calcPreset: "arduino-cpp",
    category: "arduino-cpp",
    badge: "Paket Suka-Suka",
    title: "Sistem IoT Multi-Sensor & ESP32",
    description:
      "Prototipe IoT C++ untuk ESP32/ESP8266/Arduino dengan banyak sensor, kontrol relay/servo, serta kirim data ke Blynk/Web/MQTT.",
    priceStart: 165000,
    unit: "tergantung modul",
    eta: "2 – 6 Hari",
    accentBg: "bg-tangerine",
    features: [
      "Integrasi multi-sensor, OLED/LCD & koneksi Wi-Fi",
      "Sketch .ino modular + skema wiring lengkap",
      "Sesi bantuan troubleshooting saat uji coba alat",
    ],
  },
];

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Pilih Gacor atau Suka-Suka",
    description:
      "Untuk Paket Gacor (harga pasti) bisa langsung klik Pesan Langsung. Untuk Paket Suka-Suka, hitung dulu estimasi biayanya di kalkulator.",
    bg: "bg-sun",
  },
  {
    step: "02",
    title: "Konfirmasi & Pembayaran",
    description:
      "Paket Gacor langsung dapat invoice pasti. Paket Suka-Suka dikonsultasikan dulu ke admin lalu DP 50% untuk masuk antrean.",
    bg: "bg-mint",
  },
  {
    step: "03",
    title: "Development & Testing",
    description:
      "Dikerjakan developer sesuai stack-nya. Kamu dapat update progress berkala beserta screenshot/video demo.",
    bg: "bg-sky",
  },
  {
    step: "04",
    title: "Demo, Serah Terima & Kelar",
    description:
      "Cek jalannya program sebelum serah terima final. Ada bug atau revisi fitur minor? Kami bantu bereskan plus jelasin alur kodenya!",
    bg: "bg-pink",
  },
];

export const TESTIMONIALS = [
  {
    name: "Fajar Ramadhan",
    role: "Junior Web Developer",
    tag: "Web Laravel & Inventori",
    quote:
      "Pembuatan web kasir & laporan stok dibantu dari struktur database sampai deploy lokal. Kodenya rapi dan gampang dipahami untuk dikembangkan lagi.",
    rating: 5,
    bg: "bg-white",
  },
  {
    name: "Salsa Putri",
    role: "Mobile & Data Enthusiast",
    tag: "Flutter & Machine Learning",
    quote:
      "Awalnya mentok integrasi REST API di Flutter sama tuning akurasi model Python di Colab. Di BantuIn. bukan cuma jadi, tapi dikasih walkthrough kodenya!",
    rating: 5,
    bg: "bg-sun",
  },
  {
    name: "Bagas Prakoso",
    role: "IoT Maker & Hardware Enthusiast",
    tag: "C++ & Arduino IDE",
    quote:
      "Program ESP32 + sensor DHT22 & relay sering error di library. Dibantu rapikan sketch C++-nya plus dikasih wiring diagram Wokwi yang langsung jalan.",
    rating: 5,
    bg: "bg-mint",
  },
];

export const FAQS = [
  {
    question: "Apa bedanya Paket Gacor dan Paket Suka-Suka?",
    answer:
      "Paket Gacor punya harga & deliverables yang sudah pasti (misal 1 halaman landing page atau 3 screen UI Flutter), sehingga bisa langsung dipesan tanpa ribet. Paket Suka-Suka dipakai untuk proyek berfitur dinamis (CRUD, API, ML dataset, IoT multi-sensor) yang biayanya bisa kamu atur lewat kalkulator & konsultasi admin.",
  },
  {
    question: "Apakah sudah termasuk hosting, domain, dan langsung online?",
    answer:
      'Website ini khusus untuk pengerjaan file project/source code-nya saja (siap dijalankan lokal atau di-deploy sendiri). Jika kamu ingin pemesanan website atau aplikasi yang sudah lengkap dengan hosting, domain, dan langsung online siap pakai, silakan kunjungi <a href="https://bindala.my.id" target="_blank" rel="noopener noreferrer" class="underline font-bold decoration-2">bindala.my.id</a>.',
  },
  {
    question:
      "Apakah saya mendapatkan dokumentasi dan penjelasan alur kodenya?",
    answer:
      "Pasti! Setiap source code kami lengkapi dengan komentar yang jelas serta panduan menjalankan program. Kamu juga bisa pilih tambahan sesi/video walkthrough alur kode agar mudah saat mempresentasikan atau memelihara aplikasinya.",
  },
  {
    question: "Untuk Arduino IDE, apakah harus kirim hardware fisik ke admin?",
    answer:
      "Tidak perlu. Kami bisa menulis sketch C++ (.ino) dan mengujinya lewat simulator seperti Wokwi atau Tinkercad, lengkap dengan panduan wiring pin. Jika kamu punya komponen fisik, kami juga bisa bantu debugging lewat video/foto rangkaian.",
  },
  {
    question: "Bagaimana jika program error saat dijalankan di perangkat saya?",
    answer:
      "Tenang! Kami sertakan panduan instalasi (versi PHP/Node/Flutter/Python atau library Arduino yang dipakai) dan siap bantu troubleshooting via chat atau remote sampai program berjalan normal di perangkatmu.",
  },
  {
    question: "Apakah privasi source code dan data proyek saya aman?",
    answer:
      "100% aman. Repository, dataset, maupun detail proyek milikmu bersifat rahasia dan tidak akan dipublikasikan atau dibagikan ke pihak lain.",
  },
];

export const CALCULATOR_CONFIG = {
  levels: [
    {
      id: "santuy",
      label: "Santuy / Pribadi",
      multiplier: 1.0,
      basePrice: 35000,
    },
    {
      id: "ngebut",
      label: "Ngebut / Bisnis & UMKM",
      multiplier: 1.35,
      basePrice: 65000,
    },
    {
      id: "pro-max",
      label: "Pro Max / Sistem Kompleks",
      multiplier: 2.0,
      basePrice: 200000,
    },
  ],
  taskTypes: [
    {
      id: "web",
      label: "Web Dev (HTML/JS/Laravel/React)",
      unitLabel: "Halaman / Fitur",
      unitPrice: 25000,
      min: 1,
      max: 20,
      defaultVol: 4,
    },
    {
      id: "flutter",
      label: "Mobile App Flutter (UI / API)",
      unitLabel: "Screen / Fitur",
      unitPrice: 35000,
      min: 1,
      max: 20,
      defaultVol: 4,
    },
    {
      id: "python-ml",
      label: "Python / Machine Learning",
      unitLabel: "Modul / Model",
      unitPrice: 45000,
      min: 1,
      max: 12,
      defaultVol: 2,
    },
    {
      id: "arduino-cpp",
      label: "C++ / Sketch Arduino IDE & IoT",
      unitLabel: "Sensor / Modul",
      unitPrice: 30000,
      min: 1,
      max: 12,
      defaultVol: 3,
    },
  ],
  urgencies: [
    {
      id: "reguler",
      label: "Reguler (3–5 Hari)",
      multiplier: 1.0,
      daysText: "3 – 5 Hari",
    },
    {
      id: "kilat",
      label: "Kilat (1–2 Hari)",
      multiplier: 1.3,
      daysText: "1 – 2 Hari",
    },
    {
      id: "super-kilat",
      label: "Prioritas (< 24 Jam)",
      multiplier: 1.6,
      daysText: "6 – 24 Jam",
    },
  ],
  extras: [
    {
      id: "readme",
      label: "Komentar Kode & README Setup Lengkap",
      price: 20000,
    },
    {
      id: "walkthrough",
      label: "Video / Sesi Penjelasan Alur Kode",
      price: 35000,
    },
    {
      id: "deploy-sim",
      label: "Simulasi Wokwi / Hosting Demo Online",
      price: 30000,
    },
  ],
};
