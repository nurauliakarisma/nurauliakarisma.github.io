/**
 * DATA PORTOFOLIO PERSONAL (portofolio-data.js)
 * Khusus menyimpan karya mandiri, aplikasi personal (Mobile & Web App), dan framework QA Automation.
 */

const portfolioData = [
  {
    id: 15,
    tag: "Mobile Apps",
    title: "Story App – Social Media & Sharing",
    description: "Aplikasi Android native untuk berbagi cerita dan foto secara real-time, dilengkapi integrasi CameraX, custom view interaktif, pagination data (Paging 3), dan Google Maps API.",
    bgClass: "bg-c1",
    imgUrl: "Portofolio/story_app.png",
    bannerBadge: "Aplikasi Android Intermediate",
    bannerIcon: "fa-solid fa-camera-retro",
    detailName: "Story App – Social Media & Story Sharing (Android Intermediate)",
    detailDesc: "Aplikasi media sosial Android untuk berbagi cerita dan foto dengan arsitektur modern MVVM. Mengimplementasikan integrasi CameraX dengan custom view interaktif, autentikasi sesi berbasis DataStore Preferences, pemuatan data efisien dengan Android Jetpack Paging 3, integrasi Google Maps API untuk penandaan lokasi cerita, serta penyimpanan lokal SQLite Room Database dengan RemoteMediator.",
    tech: [
      "Kotlin",
      "CameraX",
      "Jetpack Paging 3",
      "Google Maps API",
      "Retrofit 2",
      "Room Database",
      "DataStore Preferences",
      "MVVM & Coroutines",
      "Validasi QA"
    ],
    role: "Android Developer & Quality Assurance Engineer",
    duration: "Proyek Mandiri (Dicoding Intermediate)",
    githubUrl: "https://github.com/nurauliakarisma/Story_App_Intermediate"
  },
  {
    id: 14,
    tag: "QA Engineering",
    title: "OrangeHRM Web UI Automation (Cypress)",
    description: "Rangkaian skenario otomasi pengujian Web UI end-to-end untuk platform HRIS OrangeHRM menggunakan Cypress dengan arsitektur Page Object Model (POM).",
    bgClass: "bg-a4",
    imgUrl: "Portofolio/orangehrm_cypress.png",
    bannerBadge: "Otomasi UI Web E2E",
    bannerIcon: "fa-solid fa-vial-circle-check",
    detailName: "OrangeHRM Web UI Automation Suite (Cypress & POM)",
    detailDesc: "Kerangka kerja otomasi pengujian berbasis Cypress untuk menguji alur kerja platform Enterprise HRIS OrangeHRM secara end-to-end. Menerapkan pola desain Page Object Model (POM) untuk keterbacaan kode pengujian dan pemeliharaan jangka panjang, mencakup validasi autentikasi login (positif & negatif), manajemen modul PIM & data karyawan, navigasi admin, serta pelaporan visual berbasis Mochawesome.",
    tech: [
      "Cypress",
      "JavaScript",
      "Page Object Model (POM)",
      "E2E Testing",
      "Mochawesome Reporter",
      "CI/CD Ready"
    ],
    role: "QA Automation Engineer",
    duration: "Proyek Mandiri (2026)",
    githubUrl: "https://github.com/nurauliakarisma/Automation_OrangeHRM"
  },
  {
    id: 13,
    tag: "QA Engineering",
    title: "API Automation Suite Reqres.in (Cypress)",
    description: "Otomasi pengujian RESTful API komprehensif pada Reqres.in menggunakan Cypress API testing, validasi respon JSON, status code, dan validasi skema.",
    bgClass: "bg-p1",
    imgUrl: "Portofolio/reqres_cypress.png",
    bannerBadge: "Otomasi RESTful API Cypress",
    bannerIcon: "fa-solid fa-cloud-arrow-up",
    detailName: "Reqres.in REST API Automation Testing (Cypress)",
    detailDesc: "Kerangka pengujian otomasi API menggunakan Cypress untuk memvalidasi performa dan integritas data RESTful API Reqres.in. Meliputi pengujian metode HTTP lengkap (GET, POST, PUT, PATCH, DELETE), validasi status respons (200, 201, 400, 404), verifikasi struktur JSON Schema, validasi header & response time, serta simulasi pengujian skenario otentikasi register & login token.",
    tech: [
      "Cypress",
      "JavaScript",
      "RESTful API",
      "JSON Schema Validation",
      "API Assertions",
      "Chai"
    ],
    role: "QA Automation Engineer",
    duration: "Proyek Mandiri (2026)",
    githubUrl: "https://github.com/nurauliakarisma/API-Automation-Reqres.in-by-Cypress"
  },
  {
    id: 12,
    tag: "QA Engineering",
    title: "Web UI Automation (Mocha & Chai)",
    description: "Kerangka otomasi pengujian antarmuka web berbasis Node.js menggunakan Mocha test runner, library asersi Chai, dan Selenium WebDriver.",
    bgClass: "bg-p4",
    imgUrl: "Portofolio/mocha_selenium.png",
    bannerBadge: "Otomasi Web Selenium & Mocha",
    bannerIcon: "fa-solid fa-laptop-code",
    detailName: "Web UI Automation Test Framework (Mocha, Chai & Selenium)",
    detailDesc: "Framework otomasi pengujian Web UI berbasis JavaScript dengan kombinasi Selenium WebDriver, runner pengujian Mocha, dan assertion library Chai (Expect & Should styles). Memverifikasi elemen interaktif, formulir web, navigasi halaman, dialog pop-up, serta pemantauan waktu tunggu eksplisit (Explicit Wait) untuk memastikan kestabilan eksekusi tes.",
    tech: [
      "Mocha",
      "Chai",
      "Selenium WebDriver",
      "JavaScript",
      "Node.js",
      "E2E Testing"
    ],
    role: "QA Automation Engineer",
    duration: "Proyek Mandiri (2026)",
    githubUrl: "https://github.com/nurauliakarisma/web-ui-automation-mocha"
  },
  {
    id: 11,
    tag: "QA Engineering",
    title: "RESTful API Automation (Mocha & SuperTest)",
    description: "Suite pengujian otomasi REST API menggunakan framework Mocha, Chai HTTP / SuperTest dengan validasi payload data dan status code.",
    bgClass: "bg-p3",
    imgUrl: "Portofolio/mocha_supertest.png",
    bannerBadge: "Otomasi API SuperTest",
    bannerIcon: "fa-solid fa-network-wired",
    detailName: "RESTful API Automation Test Suite (Mocha, Chai & SuperTest)",
    detailDesc: "Implementasi pengujian otomasi endpoint RESTful API berbasis Node.js dengan Mocha dan library asersi Chai. Menjalankan pengujian fungsional dan regresi pada endpoint API backend dengan verifikasi payload request/response, pengecekan schema data, token otorisasi Bearer, serta validasi skenario positif dan negatif.",
    tech: [
      "Mocha",
      "Chai",
      "SuperTest",
      "JavaScript",
      "RESTful API",
      "JSON Schema"
    ],
    role: "QA Automation Engineer",
    duration: "Proyek Mandiri (2026)",
    githubUrl: "https://github.com/nurauliakarisma/api_automation_mocha"
  },
  {
    id: 10,
    tag: "Web Apps",
    title: "Bookshelf Catalog & Web Storage App",
    description: "Aplikasi web interaktif pencatatan dan katalogisasi buku bacaan dengan manipulasi DOM dan penyimpanan lokal browser (Web Storage).",
    bgClass: "bg-c4",
    imgUrl: "Portofolio/bookshelf_app.png",
    bannerBadge: "Aplikasi Web & Web Storage",
    bannerIcon: "fa-solid fa-book-open",
    detailName: "Bookshelf App – Interactive Book Management (Web Storage)",
    detailDesc: "Aplikasi web front-end untuk mengorganisasi dan mengelola daftar rak buku bacaan ('Belum selesai dibaca' dan 'Selesai dibaca'). Mengimplementasikan manipulasi Document Object Model (DOM) native murni secara terstruktur, penyimpanan persisten data buku berbasis localStorage (Web Storage API), fitur pencarian buku real-time, serta operasi CRUD (Create, Read, Update, Delete) yang responsif.",
    tech: [
      "HTML5",
      "CSS3",
      "JavaScript Native",
      "DOM Manipulation",
      "Web Storage (LocalStorage)",
      "Validasi QA"
    ],
    role: "Front-End Web Developer & QA",
    duration: "Proyek Mandiri (Dicoding Front-End)",
    githubUrl: "https://github.com/nurauliakarisma/Website_Katalog_Buku"
  },
  {
    id: 9,
    tag: "Mobile Apps",
    title: "CineVerse – Cinema Ticketing App",
    description: "Aplikasi pemesanan tiket bioskop modern berbasis Jetpack Compose dengan kontrol akses multi-tier member, katalog film interaktif, dan alur checkout lengkap.",
    bgClass: "bg-rose-950",
    imgUrl: "Project/cineverse.png",
    bannerBadge: "Aplikasi Pemesanan Tiket",
    bannerIcon: "fa-solid fa-film",
    detailName: "CineVerse – Modern Cinema Ticketing & Movie Catalog (Jetpack Compose & Material 3)",
    detailDesc: "Aplikasi mobile Android native dengan pendekatan Declarative UI (Jetpack Compose) dan arsitektur MVVM. Menampilkan fitur Kontrol Akses Berbasis Tingkatan Anggota (VIP, Cinema Club, Reguler) untuk pembatasan pemesanan film, pencarian dan filter chips kategori waktu nyata, manajemen katalog 24 film, keranjang belanja dengan kalkulasi subtotal dinamis, modul checkout riwayat transaksi LUNAS, serta manajemen profil dan sunting bio pengguna dengan reactive StateFlow.",
    tech: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "MVVM",
      "StateFlow & Coroutines",
      "Compose Navigation",
      "Manual Dependency Injection",
      "Validasi QA"
    ],
    role: "Android Developer & Quality Assurance Engineer",
    duration: "1 Bulan (Proyek Mandiri)",
    githubUrl: "https://github.com/nurauliakarisma/Film_Compose"
  },
  {
    id: 8,
    tag: "Mobile Apps",
    title: "Course Schedule App",
    description: "Aplikasi Android manajemen jadwal kuliah berbasis arsitektur MVVM dengan deteksi jadwal terdekat, paginasi data, dan pengingat harian via AlarmManager.",
    bgClass: "bg-indigo-600",
    imgUrl: "Project/course-schedule.png",
    bannerBadge: "Manajemen Jadwal Kuliah",
    bannerIcon: "fa-solid fa-graduation-cap",
    detailName: "Course Schedule App – Academic Management (Android Jetpack)",
    detailDesc: "Aplikasi produktivitas akademik modern berbasis Android Native untuk mengelola jadwal perkuliahan secara terstruktur. Menerapkan arsitektur MVVM dan Repository Pattern dengan Room Database (auto-seeding prepopulation), Android Jetpack Paging untuk efisiensi render daftar mata kuliah, fitur pengurutan dinamis (waktu, mata kuliah, dosen), gestur geser-untuk-menghapus, serta integrasi penjadwalan latar belakang AlarmManager & BroadcastReceiver untuk notifikasi agenda harian berformat InboxStyle.",
    tech: [
      "Kotlin",
      "MVVM",
      "Room Database",
      "AlarmManager",
      "BroadcastReceiver",
      "Paging Library",
      "Coroutines",
      "Preferences DataStore"
    ],
    role: "Pengembang Android",
    duration: "1 Bulan (Proyek Mandiri)",
    githubUrl: "https://github.com/nurauliakarisma/Course_Schedule_AAD"
  },
  {
    id: 7,
    tag: "Mobile Apps",
    title: "GitHub Users Navigation App",
    description: "Aplikasi Android untuk eksplorasi profil GitHub interaktif dengan integrasi REST API, penyimpanan lokal Room DB, dan manajemen tema DataStore.",
    bgClass: "bg-slate-900",
    imgUrl: "Project/Github_app.png",
    bannerBadge: "Eksplorasi Pengguna GitHub",
    bannerIcon: "fa-brands fa-github",
    detailName: "GitHub Users – Fundamental Android App (MVVM & REST API)",
    detailDesc: "Aplikasi mobile modern untuk mencari dan menampilkan profil pengguna GitHub secara waktu nyata. Mengimplementasikan arsitektur MVVM dan Repository Pattern yang memadukan data jarak jauh (GitHub REST API via Retrofit & OkHttp) dengan penyimpanan persisten lokal (Room Database untuk pengguna favorit). Dilengkapi navigasi tab ViewPager2 untuk daftar pengikut/mengikuti, pemuatan gambar adaptif via Glide, serta pengalih tema Terang/Gelap berbasis DataStore Preferences.",
    tech: [
      "Kotlin",
      "MVVM",
      "Retrofit 2",
      "Room Database",
      "DataStore Preferences",
      "LiveData & ViewModel",
      "Coroutines",
      "ViewPager2"
    ],
    role: "Pengembang Android",
    duration: "1 Bulan (Proyek Mandiri)",
    githubUrl: "https://github.com/nurauliakarisma/Github_User_Fundamental"
  },
  {
    id: 6,
    tag: "Mobile Apps",
    title: "Todo App & Task Manager",
    description: "Aplikasi Android manajemen tugas harian berbasis arsitektur MVVM dengan fitur paginasi data, filter dinamis SQLite, dan pengingat harian otomatis.",
    bgClass: "bg-blue-600",
    imgUrl: "Project/Todo_app.png",
    bannerBadge: "Manajemen Tugas & Catatan",
    bannerIcon: "fa-solid fa-list-check",
    detailName: "Todo App – Modern Task Management (Android Jetpack)",
    detailDesc: "Aplikasi produktivitas berbasis Android untuk mencatat, mengorganisasikan, dan memantau agenda harian secara efisien. Mengimplementasikan arsitektur MVVM dengan Single Source of Truth (Repository), Android Jetpack Paging Library untuk efisiensi memori, SQLite RawQuery untuk filter dinamis, Room Database dengan auto-seeding prepopulation, notifikasi latar belakang melalui WorkManager, serta gestur geser-untuk-menghapus.",
    tech: [
      "Kotlin",
      "MVVM",
      "Room Database",
      "WorkManager",
      "Paging Library",
      "Coroutines",
      "LiveData"
    ],
    role: "Android Developer & Quality Assurance Engineer",
    duration: "1 Bulan (Proyek Mandiri)",
    githubUrl: "https://github.com/nurauliakarisma/Todo_App_AAD"
  },
  {
    id: 5,
    tag: "Mobile Apps",
    title: "Habit Tracker App (AAD)",
    description: "Aplikasi pelacak kebiasaan harian berbasis Android untuk membantu pengguna membangun dan memantau rutinitas positif secara konsisten.",
    bgClass: "bg-emerald-500",
    imgUrl: "Project/Habbit_app.jpg",
    bannerBadge: "Pelacak Kebiasaan Harian",
    bannerIcon: "fa-solid fa-calendar-check",
    detailName: "Habit Tracker Application (Android Development)",
    detailDesc: "Aplikasi pencatat dan pengingat kebiasaan harian yang dirancang untuk memantau perkembangan rutinitas harian pengguna. Dilengkapi dengan fitur penambahan kebiasaan, penjadwalan/notifikasi rutin, validasi masukan, serta visualisasi progres kebiasaan.",
    tech: [
      "Kotlin",
      "Android SDK",
      "Room Database",
      "MVVM",
      "Validasi QA"
    ],
    role: "Android Developer & Quality Assurance Engineer",
    duration: "1 Bulan (Proyek Mandiri)",
    githubUrl: "https://github.com/nurauliakarisma/Habit_App_AAD"
  },
  {
    id: 4,
    tag: "QA Engineering",
    title: "Android Mobile App Test Suite",
    description: "Otomasi pengujian seluler dan antarmuka untuk aplikasi Android menggunakan Appium dan UIAutomator2.",
    bgClass: "bg-a4",
    imgUrl: "Portofolio/appium_mobile.png",
    bannerBadge: "Otomasi QA Aplikasi Mobile",
    bannerIcon: "fa-solid fa-mobile-screen-button",
    detailName: "Android Mobile App Test Automation (Appium & UiAutomator2)",
    detailDesc: "Skenario otomasi pengujian aplikasi Android yang mencakup pengujian gestur layar sentuh, verifikasi alur transaksi pengguna, dan penanganan status jaringan yang dinamis.",
    tech: [
      "Appium",
      "Android SDK",
      "Java / JavaScript",
      "UiAutomator2",
      "Mobile Automation"
    ],
    role: "Perekayasa QA Otomasi Mobile",
    duration: "Proyek Mandiri (2026)",
    githubUrl: "https://github.com/nurauliakarisma/appium-mobile-automation-MyDemoApp"
  },
  {
    id: 3,
    tag: "QA Engineering",
    title: "Playwright Cross-Browser Suite",
    description: "Pengujian menyeluruh lintas peramban berkecepatan tinggi pada Chromium, Firefox, dan WebKit.",
    bgClass: "bg-a3",
    imgUrl: "Portofolio/playwright_suite.png",
    bannerBadge: "Pengujian Web Lintas Peramban",
    bannerIcon: "fa-solid fa-laptop-code",
    detailName: "Playwright Cross-Browser Testing Suite",
    detailDesc: "Implementasi pengujian lintas peramban berkecepatan tinggi dengan fitur auto-waiting, regresi visual, dan eksekusi pengujian secara paralel demi keandalan sistem.",
    tech: ["Playwright", "TypeScript", "Laporan HTML"],
    role: "Perekayasa QA Web",
    duration: "Proyek Mandiri (2026)"
  },
  {
    id: 2,
    tag: "QA Engineering",
    title: "Postman API Automation Suite",
    description: "Rangkaian regresi otomasi API otomatis dengan integrasi Newman CLI dan CI/CD.",
    bgClass: "bg-a2",
    imgUrl: "Portofolio/postman_api.png",
    bannerBadge: "Rangkaian Otomasi REST API",
    bannerIcon: "fa-solid fa-network-wired",
    detailName: "Postman REST API Automation Suite",
    detailDesc: "Kumpulan skenario pengujian API otomatis yang komprehensif dengan penegasan (assertion) dinamis, variabel lingkungan, perantaian permintaan (chaining requests), dan integrasi runner Newman.",
    tech: ["Postman", "Newman", "JavaScript", "RESTful API"],
    role: "Spesialis QA API",
    duration: "Proyek Mandiri (2026)"
  },
  {
    id: 1,
    tag: "QA Engineering",
    title: "Cypress BDD Test Framework",
    description: "Kerangka kerja otomasi pengujian mandiri menggunakan Cypress, Cucumber BDD, dan pelaporan Mochawesome.",
    bgClass: "bg-a1",
    imgUrl: "Portofolio/cypress_bdd.png",
    bannerBadge: "Otomasi Pengujian BDD Cucumber",
    bannerIcon: "fa-solid fa-vial-circle-check",
    detailName: "Cypress Cucumber BDD Test Framework",
    detailDesc: "Kerangka kerja pengujian otomasi berbasis Behavior-Driven Development (BDD) dengan Cypress dan sintaks Gherkin, dirancang untuk memudahkan kolaborasi antara QA, Pengembang, dan Pemilik Produk.",
    tech: ["Cypress", "Cucumber BDD", "JavaScript", "Mochawesome"],
    role: "Pengembang Kerangka Kerja QA",
    duration: "Proyek Mandiri (2026)"
  }
];

if (typeof personalPortfolioData === 'undefined') {
  var personalPortfolioData = portfolioData;
}
if (typeof portofolioData === 'undefined') {
  var portofolioData = portfolioData;
}
