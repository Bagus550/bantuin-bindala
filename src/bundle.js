(() => {
  var L = {
      name: "BantuIn.",
      entityName: "Bindala Tech",
      tagline:
        "Partner Pengembangan Web, Mobile Flutter, Python/AI & Solusi IoT",
      email: "admin@bindala.my.id",
      whatsappNumber: "6283116031192",
      whatsappDisplay: "0831-1603-1192",
      instagramHandle: "@bantuin.coding",
      operatingHours: "Setiap Hari \u2022 08.00 \u2013 23.00 WIB",
    },
    I = {
      activeProvider: "manual_wa",
      currency: "IDR",
      apiEndpoint: "/api/checkout",
    },
    M = [
      { id: "all", label: "Semua Layanan", icon: "sparkles" },
      { id: "web", label: "Web Dev", icon: "globe" },
      { id: "mobile", label: "Mobile Flutter", icon: "smartphone" },
      { id: "python-ml", label: "Python & AI", icon: "cpu" },
      { id: "arduino-cpp", label: "C++ & Arduino", icon: "circuit" },
    ],
    T = [
      {
        id: "pkg-py-basic",
        sku: "PKG-PY-BASIC",
        pricingType: "fixed",
        category: "python-ml",
        badge: "Paket Gacor",
        title: "Python Automation & Scripting",
        description:
          "Paket siap pesan untuk pembuatan script otomasi data, pengolahan file CSV/Excel, atau modul utilitas Python.",
        price: 65e3,
        unit: "per paket modul",
        eta: "1 \u2013 2 Hari",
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
        price: 85e3,
        unit: "per 1 halaman",
        eta: "1 \u2013 2 Hari",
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
          "Program C++ Arduino (.ino) untuk prototipe rangkaian dasar 1\u20132 sensor/aktuator lengkap dengan simulasi Wokwi.",
        price: 95e3,
        unit: "per rangkaian",
        eta: "1 \u2013 3 Hari",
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
        price: 175e3,
        unit: "per 3 screen",
        eta: "2 \u2013 4 Hari",
        accentBg: "bg-sky",
        features: [
          "3 screen UI responsif dengan widget terstruktur",
          "Navigasi antar halaman & aset ikon terpasang",
          "Siap flutter run di emulator atau HP Android",
        ],
      },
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
        priceStart: 2e5,
        unit: "tergantung fitur",
        eta: "2 \u2013 7 Hari",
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
        priceStart: 25e4,
        unit: "tergantung fitur",
        eta: "3 \u2013 7 Hari",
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
        priceStart: 225e3,
        unit: "per eksperimen",
        eta: "2 \u2013 6 Hari",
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
        priceStart: 165e3,
        unit: "tergantung modul",
        eta: "2 \u2013 6 Hari",
        accentBg: "bg-tangerine",
        features: [
          "Integrasi multi-sensor, OLED/LCD & koneksi Wi-Fi",
          "Sketch .ino modular + skema wiring lengkap",
          "Sesi bantuan troubleshooting saat uji coba alat",
        ],
      },
    ],
    B = [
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
    ],
    j = [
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
    ],
    O = [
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
        question:
          "Untuk Arduino IDE, apakah harus kirim hardware fisik ke admin?",
        answer:
          "Tidak perlu. Kami bisa menulis sketch C++ (.ino) dan mengujinya lewat simulator seperti Wokwi atau Tinkercad, lengkap dengan panduan wiring pin. Jika kamu punya komponen fisik, kami juga bisa bantu debugging lewat video/foto rangkaian.",
      },
      {
        question:
          "Bagaimana jika program error saat dijalankan di perangkat saya?",
        answer:
          "Tenang! Kami sertakan panduan instalasi (versi PHP/Node/Flutter/Python atau library Arduino yang dipakai) dan siap bantu troubleshooting via chat atau remote sampai program berjalan normal di perangkatmu.",
      },
      {
        question: "Apakah privasi source code dan data proyek saya aman?",
        answer:
          "100% aman. Repository, dataset, maupun detail proyek milikmu bersifat rahasia dan tidak akan dipublikasikan atau dibagikan ke pihak lain.",
      },
    ],
    h = {
      levels: [
        {
          id: "santuy",
          label: "Santuy / Pribadi",
          multiplier: 1,
          basePrice: 35e3,
        },
        {
          id: "ngebut",
          label: "Ngebut / Bisnis & UMKM",
          multiplier: 1.35,
          basePrice: 65e3,
        },
        {
          id: "pro-max",
          label: "Pro Max / Sistem Kompleks",
          multiplier: 2,
          basePrice: 2e5,
        },
      ],
      taskTypes: [
        {
          id: "web",
          label: "Web Dev (HTML/JS/Laravel/React)",
          unitLabel: "Halaman / Fitur",
          unitPrice: 25e3,
          min: 1,
          max: 20,
          defaultVol: 4,
        },
        {
          id: "flutter",
          label: "Mobile App Flutter (UI / API)",
          unitLabel: "Screen / Fitur",
          unitPrice: 35e3,
          min: 1,
          max: 20,
          defaultVol: 4,
        },
        {
          id: "python-ml",
          label: "Python / Machine Learning",
          unitLabel: "Modul / Model",
          unitPrice: 45e3,
          min: 1,
          max: 12,
          defaultVol: 2,
        },
        {
          id: "arduino-cpp",
          label: "C++ / Sketch Arduino IDE & IoT",
          unitLabel: "Sensor / Modul",
          unitPrice: 3e4,
          min: 1,
          max: 12,
          defaultVol: 3,
        },
      ],
      urgencies: [
        {
          id: "reguler",
          label: "Reguler (3\u20135 Hari)",
          multiplier: 1,
          daysText: "3 \u2013 5 Hari",
        },
        {
          id: "kilat",
          label: "Kilat (1\u20132 Hari)",
          multiplier: 1.3,
          daysText: "1 \u2013 2 Hari",
        },
        {
          id: "super-kilat",
          label: "Prioritas (< 24 Jam)",
          multiplier: 1.6,
          daysText: "6 \u2013 24 Jam",
        },
      ],
      extras: [
        {
          id: "readme",
          label: "Komentar Kode & README Setup Lengkap",
          price: 2e4,
        },
        {
          id: "walkthrough",
          label: "Video / Sesi Penjelasan Alur Kode",
          price: 35e3,
        },
        {
          id: "deploy-sim",
          label: "Simulasi Wokwi / Hosting Demo Online",
          price: 3e4,
        },
      ],
    };
  function q() {
    let e = document.getElementById("mobile-menu-toggle"),
      t = document.getElementById("mobile-menu");
    if (!e || !t) return;
    let o = (a = !1) => {
      let l = t.classList.contains("hidden"),
        c = a ? !1 : l;
      (t.classList.toggle("hidden", !c),
        e.setAttribute("aria-expanded", String(c)));
    };
    (e.addEventListener("click", () => o(!1)),
      t.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => o(!0));
      }));
  }
  function y(e) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(e);
  }
  function D({
    levelId: e,
    taskTypeId: t,
    volume: o,
    urgencyId: a,
    extraIds: l = [],
  }) {
    let c = h.levels.find((k) => k.id === e) || h.levels[0],
      s = h.taskTypes.find((k) => k.id === t) || h.taskTypes[0],
      p = h.urgencies.find((k) => k.id === a) || h.urgencies[0],
      b = Math.max(s.min, Math.min(s.max, Number(o) || s.defaultVol)),
      m = l.reduce((k, w) => {
        let S = h.extras.find((d) => d.id === w);
        return k + (S ? S.price : 0);
      }, 0),
      r = (c.basePrice + b * s.unitPrice) * c.multiplier * p.multiplier,
      g = Math.round((r + m) / 5e3) * 5e3,
      i = Math.max(25e3, Math.round((g * 0.9) / 5e3) * 5e3),
      n = Math.round((g * 1.1) / 5e3) * 5e3,
      u = l.map((k) => h.extras.find((w) => w.id === k)?.label).filter(Boolean),
      x = [
        `Skala: ${c.label}`,
        `Jenis: ${s.label} (${b} ${s.unitLabel})`,
        `Urgensi: ${p.label}`,
        u.length > 0 ? `Tambahan: ${u.join(", ")}` : null,
        `Estimasi: ${y(i)} \u2013 ${y(n)}`,
      ]
        .filter(Boolean)
        .join(" | ");
    return {
      minPrice: i,
      maxPrice: n,
      estimatedDays: p.daysText,
      summaryText: x,
      unitLabel: s.unitLabel,
    };
  }
  var F = {
    sparkles:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 shrink-0" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>',
    globe:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 shrink-0" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    smartphone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 shrink-0" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
    cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 shrink-0" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3"/><path d="M15 1v3"/><path d="M9 20v3"/><path d="M15 20v3"/><path d="M20 9h3"/><path d="M20 14h3"/><path d="M1 9h3"/><path d="M1 14h3"/></svg>',
    circuit:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 shrink-0" aria-hidden="true"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
    clock:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5 shrink-0" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5 shrink-0" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    close:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 shrink-0" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" class="w-4 h-4 shrink-0" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  };
  function E(e, t = "") {
    let o = F[e] || F.sparkles;
    return t ? o.replace('class="', `class="${t} `) : o;
  }
  function H({ onCheckoutFixed: e, onCalculateCustom: t, onConsultCustom: o }) {
    let a = document.getElementById("service-filters"),
      l = document.getElementById("service-grid"),
      c = document.getElementById("service-modal"),
      s = document.getElementById("service-modal-content");
    if (!a || !l) return;
    let p = "all",
      b = () => {
        ((a.innerHTML = M.map((i) => {
          let n = i.id === p,
            u = n
              ? "bg-ink text-sun translate-x-[2px] translate-y-[2px] shadow-[2px_2px_0px_#121212]"
              : "bg-white text-ink hover:bg-sun";
          return `
        <button
          type="button"
          data-category="${i.id}"
          class="nb-btn px-4 py-2.5 font-display font-bold text-sm md:text-base flex items-center gap-2 ${u}"
          aria-pressed="${n}"
        >
          ${E(i.icon)}
          <span>${i.label}</span>
        </button>
      `;
        }).join("")),
          a.querySelectorAll("button[data-category]").forEach((i) => {
            i.addEventListener("click", () => {
              ((p = i.dataset.category), b(), g());
            });
          }));
      },
      m = (i) => {
        if (!c || !s) return;
        let n = i.pricingType === "fixed",
          u = n ? "Paket Gacor" : "Mulai Dari",
          x = y(n ? i.price : i.priceStart),
          k = n ? "Checkout" : "Estimasi Harga";
        ((s.innerHTML = `
      <div class="flex items-start justify-between gap-4 mb-4">
        <div class="flex flex-wrap items-center gap-2">
          <span class="inline-block px-3 py-1 text-xs font-mono font-bold uppercase nb-border ${i.accentBg}">
            ${i.badge}
          </span>
          <span class="inline-block px-2.5 py-1 text-xs font-mono font-bold nb-border bg-paper">
            ${i.sku}
          </span>
        </div>
        <button
          type="button"
          id="close-service-modal"
          class="nb-btn bg-white w-9 h-9 font-mono font-bold text-lg flex items-center justify-center"
          aria-label="Tutup detail layanan"
        >
          ${E("close")}
        </button>
      </div>
      <h3 class="font-display font-bold text-2xl md:text-3xl mb-3">${i.title}</h3>
      <p class="text-sm md:text-base text-ink/85 leading-relaxed mb-5">${i.description}</p>
      <div class="nb-border bg-paper p-4 mb-5">
        <p class="font-mono text-xs uppercase font-bold mb-2">Yang Kamu Dapatkan:</p>
        <ul class="space-y-2">
          ${i.features
            .map(
              (w) => `
              <li class="flex items-start gap-2.5 text-sm font-medium">
                <span class="inline-flex items-center justify-center w-5 h-5 bg-mint nb-border shrink-0 mt-0.5">${E("check")}</span>
                <span>${w}</span>
              </li>
            `,
            )
            .join("")}
        </ul>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-4 pt-2 border-t-2 border-dashed border-ink/30">
        <div>
          <span class="block text-xs font-mono uppercase text-ink/70">${u}</span>
          <span class="font-display font-bold text-2xl">${x}</span>
          <span class="text-xs font-mono text-ink/75">/ ${i.unit}</span>
        </div>
        <button
          type="button"
          id="modal-pick-service"
          class="nb-btn ${n ? "bg-mint" : "bg-sun"} px-5 py-3 font-display font-bold text-base"
        >
          ${k}
        </button>
      </div>
    `),
          c.classList.remove("hidden"),
          c.classList.add("flex"),
          document
            .getElementById("close-service-modal")
            ?.addEventListener("click", r),
          document
            .getElementById("modal-pick-service")
            ?.addEventListener("click", () => {
              (r(), n ? e?.(i) : t?.(i));
            }));
      },
      r = () => {
        c && (c.classList.add("hidden"), c.classList.remove("flex"));
      };
    c &&
      (c.addEventListener("click", (i) => {
        i.target === c && r();
      }),
      document.addEventListener("keydown", (i) => {
        i.key === "Escape" && !c.classList.contains("hidden") && r();
      }));
    let g = () => {
      let i = p === "all" ? T : T.filter((n) => n.category === p);
      ((l.innerHTML = i
        .map((n) => {
          let u = n.pricingType === "fixed",
            x = u ? "Paket Gacor" : "Mulai dari",
            k = y(u ? n.price : n.priceStart),
            w = u
              ? `
            <button
              type="button"
              data-detail-id="${n.id}"
              class="nb-btn bg-white px-3 py-2 font-display font-bold text-xs md:text-sm"
            >
              Detail
            </button>
            <button
              type="button"
              data-checkout-id="${n.id}"
              class="nb-btn bg-mint px-3.5 py-2 font-display font-bold text-xs md:text-sm"
            >
              Checkout
            </button>
          `
              : `
            <button
              type="button"
              data-calc-id="${n.id}"
              class="nb-btn bg-white px-3 py-2 font-display font-bold text-xs md:text-sm"
            >
              Hitung Harga
            </button>
            <button
              type="button"
              data-consult-id="${n.id}"
              class="nb-btn bg-sun px-3.5 py-2 font-display font-bold text-xs md:text-sm"
            >
              Konsultasi
            </button>
          `;
          return `
        <article class="nb-card nb-card-interactive bg-white flex flex-col justify-between overflow-hidden nb-pop-in">
          <div>
            <div class="${n.accentBg} px-5 py-3 border-b-[3px] border-ink flex items-center justify-between gap-2">
              <span class="font-mono text-xs font-bold uppercase tracking-wide">${n.badge}</span>
              <span class="bg-white nb-border px-2 py-0.5 font-mono text-xs font-bold inline-flex items-center gap-1.5">${E("clock")}<span>${n.eta}</span></span>
            </div>
            <div class="p-5">
              <h3 class="font-display font-bold text-xl mb-2">${n.title}</h3>
              <p class="text-sm text-ink/80 leading-relaxed mb-4">${n.description}</p>
              <ul class="space-y-1.5 mb-4">
                ${n.features
                  .map(
                    (S) => `
                    <li class="text-xs md:text-sm font-medium flex items-start gap-2">
                      <span class="font-bold text-ink">\u25AA</span>
                      <span>${S}</span>
                    </li>
                  `,
                  )
                  .join("")}
              </ul>
            </div>
          </div>
          <div class="px-5 py-4 bg-paper border-t-[3px] border-ink flex items-center justify-between gap-3">
            <div>
              <span class="block font-mono text-[11px] uppercase text-ink/70">${x}</span>
              <span class="font-display font-bold text-lg">${k}</span>
            </div>
            <div class="flex items-center gap-2">
              ${w}
            </div>
          </div>
        </article>
      `;
        })
        .join("")),
        l.querySelectorAll("button[data-detail-id]").forEach((n) => {
          n.addEventListener("click", () => {
            let u = T.find((x) => x.id === n.dataset.detailId);
            u && m(u);
          });
        }),
        l.querySelectorAll("button[data-checkout-id]").forEach((n) => {
          n.addEventListener("click", () => {
            let u = T.find((x) => x.id === n.dataset.checkoutId);
            u && e?.(u);
          });
        }),
        l.querySelectorAll("button[data-calc-id]").forEach((n) => {
          n.addEventListener("click", () => {
            let u = T.find((x) => x.id === n.dataset.calcId);
            u && t?.(u);
          });
        }),
        l.querySelectorAll("button[data-consult-id]").forEach((n) => {
          n.addEventListener("click", () => {
            let u = T.find((x) => x.id === n.dataset.consultId);
            u && o?.(u);
          });
        }));
    };
    (b(), g());
  }
  function N({ onApplyEstimate: e }) {
    let t = document.getElementById("calc-levels"),
      o = document.getElementById("calc-task-type"),
      a = document.getElementById("calc-volume"),
      l = document.getElementById("calc-volume-label"),
      c = document.getElementById("calc-volume-value"),
      s = document.getElementById("calc-urgencies"),
      p = document.getElementById("calc-extras"),
      b = document.getElementById("calc-price-range"),
      m = document.getElementById("calc-eta"),
      r = document.getElementById("calc-summary-text"),
      g = document.getElementById("calc-apply-btn");
    if (!t || !o || !a) return;
    let i = {
        levelId: h.levels[1].id,
        taskTypeId: h.taskTypes[0].id,
        volume: h.taskTypes[0].defaultVol,
        urgencyId: h.urgencies[0].id,
        extraIds: [],
      },
      n = null,
      u = () => {
        ((t.innerHTML = h.levels
          .map((d) => {
            let f = d.id === i.levelId;
            return `
        <button
          type="button"
          data-level="${d.id}"
          class="nb-btn px-3 py-2.5 text-xs sm:text-sm font-display font-bold ${f ? "bg-sun text-ink" : "bg-white text-ink hover:bg-paper"}"
        >
          ${d.label}
        </button>
      `;
          })
          .join("")),
          t.querySelectorAll("button[data-level]").forEach((d) => {
            d.addEventListener("click", () => {
              ((i.levelId = d.dataset.level), u(), S());
            });
          }));
      },
      x = () => {
        ((o.innerHTML = h.taskTypes
          .map((d) => `<option value="${d.id}">${d.label}</option>`)
          .join("")),
          (o.value = i.taskTypeId),
          o.addEventListener("change", (d) => {
            i.taskTypeId = d.target.value;
            let f = h.taskTypes.find(($) => $.id === i.taskTypeId);
            (f &&
              ((a.min = f.min),
              (a.max = f.max),
              (i.volume = f.defaultVol),
              (a.value = f.defaultVol)),
              S());
          }));
      },
      k = () => {
        ((s.innerHTML = h.urgencies
          .map((d) => {
            let f = d.id === i.urgencyId;
            return `
        <button
          type="button"
          data-urgency="${d.id}"
          class="nb-btn px-3 py-2.5 text-xs sm:text-sm font-display font-bold ${f ? "bg-mint text-ink" : "bg-white text-ink hover:bg-paper"}"
        >
          ${d.label}
        </button>
      `;
          })
          .join("")),
          s.querySelectorAll("button[data-urgency]").forEach((d) => {
            d.addEventListener("click", () => {
              ((i.urgencyId = d.dataset.urgency), k(), S());
            });
          }));
      },
      w = () => {
        ((p.innerHTML = h.extras
          .map(
            (d) => `
        <label class="flex items-center justify-between gap-3 p-3 bg-white nb-border cursor-pointer hover:bg-paper transition-colors">
          <span class="flex items-center gap-2.5">
            <input
              type="checkbox"
              value="${d.id}"
              class="w-4 h-4 accent-ink cursor-pointer"
            />
            <span class="text-sm font-semibold">${d.label}</span>
          </span>
          <span class="font-mono text-xs font-bold bg-sun px-2 py-0.5 nb-border">+${y(d.price)}</span>
        </label>
      `,
          )
          .join("")),
          p.querySelectorAll('input[type="checkbox"]').forEach((d) => {
            d.addEventListener("change", () => {
              ((i.extraIds = Array.from(
                p.querySelectorAll('input[type="checkbox"]:checked'),
              ).map((f) => f.value)),
                S());
            });
          }));
      },
      S = () => {
        let d = h.taskTypes.find((f) => f.id === i.taskTypeId);
        (d &&
          ((a.min = d.min),
          (a.max = d.max),
          (l.textContent = `Perkiraan Jumlah (${d.unitLabel})`),
          (c.textContent = `${i.volume} ${d.unitLabel}`)),
          (n = D(i)),
          (b.textContent = `${y(n.minPrice)} \u2013 ${y(n.maxPrice)}`),
          (m.textContent = n.estimatedDays),
          (r.textContent = n.summaryText));
      };
    return (
      a.addEventListener("input", (d) => {
        ((i.volume = Number(d.target.value)), S());
      }),
      g?.addEventListener("click", () => {
        if (!n) return;
        let d = h.levels.find((f) => f.id === i.levelId);
        e?.({ estimate: n, levelLabel: d?.label || "Ngebut / Bisnis & UMKM" });
      }),
      u(),
      x(),
      k(),
      w(),
      S(),
      {
        selectTaskType(d) {
          let f = h.taskTypes.find(($) => $.id === d);
          f &&
            ((i.taskTypeId = f.id),
            (o.value = f.id),
            (a.min = f.min),
            (a.max = f.max),
            (i.volume = f.defaultVol),
            (a.value = f.defaultVol),
            S());
        },
      }
    );
  }
  function R() {
    let e = document.getElementById("faq-list");
    if (!e) return;
    e.innerHTML = O.map(
      (o, a) => `
    <div class="nb-card bg-white overflow-hidden">
      <button
        type="button"
        class="faq-trigger w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-display font-bold text-base md:text-lg hover:bg-sun/40 transition-colors cursor-pointer"
        aria-expanded="${a === 0 ? "true" : "false"}"
        data-faq-index="${a}"
      >
        <span>${o.question}</span>
        <span class="faq-icon w-8 h-8 nb-border bg-sun flex items-center justify-center font-mono font-bold text-lg shrink-0">
          ${a === 0 ? "\u2212" : "+"}
        </span>
      </button>
      <div class="faq-panel px-5 pb-4 pt-1 text-sm md:text-base text-ink/85 leading-relaxed border-t-2 border-dashed border-ink/20 ${a === 0 ? "" : "hidden"}">
        ${o.answer}
      </div>
    </div>
  `,
    ).join("");
    let t = e.querySelectorAll(".faq-trigger");
    t.forEach((o) => {
      o.addEventListener("click", () => {
        let a = o.nextElementSibling,
          l = o.querySelector(".faq-icon"),
          c = o.getAttribute("aria-expanded") === "true";
        (t.forEach((s) => {
          if (s !== o) {
            (s.setAttribute("aria-expanded", "false"),
              s.nextElementSibling?.classList.add("hidden"));
            let p = s.querySelector(".faq-icon");
            p && (p.textContent = "+");
          }
        }),
          o.setAttribute("aria-expanded", String(!c)),
          a?.classList.toggle("hidden", c),
          l && (l.textContent = c ? "+" : "\u2212"));
      });
    });
  }
  function C(e) {
    let t = {};
    return (
      (!e.name || e.name.trim().length < 2) &&
        (t.name = "Nama minimal 2 karakter ya."),
      (!e.contact || e.contact.trim().length < 6) &&
        (t.contact =
          "Masukkan nomor WhatsApp atau username Telegram yang aktif."),
      e.level || (t.level = "Pilih skala proyek terlebih dahulu."),
      (!e.subject || e.subject.trim().length < 3) &&
        (t.subject = "Tuliskan tech stack atau topik proyek pemrograman."),
      e.deadline || (t.deadline = "Tentukan tanggal/waktu deadline."),
      { valid: Object.keys(t).length === 0, errors: t }
    );
  }
  function P(e) {
    let t = [
      `Halo admin *${L.name}*! Saya mau konsultasi proyek coding:`,
      "",
      `\u2022 *Nama:* ${e.name.trim()}`,
      `\u2022 *Kontak:* ${e.contact.trim()}`,
      `\u2022 *Skala Proyek:* ${e.level}`,
      `\u2022 *Stack / Topik:* ${e.subject.trim()}`,
      `\u2022 *Target Selesai:* ${e.deadline}`,
    ];
    return (
      e.serviceInterest &&
        t.push(`\u2022 *Layanan Dipilih:* ${e.serviceInterest}`),
      e.estimateSummary &&
        t.push(`\u2022 *Catatan Kalkulator:* ${e.estimateSummary}`),
      e.notes &&
        e.notes.trim() &&
        t.push(`\u2022 *Detail Tambahan:* ${e.notes.trim()}`),
      t.push("", "Mohon info ketersediaan tutornya ya. Terima kasih!"),
      t.join(`
`)
    );
  }
  function K(e) {
    let t = P(e);
    return `https://wa.me/${L.whatsappNumber}?text=${encodeURIComponent(t)}`;
  }
  var A = null;
  function v(e, t = "success") {
    let o = document.getElementById("nb-toast-container");
    if (!o) return;
    let a = { success: "bg-mint", info: "bg-sun", warning: "bg-pink" },
      l = a[t] || a.success;
    ((o.innerHTML = `
    <div class="nb-card ${l} px-4 py-3 flex items-center gap-3 max-w-sm nb-pop-in" role="status" aria-live="polite">
      <span class="inline-flex items-center justify-center w-7 h-7 bg-white nb-border font-mono font-bold text-sm shrink-0">!</span>
      <p class="text-sm font-bold text-ink leading-snug">${e}</p>
    </div>
  `),
      A && clearTimeout(A),
      (A = setTimeout(() => {
        o.innerHTML = "";
      }, 3500)));
  }
  function U() {
    let e = document.getElementById("order-form"),
      t = document.getElementById("wa-preview-text"),
      o = document.getElementById("copy-order-btn"),
      a = document.getElementById("order-estimate-summary"),
      l = document.getElementById("order-selected-badge"),
      c = document.getElementById("order-service-interest");
    if (!e) return;
    let s = () => ({
        name: e.elements.name.value,
        contact: e.elements.contact.value,
        level: e.elements.level.value,
        subject: e.elements.subject.value,
        deadline: e.elements.deadline.value,
        notes: e.elements.notes.value,
        serviceInterest: c?.value || "",
        estimateSummary: a?.value || "",
      }),
      p = () => {
        e.querySelectorAll("[data-error-for]").forEach((r) => {
          ((r.textContent = ""), r.classList.add("hidden"));
        });
      },
      b = (r) => {
        Object.entries(r).forEach(([g, i]) => {
          let n = e.querySelector(`[data-error-for="${g}"]`);
          n && ((n.textContent = i), n.classList.remove("hidden"));
        });
      },
      m = () => {
        if (!t) return;
        let r = s();
        if (!r.name && !r.subject) {
          t.textContent =
            "Isi form di samping untuk melihat preview pesan konsultasi WhatsApp otomatis kamu di sini...";
          return;
        }
        t.textContent = P({
          ...r,
          name: r.name || "Nama Kamu",
          contact: r.contact || "08xxxxxxxxxx",
          subject: r.subject || "Tech Stack / Topik Proyek",
          deadline: r.deadline || "Segera",
        });
      };
    return (
      e.addEventListener("input", () => {
        (p(), m());
      }),
      e.addEventListener("submit", (r) => {
        (r.preventDefault(), p());
        let g = s(),
          { valid: i, errors: n } = C(g);
        if (!i) {
          (b(n), v("Lengkapi dulu kolom yang masih merah ya!", "warning"));
          return;
        }
        let u = K(g);
        (v("Brief siap! Membuka WhatsApp admin...", "success"),
          window.open(u, "_blank", "noopener,noreferrer"));
      }),
      o?.addEventListener("click", async () => {
        let r = s(),
          { valid: g, errors: i } = C(r);
        if (!g) {
          (b(i), v("Isi data wajib dulu sebelum menyalin pesan.", "warning"));
          return;
        }
        try {
          (await navigator.clipboard.writeText(P(r)),
            v("Teks konsultasi berhasil disalin ke clipboard!", "info"));
        } catch {
          v(
            "Gagal menyalin otomatis. Kamu bisa salin manual dari kotak preview.",
            "warning",
          );
        }
      }),
      m(),
      {
        prefillService(r) {
          (c && (c.value = r),
            l &&
              ((l.textContent = `Layanan: ${r}`), l.classList.remove("hidden")),
            m(),
            document
              .getElementById("konsultasi")
              ?.scrollIntoView({ behavior: "smooth" }),
            v(`"${r}" dipilih! Lengkapi brief di bawah ya.`, "info"));
        },
        prefillEstimate({ estimateSummary: r, levelLabel: g }) {
          if ((a && (a.value = r), g && e.elements.level)) {
            let i = Array.from(e.elements.level.options).find(
              (n) =>
                g.toLowerCase().includes(n.value.toLowerCase()) ||
                n.value.toLowerCase().includes(g.toLowerCase().split(" ")[0]),
            );
            i && (e.elements.level.value = i.value);
          }
          (m(),
            document
              .getElementById("konsultasi")
              ?.scrollIntoView({ behavior: "smooth" }),
            v("Estimasi kalkulator berhasil dimasukkan ke form!", "success"));
        },
      }
    );
  }
  function Q(e) {
    let t = [
      `Halo admin *${L.name}*! Saya ingin *Pesan Langsung (Harga Tetap)*:`,
      "",
      `\u2022 *Order ID:* ${e.orderId}`,
      `\u2022 *SKU Paket:* ${e.sku}`,
      `\u2022 *Produk:* ${e.title}`,
      `\u2022 *Total Harga:* ${y(e.totalAmount)}`,
      "",
      `\u2022 *Nama:* ${e.customer.name}`,
      `\u2022 *Kontak:* ${e.customer.contact}`,
      `\u2022 *Deadline:* ${e.customer.deadline}`,
    ];
    return (
      e.customer.notes && t.push(`\u2022 *Catatan/Brief:* ${e.customer.notes}`),
      t.push(
        "",
        "Mohon kirimkan QRIS / rekening pembayaran untuk Order ID di atas. Terima kasih!",
      ),
      `https://wa.me/${L.whatsappNumber}?text=${encodeURIComponent(
        t.join(`
`),
      )}`
    );
  }
  var G = {
    async manual_wa(e) {
      return {
        provider: "manual_wa",
        mode: "redirect",
        orderId: e.orderId,
        redirectUrl: Q(e),
        message:
          "Invoice pesanan dibuat! Membuka WhatsApp admin untuk konfirmasi pembayaran.",
      };
    },
    async external_gateway(e) {
      let t = await fetch(I.apiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(e),
      });
      if (!t.ok) throw new Error(`Gateway error (${t.status})`);
      let o = await t.json();
      return {
        provider: I.activeProvider,
        mode: o.snapToken ? "snap_popup" : "redirect",
        orderId: e.orderId,
        snapToken: o.snapToken || null,
        redirectUrl: o.paymentUrl || o.invoiceUrl || null,
        message: "Sesi pembayaran gateway siap.",
      };
    },
  };
  async function W(e) {
    let t = I.activeProvider;
    return (G[t] || G.external_gateway)(e);
  }
  function z() {
    let e = new Date(),
      t = [
        e.getFullYear(),
        String(e.getMonth() + 1).padStart(2, "0"),
        String(e.getDate()).padStart(2, "0"),
      ].join(""),
      o = String(Math.floor(1e3 + Math.random() * 9e3));
    return `BNT-${t}-${o}`;
  }
  function _(e) {
    let t = {};
    return (
      (!e.name || e.name.trim().length < 2) &&
        (t.name = "Nama minimal 2 karakter."),
      (!e.contact || e.contact.trim().length < 6) &&
        (t.contact =
          "Masukkan No. WhatsApp atau email aktif untuk pengiriman file."),
      (!e.deadline || e.deadline.trim().length < 2) &&
        (t.deadline = "Isi target deadline pengerjaan."),
      { valid: Object.keys(t).length === 0, errors: t }
    );
  }
  function X(e, t, o = 1) {
    let a = Math.max(1, Number(o) || 1),
      l = Number(e.price) || 0;
    return {
      orderId: z(),
      sku: e.sku || e.id.toUpperCase(),
      productId: e.id,
      title: e.title,
      pricingType: "fixed",
      unitPrice: l,
      quantity: a,
      totalAmount: l * a,
      currency: I.currency,
      paymentProvider: I.activeProvider,
      status: "pending_payment",
      customer: {
        name: t.name.trim(),
        contact: t.contact.trim(),
        deadline: t.deadline.trim(),
        notes: (t.notes || "").trim(),
      },
      createdAt: new Date().toISOString(),
    };
  }
  async function V(e, t, o = 1) {
    let a = X(e, t, o),
      l = await W(a);
    return { orderDraft: a, paymentResult: l };
  }
  function Y() {
    let e = document.getElementById("checkout-modal"),
      t = document.getElementById("checkout-modal-content");
    if (!e || !t) return null;
    let o = null,
      a = 1,
      l = () => {
        (e.classList.add("hidden"), e.classList.remove("flex"), (o = null));
      };
    (e.addEventListener("click", (s) => {
      s.target === e && l();
    }),
      document.addEventListener("keydown", (s) => {
        s.key === "Escape" && !e.classList.contains("hidden") && l();
      }));
    let c = (s) => {
      let p = (Number(s.price) || 0) * a;
      ((t.innerHTML = `
      <div class="flex items-start justify-between gap-4 mb-4">
        <div class="flex flex-wrap items-center gap-2">
          <span class="inline-block px-3 py-1 text-xs font-mono font-bold uppercase nb-border bg-mint">
            Paket Gacor
          </span>
          <span class="inline-block px-2.5 py-1 text-xs font-mono font-bold nb-border bg-paper">
            SKU: ${s.sku}
          </span>
        </div>
        <button
          type="button"
          id="close-checkout-modal"
          class="nb-btn bg-white w-9 h-9 flex items-center justify-center"
          aria-label="Tutup modal checkout"
        >
          ${E("close")}
        </button>
      </div>

      <h3 class="font-display font-bold text-2xl mb-1">${s.title}</h3>
      <p class="text-xs font-mono text-ink/75 mb-4">Estimasi pengerjaan: ${s.eta} \u2022 ${s.unit}</p>

      <div class="nb-border bg-paper p-3.5 mb-4">
        <p class="font-mono text-[11px] uppercase font-bold mb-2">Yang Kamu Dapatkan:</p>
        <ul class="space-y-1.5">
          ${s.features
            .map(
              (r) => `
            <li class="flex items-start gap-2 text-xs sm:text-sm font-medium">
              <span class="inline-flex items-center justify-center w-4 h-4 bg-mint nb-border shrink-0 mt-0.5">${E("check")}</span>
              <span>${r}</span>
            </li>
          `,
            )
            .join("")}
        </ul>
      </div>

      <form id="checkout-form" class="space-y-3" novalidate>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label for="co-name" class="block font-display font-bold text-xs mb-1">Nama Panggilan *</label>
            <input id="co-name" name="name" type="text" placeholder="Contoh: Raka" class="nb-input w-full px-3 py-2 text-sm" />
            <p data-co-error="name" class="hidden text-xs font-bold text-red-600 mt-1"></p>
          </div>
          <div>
            <label for="co-contact" class="block font-display font-bold text-xs mb-1">No. WA / Email Aktif *</label>
            <input id="co-contact" name="contact" type="text" placeholder="0812xxxx / email" class="nb-input w-full px-3 py-2 text-sm" />
            <p data-co-error="contact" class="hidden text-xs font-bold text-red-600 mt-1"></p>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label for="co-deadline" class="block font-display font-bold text-xs mb-1">Target Deadline *</label>
            <input id="co-deadline" name="deadline" type="text" placeholder="Besok jam 19.00" class="nb-input w-full px-3 py-2 text-sm" />
            <p data-co-error="deadline" class="hidden text-xs font-bold text-red-600 mt-1"></p>
          </div>
          <div>
            <label class="block font-display font-bold text-xs mb-1">Jumlah Paket</label>
            <div class="flex items-center gap-2">
              <button type="button" id="co-qty-dec" class="nb-btn bg-white w-9 h-9 font-mono font-bold text-base">\u2212</button>
              <span id="co-qty-val" class="nb-border bg-white px-4 py-1.5 font-mono font-bold text-sm min-w-[3rem] text-center">${a}</span>
              <button type="button" id="co-qty-inc" class="nb-btn bg-white w-9 h-9 font-mono font-bold text-base">+</button>
            </div>
          </div>
        </div>

        <div>
          <label for="co-notes" class="block font-display font-bold text-xs mb-1">Catatan Singkat / Link Soal (Opsional)</label>
          <textarea id="co-notes" name="notes" rows="2" placeholder="Misal: pakai Tailwind CSS, atau sensor DHT22 + LCD I2C." class="nb-input w-full px-3 py-2 text-sm"></textarea>
        </div>

        <div class="pt-3 border-t-2 border-dashed border-ink/30 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span class="block text-[11px] font-mono uppercase text-ink/70">Total Pasti</span>
            <span id="co-total-price" class="font-display font-bold text-2xl">${y(p)}</span>
          </div>
          <button type="submit" id="co-submit-btn" class="nb-btn bg-sun px-5 py-3 font-display font-bold text-sm sm:text-base">
            Pesan &amp; Lanjut Bayar \u2192
          </button>
        </div>
      </form>
    `),
        document
          .getElementById("close-checkout-modal")
          ?.addEventListener("click", l));
      let b = () => {
        let r = document.getElementById("co-qty-val"),
          g = document.getElementById("co-total-price");
        (r && (r.textContent = String(a)),
          g && (g.textContent = y((Number(s.price) || 0) * a)));
      };
      (document.getElementById("co-qty-dec")?.addEventListener("click", () => {
        a > 1 && ((a -= 1), b());
      }),
        document.getElementById("co-qty-inc")?.addEventListener("click", () => {
          a < 10 && ((a += 1), b());
        }));
      let m = document.getElementById("checkout-form");
      m?.addEventListener("submit", async (r) => {
        (r.preventDefault(),
          m.querySelectorAll("[data-co-error]").forEach((x) => {
            ((x.textContent = ""), x.classList.add("hidden"));
          }));
        let g = {
            name: m.elements.name.value,
            contact: m.elements.contact.value,
            deadline: m.elements.deadline.value,
            notes: m.elements.notes.value,
          },
          { valid: i, errors: n } = _(g);
        if (!i) {
          (Object.entries(n).forEach(([x, k]) => {
            let w = m.querySelector(`[data-co-error="${x}"]`);
            w && ((w.textContent = k), w.classList.remove("hidden"));
          }),
            v("Lengkapi data checkout terlebih dahulu ya!", "warning"));
          return;
        }
        let u = document.getElementById("co-submit-btn");
        u && (u.disabled = !0);
        try {
          let { orderDraft: x, paymentResult: k } = await V(o, g, a);
          (v(`${k.message} (${x.orderId})`, "success"),
            k.mode === "snap_popup" && window.snap && k.snapToken
              ? window.snap.pay(k.snapToken)
              : k.redirectUrl &&
                window.open(k.redirectUrl, "_blank", "noopener,noreferrer"),
            l());
        } catch {
          v("Gagal memproses checkout. Coba lagi sebentar.", "warning");
        } finally {
          u && (u.disabled = !1);
        }
      });
    };
    return {
      open(s) {
        ((o = s),
          (a = 1),
          c(s),
          e.classList.remove("hidden"),
          e.classList.add("flex"));
      },
    };
  }
  function J() {
    let e = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      t = document.querySelectorAll("[data-reveal]");
    if (e || !("IntersectionObserver" in window))
      t.forEach((s) => s.classList.add("is-visible"));
    else {
      let s = new IntersectionObserver(
        (p, b) => {
          p.forEach((m) => {
            m.isIntersecting &&
              (m.target.classList.add("is-visible"), b.unobserve(m.target));
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -48px 0px" },
      );
      t.forEach((p) => s.observe(p));
    }
    e ||
      document.querySelectorAll('a[href^="#"]').forEach((s) => {
        s.addEventListener("click", (p) => {
          let b = s.getAttribute("href");
          if (!b || b === "#") return;
          let m = document.querySelector(b);
          if (!m) return;
          p.preventDefault();
          let g = m.getBoundingClientRect().top + window.scrollY - 84;
          window.scrollTo({ top: Math.max(0, g), behavior: "smooth" });
        });
      });
    let o = document.getElementById("scroll-progress"),
      a = document.querySelectorAll("[data-parallax]"),
      l = !1,
      c = () => {
        let s = window.scrollY,
          p = document.documentElement.scrollHeight - window.innerHeight;
        if (o && p > 0) {
          let b = Math.min(100, Math.max(0, (s / p) * 100));
          o.style.width = `${b}%`;
        }
        (!e && window.innerWidth >= 1024
          ? a.forEach((b) => {
              let m = Number(b.dataset.parallax) || 0.05,
                r = Math.max(-24, Math.min(24, s * m));
              b.style.transform = `translate3d(0, ${r.toFixed(1)}px, 0)`;
            })
          : a.forEach((b) => {
              b.style.transform = "";
            }),
          (l = !1));
      };
    (window.addEventListener(
      "scroll",
      () => {
        l || (window.requestAnimationFrame(c), (l = !0));
      },
      { passive: !0 },
    ),
      c());
  }
  function Z() {
    let e = document.getElementById("workflow-grid");
    e &&
      (e.innerHTML = B.map(
        (t) => `
    <div class="nb-card ${t.bg} p-5 flex flex-col justify-between">
      <div>
        <span class="inline-block bg-white nb-border px-2.5 py-1 font-mono font-bold text-sm mb-4">
          STEP ${t.step}
        </span>
        <h3 class="font-display font-bold text-xl mb-2">${t.title}</h3>
        <p class="text-sm text-ink/85 leading-relaxed">${t.description}</p>
      </div>
    </div>
  `,
      ).join(""));
  }
  function ee() {
    let e = document.getElementById("testimonial-grid");
    e &&
      (e.innerHTML = j
        .map(
          (t) => `
    <article class="nb-card ${t.bg} p-6 flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between gap-2 mb-4">
          <span class="bg-ink text-sun px-2.5 py-1 font-mono text-xs font-bold uppercase">${t.tag}</span>
          <span class="inline-flex items-center gap-0.5 text-ink" aria-label="Rating ${t.rating} dari 5">
            ${E("star").repeat(t.rating)}
          </span>
        </div>
        <p class="text-sm md:text-base font-medium leading-relaxed mb-5">\u201C${t.quote}\u201D</p>
      </div>
      <div class="pt-4 border-t-2 border-ink/20">
        <p class="font-display font-bold text-base">${t.name}</p>
        <p class="text-xs font-mono text-ink/75">${t.role}</p>
      </div>
    </article>
  `,
        )
        .join(""));
  }
  document.addEventListener("DOMContentLoaded", () => {
    (q(), J(), Z(), ee(), R());
    let e = U(),
      t = Y(),
      o = N({
        onApplyEstimate: ({ estimate: a, levelLabel: l }) => {
          e?.prefillEstimate({ estimateSummary: a.summaryText, levelLabel: l });
        },
      });
    H({
      onCheckoutFixed: (a) => {
        t?.open(a);
      },
      onCalculateCustom: (a) => {
        (a.calcPreset && o?.selectTaskType(a.calcPreset),
          document
            .getElementById("kalkulator")
            ?.scrollIntoView({ behavior: "smooth" }),
          v(
            `Kalkulator diset ke "${a.title}". Atur kebutuhanmu di bawah!`,
            "info",
          ));
      },
      onConsultCustom: (a) => {
        e?.prefillService(a.title);
      },
    });
  });
})();
