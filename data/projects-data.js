/**
 * DATA PROYEK PROFESIONAL & ENTERPRISE (projects-data.js)
 * Menyimpan rekam jejak pengujian mutu (QA) & pengembangan sistem enterprise / institusi.
 * Deskripsi dan judul dinormalisasi secara umum (anonymized) guna kepatuhan etika profesi & kerahasiaan informasi (NDA).
 */

const projectsData = [
  {
    id: 7,
    tag: "E-Office & Public Sector",
    title: "SIM-Persuratan & Anggaran DPRD Jatim",
    description: "Sistem informasi manajemen naskah dinas, Nota Pencairan Dana (NPD), disposisi surat, dan pemantauan realisasi anggaran APBD di Sekretariat DPRD Provinsi Jawa Timur.",
    bgClass: "bg-blue-900",
    imgUrl: "assets/images/portfolio/project_eoffice.png",
    bannerBadge: "Aplikasi Web Pemerintahan • DPRD Jatim",
    bannerIcon: "fa-solid fa-landmark",
    detailName: "SIM-Persuratan & Pengelolaan Anggaran Sekretariat DPRD Provinsi Jawa Timur",
    detailDesc: "Tentang Proyek: Platform web terintegrasi yang dirancang dan dikembangkan untuk memodernisasi tata kelola administrasi naskah dinas, Nota Dinas, Nota Pencairan Dana (NPD), dan pelacakan realisasi anggaran APBD di lingkungan Sekretariat DPRD Provinsi Jawa Timur secara nirkertas (paperless).\n\nFitur & Arsitektur Utama:\n• Kontrol Akses Berbasis Peran (RBAC) multi-level untuk Super Admin, Admin Dokinfo, Admin FPP, dan Staf guna menjaga otorisasi transaksi tiap unit.\n• Penomoran surat kedinasan otomatis, pelacakan disposisi antarbagian secara terstruktur, dan kalender agenda kegiatan interaktif berbasis FullCalendar.\n• Validasi sisa pagu rekening belanja (budget guard) secara real-time untuk mencegah kelebihan anggaran (overbudgeting), lengkap dengan grafik serapan APBD interaktif (ApexCharts).\n• Pengelolaan rekanan media advertorial dengan perhitungan pajak PPN 11% otomatis, ekspor laporan resmi Excel berstandar kop dinas (PhpSpreadsheet), notifikasi interaktif (SweetAlert2), serta antarmuka responsif berbasis Bootstrap 5.\n\nFokus QA: Pengujian end-to-end siklus penomoran dan disposisi surat, validasi akurasi rumus kalkulasi pagu belanja & PPN 11%, uji batas akses multi-role (RBAC), serta verifikasi keutuhan format dan data hasil ekspor laporan Excel.",
    tech: [
      "Laravel 11",
      "PHP 8.2",
      "MySQL",
      "Bootstrap 5",
      "RBAC Multi-Role",
      "FullCalendar",
      "ApexCharts",
      "PhpSpreadsheet",
      "SweetAlert2",
      "Validasi QA"
    ],
    role: "Web Developer & Quality Assurance Engineer",
    duration: "2 Bulan (2024 / 2025)",
    createdDate: "2025-01",
    displayDate: "2024 – 2025",
    githubUrl: "https://github.com/nurauliakarisma/Website_Persuratan-Instansi"
  },
  {
    id: 6,
    tag: "Public Services & API",
    title: "Sistem Terpadu Verifikasi Lisensi & Rekam Kepatuhan",
    description: "Sistem web dan mobile untuk mengecek keaslian lisensi pengguna serta mencatat riwayat kepatuhan layanan secara terpusat.",
    bgClass: "bg-a1",
    imgUrl: "assets/images/portfolio/project_compliance.png",
    bannerBadge: "QA Web, Mobile & Integrasi API",
    bannerIcon: "fa-solid fa-shield-check",
    detailName: "Sistem Terpadu Verifikasi Lisensi & Rekam Kepatuhan",
    detailDesc: "Tentang Proyek: Platform layanan publik berbasis web dan mobile untuk mengecek status keaslian lisensi, melihat riwayat kepatuhan pengguna, dan membantu penyelesaian administrasi secara cepat lewat koneksi API antar-sistem.\n\nFokus QA: Menguji seluruh fitur penting di versi web maupun mobile, mengecek pertukaran data API antar-modul agar selalu sinkron, serta menjalankan smoke dan regression testing setiap ada pembaruan sistem.",
    tech: ["Selenium", "Cypress", "API Testing", "Manual Testing", "Regression Testing", "Smoke Testing"],
    role: "Quality Assurance Engineer",
    duration: "12 Bulan (2024 / 2025)",
    createdDate: "2024-06",
    displayDate: "2024 – 2025"
  },
  {
    id: 4,
    tag: "Enterprise Systems",
    title: "Sistem Manajemen Operasional & Penugasan Terpadu",
    description: "Sistem internal perusahaan untuk merencanakan tugas tim, memantau progres pekerjaan secara langsung, dan menyusun laporan antarunit.",
    bgClass: "bg-a5",
    imgUrl: "assets/images/portfolio/project_ops.png",
    bannerBadge: "QA Sistem Operasional Enterprise",
    bannerIcon: "fa-solid fa-crosshairs",
    detailName: "Sistem Manajemen Operasional & Penugasan Terpadu",
    detailDesc: "Tentang Proyek: Aplikasi internal berskala besar yang dipakai tim operasional untuk merencanakan tugas, memantau status pekerjaan yang sedang berjalan, serta merekap riwayat kegiatan lintas divisi secara rapi.\n\nFokus QA: Memastikan data transaksi berukuran besar tidak rusak atau tertukar, menguji alur persetujuan dan pelaporan berjenjang, mengecek kestabilan sistem saat beban data tinggi, serta menjalankan regression testing menyeluruh sebelum rilis.",
    tech: ["Manual Testing", "Data Integrity Testing", "Regression Testing", "Smoke Testing", "Access & Security QA", "Bug Tracking", "Test Documentation"],
    role: "Quality Assurance Engineer",
    duration: "Desember 2025 – Sekarang",
    createdDate: "2025-12",
    displayDate: "Des 2025 – Sekarang"
  },
  {
    id: 3,
    tag: "EdTech & LMS",
    title: "Platform Learning Management System (LMS) Enterprise",
    description: "Platform belajar online untuk pelatihan karyawan, mulai dari materi video, kuis ujian, hingga penerbitan sertifikat otomatis.",
    bgClass: "bg-a4",
    imgUrl: "assets/images/portfolio/project_lms.png",
    bannerBadge: "QA Platform EdTech & LMS",
    bannerIcon: "fa-solid fa-graduation-cap",
    detailName: "Platform Learning Management System (LMS) Enterprise",
    detailDesc: "Tentang Proyek: Portal pembelajaran online (LMS) untuk pelatihan mandiri dan sertifikasi SDM. Pengguna dapat mendaftar kelas, menonton materi multimedia, mengerjakan ujian online, dan menerima sertifikat digital secara otomatis.\n\nFokus QA: Menguji seluruh perjalanan pengguna dari registrasi, pemutaran video, pengerjaan kuis, perhitungan nilai ujian hingga terbitnya sertifikat, sekaligus mengecek kemudahan penggunaan (usability) dan kestabilan fitur setelah pembaruan.",
    tech: ["Manual Testing", "Functional Testing", "Regression Testing", "Smoke Testing", "LMS E2E QA", "Usability Testing", "Test Case Design"],
    role: "Quality Assurance Engineer",
    duration: "November 2025 – Sekarang",
    createdDate: "2025-11",
    displayDate: "Nov 2025 – Sekarang"
  },
  {
    id: 2,
    tag: "HRIS & Personnel",
    title: "Sistem Manajemen Data SDM & Penilaian Performa",
    description: "Sistem pengelolaan data karyawan, penilaian kinerja dan kebugaran berkala, penggajian (payroll), serta pengaturan hak akses bertingkat.",
    bgClass: "bg-a3",
    imgUrl: "assets/images/portfolio/project_hris.png",
    bannerBadge: "QA HRIS, Payroll & RBAC Security",
    bannerIcon: "fa-solid fa-user-shield",
    detailName: "Sistem Manajemen Data SDM & Penilaian Performa",
    detailDesc: "Tentang Proyek: Sistem kepegawaian terpusat untuk mengelola riwayat kerja personel, hasil penilaian kinerja dan kebugaran berkala, perhitungan gaji/tunjangan, hingga inventaris aset dengan pembatasan hak akses ketat.\n\nFokus QA: Memastikan rumus skor penilaian dan nominal payroll dihitung tepat, memeriksa keterhubungan data hierarki karyawan, serta menguji isolasi hak akses (RBAC) agar data sensitif tidak bisa dilihat akun yang tidak berhak.",
    tech: ["Manual Testing", "RBAC Testing", "Regression Testing", "Smoke Testing", "Database Verification", "Payroll QA", "Test Case Documentation"],
    role: "Quality Assurance Engineer",
    duration: "Juli 2025 – Sekarang",
    createdDate: "2025-07",
    displayDate: "Jul 2025 – Sekarang"
  },
  {
    id: 1,
    tag: "IT Service Desk",
    title: "IT Service Desk & Incident Ticketing System",
    description: "Aplikasi helpdesk internal untuk melaporkan kendala teknis, meneruskan tiket ke tim teknisi terkait, dan memantau batas waktu penyelesaian (SLA).",
    bgClass: "bg-a2",
    imgUrl: "assets/images/portfolio/project_servicedesk.png",
    bannerBadge: "QA IT Service Desk & SLA Workflow",
    bannerIcon: "fa-solid fa-shield-halved",
    detailName: "IT Service Desk & Incident Ticketing System",
    detailDesc: "Tentang Proyek: Sistem layanan bantuan TI internal tempat karyawan bisa melaporkan masalah teknis atau meminta dukungan perangkat lunak, lalu tim TI memantau penanganannya sesuai target waktu layanan (SLA).\n\nFokus QA: Menguji alur status tiket dari awal dibuka hingga selesai ditutup, memastikan tiket otomatis naik ke level teknisi yang tepat saat eskalasi, mengecek ketepatan timer SLA, serta menguji integrasi API backend sebelum rilis.",
    tech: ["Manual Testing", "API Testing", "Regression Testing", "Smoke Testing", "SLA & Ticket Workflow QA", "Bug Tracking", "Test Documentation"],
    role: "Quality Assurance Engineer",
    duration: "April 2025 – Juli 2025",
    createdDate: "2025-04",
    displayDate: "Apr – Jul 2025"
  }
];

if (typeof handledProjectsData === 'undefined') {
  var handledProjectsData = projectsData;
}
